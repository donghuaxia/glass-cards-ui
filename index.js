import { execFile, spawn } from 'node:child_process';
import { randomUUID, timingSafeEqual } from 'node:crypto';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Host half of the Glass Cards skin.
 *
 * Every token, layout rule and preference row live in the browser module
 * (`./client.js`). The host adds one small read-only route used by the dock
 * status strip:
 *
 *   GET /glass-cards/dock-stats?origin=http%3A%2F%2F127.0.0.1%3A18787
 *
 * It relays the local billion-context report (`/__bili/sessions`). That
 * endpoint publishes no CORS headers, so an in-page strip cannot read it
 * cross-origin. The relay only ever talks to a loopback origin and only
 * returns the handful of counters the strip shows. When the host exposes no
 * `webServer`, or the proxy is absent, nothing is registered and the dock
 * simply drops the token-saver part.
 */
const STATS_PATH = '/glass-cards/dock-stats';
const UPSTREAM_PATH = '/__bili/sessions';
const DEFAULT_ORIGIN = 'http://127.0.0.1:18787';
const LOOPBACK_HOSTS = new Set(['127.0.0.1', 'localhost', '::1', '[::1]']);
const MAX_UPSTREAM_BYTES = 4 * 1024 * 1024;
const FONTS_PATH = '/glass-cards/local-fonts';
const FONT_SCAN_TIMEOUT = 12000;
const FONT_SCAN_MAX_BYTES = 1024 * 1024;
const FONT_CACHE_MS = 5 * 60 * 1000;
const CLIENT_CONTROL_PATH = '/glass-cards/client-control';
const CLIENT_CONTROL_TOKEN = randomUUID();
const CLIENT_CONTROL_MAX_BYTES = 4096;
const RESTART_HELPER = `
const { spawn } = require('node:child_process');
const [hostPid, mainPid, executable] = process.argv.slice(1);
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
(async () => {
  await wait(350);
  for (const value of [hostPid, mainPid]) {
    const pid = Number(value);
    if (!Number.isInteger(pid) || pid <= 1) continue;
    try { process.kill(pid, 'SIGTERM'); } catch (error) {}
  }
  await wait(1100);
  const env = { ...process.env };
  delete env.ELECTRON_RUN_AS_NODE;
  const child = spawn(executable, [], { env, detached: true, stdio: 'ignore', windowsHide: false });
  child.unref();
  await wait(1500);
  process.exit(0);
})().catch(() => process.exit(1));
`;
let fontCache = null;
let fontScan = null;
let restartInProgress = false;

/**
 * Read the installed font family names for the typography studio. This is a
 * read-only, argument-free query: no family name ever reaches a shell.
 * Windows uses GDI's InstalledFontCollection (the localized family names are
 * the ones CSS expects); macOS asks AppKit, and Linux reads fontconfig.
 */
function runFontLister(file, args) {
  return new Promise((resolve, reject) => {
    execFile(file, args, {
      encoding: 'utf8',
      windowsHide: true,
      timeout: FONT_SCAN_TIMEOUT,
      maxBuffer: FONT_SCAN_MAX_BYTES,
    }, (error, stdout) => {
      if (error) reject(error);
      else resolve(stdout);
    });
  });
}

function cleanFontFamilies(raw) {
  const seen = new Set();
  const fonts = [];
  for (const line of String(raw || '').split(/\r?\n/u)) {
    const name = line.replace(/[\u0000-\u001f\u007f]/gu, ' ').replace(/\s+/gu, ' ').trim();
    // Commas separate families in the native font API; quotes/backslashes are
    // not a safe part of a single family name there. Skip such rare aliases.
    if (name === '' || name.length > 96 || /[,"'\\<>`]/u.test(name)) continue;
    const key = name.toLocaleLowerCase('en-US');
    if (seen.has(key)) continue;
    seen.add(key);
    fonts.push(name);
  }
  return fonts.sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base', numeric: true }));
}

async function scanInstalledFonts() {
  if (process.platform === 'win32') {
    const root = process.env.SystemRoot || process.env.windir || 'C:\\Windows';
    const powershell = join(root, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    const script = '[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; Add-Type -AssemblyName System.Drawing; (New-Object System.Drawing.Text.InstalledFontCollection).Families | ForEach-Object { $_.Name }';
    const raw = await runFontLister(powershell, ['-NoLogo', '-NoProfile', '-NonInteractive', '-Command', script]);
    return { source: 'windows-gdi', fonts: cleanFontFamilies(raw) };
  }
  if (process.platform === 'darwin') {
    const script = "ObjC.import('AppKit'); ObjC.unwrap($.NSFontManager.sharedFontManager.availableFontFamilies).join('\\n')";
    const raw = await runFontLister('/usr/bin/osascript', ['-l', 'JavaScript', '-e', script]);
    return { source: 'macos-appkit', fonts: cleanFontFamilies(raw) };
  }
  const raw = await runFontLister('fc-list', ['--format=%{family}\\n']);
  return { source: 'fontconfig', fonts: cleanFontFamilies(raw.replace(/,/gu, '\n')) };
}

async function installedFontFamilies(refresh) {
  if (!refresh && fontCache && Date.now() - fontCache.at < FONT_CACHE_MS) {
    return { ...fontCache, cached: true };
  }
  if (fontScan) return fontScan;
  fontScan = (async () => {
    try {
      const result = await scanInstalledFonts();
      fontCache = { ...result, at: Date.now() };
      return { ...fontCache, cached: false };
    } catch (error) {
      if (fontCache) return { ...fontCache, cached: true, stale: true };
      throw error;
    } finally {
      fontScan = null;
    }
  })();
  return fontScan;
}

function sendJson(response, method, status, body) {
  try {
    response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
    // A HEAD reply carries the headers of the GET but no payload.
    response.end(method === 'HEAD' ? undefined : JSON.stringify(body));
  } catch (error) {
    /* client already gone */
  }
}

function desktopRestartExecutable() {
  if (process.platform !== 'win32') return '';
  const configured = process.env.DSH_NODE_EXECUTABLE;
  if (typeof configured === 'string') {
    const candidate = configured.trim();
    // A plain Node/Electron runtime cannot relaunch the packaged desktop host
    // here; treating it as the app would only start a REPL after we shut down.
    if (
      candidate !== '' &&
      !/(^|[\\/])(?:node|node64|electron)\.exe$/iu.test(candidate) &&
      existsSync(candidate)
    ) return candidate;
  }
  // The desktop host runs inside Electron's packaged executable. Its child
  // environment does not reliably retain every launch variable, so prefer the
  // running executable rather than disabling restart on a missing flag.
  const current = process.execPath;
  if (typeof current !== 'string' || !/\.exe$/iu.test(current)) return '';
  if (/(^|[\\/])(?:node|node64|electron)\.exe$/iu.test(current)) return '';
  return existsSync(current) ? current : '';
}

function desktopRestartAvailable() {
  return desktopRestartExecutable() !== '';
}

function sameOriginControlRequest(request) {
  const site = request.headers['sec-fetch-site'];
  if (typeof site === 'string' && site !== '' && site !== 'same-origin') return false;
  const origin = request.headers.origin;
  if (typeof origin !== 'string' || origin === '') return true;
  try {
    return new URL(origin).host === request.headers.host;
  } catch (error) {
    return false;
  }
}

function validControlToken(value) {
  if (typeof value !== 'string') return false;
  const candidate = Buffer.from(value);
  const expected = Buffer.from(CLIENT_CONTROL_TOKEN);
  return candidate.length === expected.length && timingSafeEqual(candidate, expected);
}

async function readControlBody(request) {
  const chunks = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > CLIENT_CONTROL_MAX_BYTES) {
      const error = new Error('request-too-large');
      error.code = 'too-large';
      throw error;
    }
    chunks.push(chunk);
  }
  if (size === 0) return {};
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

function scheduleClientRestart(onFailure) {
  const executable = desktopRestartExecutable();
  if (executable === '') return false;
  const helper = spawn(
    executable,
    ['-e', RESTART_HELPER, String(process.ppid), String(process.pid), executable],
    {
      env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' },
      detached: true,
      stdio: 'ignore',
      windowsHide: true,
    },
  );
  helper.once('error', (error) => {
    console.warn('[glass-cards] restart helper failed', error);
    onFailure?.();
  });
  helper.unref();
  return true;
}

function loopbackOrigin(raw) {
  const source = typeof raw === 'string' && raw.trim() !== ''
    ? raw.trim()
    : (typeof process !== 'undefined' && process.env && process.env.BILLION_CONTEXT_PROXY
      ? String(process.env.BILLION_CONTEXT_PROXY).trim()
      : '') || DEFAULT_ORIGIN;
  try {
    const url = new URL(source);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
    if (url.username !== '' || url.password !== '') return null;
    if (!LOOPBACK_HOSTS.has(url.hostname)) return null;
    return `${url.protocol}//${url.host}`;
  } catch (error) {
    return null;
  }
}

/**
 * Counters are published as JSON numbers. `Number(null)`, `Number('')` and
 * `Number(true)` all coerce to a number, which would turn a missing or
 * mistyped counter into a confident zero or one; accept only a real finite
 * number or a non-empty numeric string.
 */
function finiteNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : null;
  if (typeof value === 'string' && value.trim() !== '') {
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  return null;
}

function pickSessions(payload) {
  const list = payload && Array.isArray(payload.sessions) ? payload.sessions : [];
  const sessions = [];
  for (const item of list) {
    if (!item || typeof item !== 'object' || typeof item.id !== 'string' || item.id === '') continue;
    const tokensSaved = finiteNumber(item.tokensSaved);
    const foldCount = finiteNumber(item.foldCount);
    const requests = finiteNumber(item.requests);
    if (tokensSaved === null || foldCount === null || requests === null) continue;
    sessions.push({ id: item.id, tokensSaved, foldCount, requests });
  }
  return sessions;
}

async function relaySessions(origin) {
  const response = await fetch(`${origin}${UPSTREAM_PATH}`, {
    method: 'GET',
    // A redirect could point the relay at a non-loopback host; refuse to
    // follow one. Ask for the identity encoding so the byte cap below counts
    // what was actually read, not a compressed stream that expands late.
    redirect: 'error',
    headers: { Accept: 'application/json', 'accept-encoding': 'identity' },
    signal: AbortSignal.timeout(3500),
  });
  if (!response.ok) {
    try { await response.body?.cancel(); } catch (error) { /* already closed */ }
    return { ok: false, status: response.status };
  }
  const declared = Number(response.headers.get('content-length'));
  if (Number.isFinite(declared) && declared > MAX_UPSTREAM_BYTES) {
    try { await response.body?.cancel(); } catch (error) { /* already closed */ }
    return { ok: false, status: 413 };
  }
  let text;
  const stream = response.body;
  if (stream && typeof stream.getReader === 'function') {
    // Count bytes while streaming so an endless or oversized body is cut off
    // at the cap instead of being buffered whole in memory first.
    const reader = stream.getReader();
    const decoder = new TextDecoder('utf-8');
    let bytes = 0;
    text = '';
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) break;
      bytes += chunk.value ? chunk.value.byteLength : 0;
      if (bytes > MAX_UPSTREAM_BYTES) {
        try { await reader.cancel(); } catch (error) { /* already closed */ }
        return { ok: false, status: 413 };
      }
      text += decoder.decode(chunk.value, { stream: true });
    }
    text += decoder.decode();
  } else {
    text = await response.text();
    if (new TextEncoder().encode(text).byteLength > MAX_UPSTREAM_BYTES) return { ok: false, status: 413 };
  }
  const data = JSON.parse(text);
  return { ok: true, sessions: pickSessions(data) };
}

export function apply(ctx) {
  if (!ctx || typeof ctx.inject !== 'function') return;
  try {
    ctx.inject(['webServer'], (sub) => {
      const ws = sub && sub.webServer;
      if (!ws || typeof ws.register !== 'function') return;
      const route = {
        kind: 'exact',
        path: STATS_PATH,
        handler: async (request, response) => {
          const method = request && typeof request.method === 'string' ? request.method.toUpperCase() : 'GET';
          const send = (status, body) => {
            try {
              response.writeHead(status, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' });
              // A HEAD reply carries the headers of the GET but no payload.
              response.end(method === 'HEAD' ? undefined : JSON.stringify(body));
            } catch (error) {
              /* client already gone */
            }
          };
          if (method !== 'GET' && method !== 'HEAD') {
            send(405, { ok: false, error: 'method-not-allowed' });
            return;
          }
          let requestedOrigin = '';
          try {
            const url = new URL(request.url || STATS_PATH, 'http://127.0.0.1');
            requestedOrigin = url.searchParams.get('origin') || '';
          } catch (error) {
            requestedOrigin = '';
          }
          const origin = loopbackOrigin(requestedOrigin);
          if (origin === null) {
            send(400, { ok: false, error: 'loopback-origin-required' });
            return;
          }
          try {
            const result = await relaySessions(origin);
            if (!result.ok) {
              if (result.status === 413) {
                send(413, { ok: false, error: 'upstream-too-large' });
                return;
              }
              send(502, { ok: false, error: 'proxy-unavailable', status: result.status });
              return;
            }
            send(200, { ok: true, sessions: result.sessions, at: Date.now() });
          } catch (error) {
            send(502, { ok: false, error: 'proxy-unreachable' });
          }
        },
      };
      const mount = () => ws.register(route);
      if (typeof sub.effect === 'function') sub.effect(mount, 'glass-cards: dock stats relay');
      else mount();

      // Typography studio: read-only installed-family catalog. The client
      // always keeps a manual family-name fallback if a platform cannot scan.
      const fontsRoute = {
        kind: 'exact',
        path: FONTS_PATH,
        handler: async (request, response) => {
          const method = request && typeof request.method === 'string' ? request.method.toUpperCase() : 'GET';
          if (method !== 'GET' && method !== 'HEAD') {
            sendJson(response, method, 405, { ok: false, error: 'method-not-allowed' });
            return;
          }
          let refresh = false;
          try {
            const url = new URL(request.url || FONTS_PATH, 'http://127.0.0.1');
            refresh = url.searchParams.get('refresh') === '1';
          } catch (error) {
            refresh = false;
          }
          try {
            const result = await installedFontFamilies(refresh);
            sendJson(response, method, 200, { ok: true, fonts: result.fonts, source: result.source, at: result.at, cached: result.cached === true });
          } catch (error) {
            sendJson(response, method, 200, { ok: false, error: 'font-enumeration-unavailable', fonts: [], at: Date.now() });
          }
        },
      };
      const mountFonts = () => ws.register(fontsRoute);
      if (typeof sub.effect === 'function') sub.effect(mountFonts, 'glass-cards: local font catalog');
      else mountFonts();

      // Native title-bar actions. The token is readable only by this same
      // loopback origin (no CORS headers); POST also has to be same-origin JSON.
      const controlRoute = {
        kind: 'exact',
        path: CLIENT_CONTROL_PATH,
        handler: async (request, response) => {
          const method = request && typeof request.method === 'string' ? request.method.toUpperCase() : 'GET';
          if (method !== 'GET' && method !== 'HEAD' && method !== 'POST') {
            sendJson(response, method, 405, { ok: false, error: 'method-not-allowed' });
            return;
          }
          if (method === 'GET' || method === 'HEAD') {
            sendJson(response, method, 200, {
              ok: true,
              token: CLIENT_CONTROL_TOKEN,
              capabilities: { restart: desktopRestartAvailable() },
              runtime: { pid: process.pid, parentPid: process.ppid },
            });
            return;
          }
          if (!sameOriginControlRequest(request)) {
            sendJson(response, method, 403, { ok: false, error: 'cross-origin-control' });
            return;
          }
          const contentType = typeof request.headers['content-type'] === 'string'
            ? request.headers['content-type'].toLowerCase()
            : '';
          if (!contentType.startsWith('application/json')) {
            sendJson(response, method, 415, { ok: false, error: 'json-required' });
            return;
          }
          let body;
          try {
            body = await readControlBody(request);
          } catch (error) {
            sendJson(response, method, error && error.code === 'too-large' ? 413 : 400, {
              ok: false,
              error: error && error.code === 'too-large' ? 'request-too-large' : 'invalid-json',
            });
            return;
          }
          if (!body || typeof body !== 'object' || Array.isArray(body)) {
            sendJson(response, method, 400, { ok: false, error: 'invalid-json' });
            return;
          }
          if (!validControlToken(body.token)) {
            sendJson(response, method, 403, { ok: false, error: 'invalid-token' });
            return;
          }
          if (body.action !== 'restart') {
            sendJson(response, method, 400, { ok: false, error: 'unsupported-action' });
            return;
          }
          if (!desktopRestartAvailable()) {
            sendJson(response, method, 409, { ok: false, error: 'restart-unavailable' });
            return;
          }
          // Only one accepted restart may be in flight; a double click or a
          // retried request must not spawn two helpers that race each other.
          if (restartInProgress) {
            sendJson(response, method, 409, { ok: false, error: 'restart-in-progress' });
            return;
          }
          restartInProgress = true;
          // Let the accepted response leave the socket before the helper ends
          // this host process. The helper then brings the desktop app back.
          sendJson(response, method, 202, { ok: true, action: 'restart', accepted: true });
          setTimeout(() => {
            try {
              if (!scheduleClientRestart(() => { restartInProgress = false; })) {
                restartInProgress = false;
                console.warn('[glass-cards] restart is unavailable');
              }
            } catch (error) {
              restartInProgress = false;
              console.warn('[glass-cards] restart helper failed', error);
            }
          }, 300).unref();
        },
      };
      const mountControl = () => ws.register(controlRoute);
      if (typeof sub.effect === 'function') sub.effect(mountControl, 'glass-cards: native caption controls');
      else mountControl();
    });
  } catch (error) {
    /* hosts without the optional webServer service keep the skin as-is */
  }
}
