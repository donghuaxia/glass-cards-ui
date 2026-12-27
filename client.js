/**
 * Browser half of the Glass Cards UI skin.
 *
 * Publishes the stylesheet, marks the host parts, and registers the skin's own
 * chrome. The stylesheet lives in src/*.css, the host bridge and the two DOM
 * controllers in src/host/, and build.mjs inlines all of them — the module
 * loader has no filesystem access, so the built client.js is self-contained.
 */













































window.__ModuleLoader__.load({
  // The loader keys everything by the id the manifest published (see
  // ClientModuleSystem#arrive: it skips a bundle when loadCache or factories
  // already hold row.id). Registering under a different spelling makes the
  // loader fetch and execute the bundle a second time, and the second
  // register() throws "duplicate factory registration". The manifest id is the
  // directory name inside the bundle URL, so read it back from currentScript and
  // fall back to the boot entries, then to the package name.
  id: (function () {
    const NAME = 'glass-cards-ui';
    const matches = (value) => typeof value === 'string' && value.toLowerCase() === NAME;
    try {
      const script = document.currentScript;
      const src = script ? String(script.src || '') : '';
      const hit = /plugins\/\?\/([^/]+)\/client\.js/.exec(src);
      if (hit && matches(hit[1])) return hit[1];
    } catch (err) { /* no currentScript: fall through to the boot entries */ }
    try {
      const rows = (window.__DSH_BOOT__ && window.__DSH_BOOT__.entries) || [];
      for (const row of rows) {
        const name = row && typeof row === 'object' ? row.id : row;
        if (matches(name)) return name;
      }
    } catch (err) { /* boot manifest not readable: use the package name */ }
    return NAME;
  })(),
  factory(require) {
    const React = require('react');
    const ReactDOM = require('react-dom');
    // React 19 moved createRoot to the `react-dom/client` entry; the `react-dom`
    // root export no longer carries render() or createRoot. Load the client entry
    // once here so every React root this bundle creates uses the supported API.
    let ReactDOMClient = null;
    try { ReactDOMClient = require('react-dom/client'); } catch (error) { ReactDOMClient = null; }

    const h = React.createElement;

    /**
 * Host bridge for Glass Cards UI.
 *
 * Two layers only:
 *   1. HOST holds the literals the host promises (slot anchors, phase marks,
 *      composer marks, row keys, roles). A hashed class name never appears here.
 *   2. PART_REGIONS maps the host's CSS-module local names to the skin's own
 *      part vocabulary. The walker writes those parts onto the element as
 *      `data-islands-part="sidebar-root sidebar-collapsed"`; stylesheets match
 *      one attribute whole with `~=`.
 *
 * The hash segment in `-l6A3q_root` or `_77Pn0W_navCell` is a build artifact.
 * `localClassName` keeps only the local segment, so a host rebuild changes
 * nothing; a host rename stops the mark from being written and the rule goes
 * quiet instead of matching a neighbour.
 *
 * This file is bundled into client.js by build.mjs, which strips the leading
 * `export ` tokens. The same file is imported by scripts/check-*.mjs.
 */

const PART_ATTR = 'data-islands-part';
const SKIN_ATTR = 'data-islands-ui';

/** Host promises, never hashed class names. */
const HOST = Object.freeze({
  ROOT_SLOT: '[data-slot="root"]',
  SIDEBAR_SLOT: '[data-slot="sidebar"]',
  HEADER_SLOT: '[data-slot="conversation.header"]',
  PHASE: '[data-phase]',
  CONVERSATION_SCROLL: '[data-conversation-scroll]',
  CONVERSATION_CONTENT: '[data-conversation-content]',
  COMPOSER_CARD: '[data-composer-card]',
  COMPOSER_SEAT: '[data-composer-seat]',
  COMPOSER_OVERLAY: '[data-composer-overlay]',
  RIGHTBAR_COL: '[data-rightbar-col]',
  RIGHT_PANEL: '[data-sidebar-right-panel]',
  RIGHT_PANEL_OPEN: '[data-sidebar-right-open]',
  SETTINGS_OVERLAY: '[role="presentation"]:has(> [role="dialog"][data-shortcut-modal="settings"])',
  SETTINGS_DIALOG: '[role="dialog"][aria-modal="true"][data-shortcut-modal="settings"]',
  SETTINGS_TRIGGER: '[data-slot="sidebar"] button[aria-haspopup="dialog"]',
  ACCOUNT_TRIGGER: 'button[data-signed-out]',
  SESSION_ROW: '[data-row-key^="session:"]',
  WORKSPACE_ROW: '[data-row-key^="workspace:"]',
  TURN_TRIGGER: '[data-turn-trigger]',
  MENU: '[role="menu"]',
  MENU_MATERIAL: '[data-menu-material]',
  SHELL_BOTTOM: '[data-shell-bottom]',
  SHELL_OVERLAY: '[data-shell-overlay]',
  SHELL_LEADING: '[data-shell-leading]',
  SIDEBAR_MASK: '[data-sidebar-mask]',
  SIDEBAR_TOGGLE: '[data-sidebar-toggle]',
  WIDTH_HANDLE: '[data-width-handle]',
  PLATFORM: '[data-platform]',
  DARK: '[data-ds-dark-theme]',
  WINDOWS_TITLEBAR: '[data-windows-titlebar]',
});

/** Host-local name: one camelCase word, which is what the host's CSS modules emit. */
const LOCAL_NAME = /^[a-z][A-Za-z0-9]*$/;

/**
 * Extract the local segment from `<hash>_<local>` or `_<hash>_<local>`.
 * The hash may contain an underscore in the trailing form, so the second
 * segment is tried before the last one.
 */
function localClassName(token) {
  const parts = token.split('_');
  if (parts.length < 2) return null;
  const last = parts[parts.length - 1];
  if (parts[0] !== '') return LOCAL_NAME.test(last) ? last : null;
  return LOCAL_NAME.test(parts[1]) ? parts[1]
    : LOCAL_NAME.test(last) ? last : null;
}

/** Selector for one skin part. */
function partSelector(name) {
  return `[${PART_ATTR}~="${name}"]`;
}

/** The shell frame and its three columns. */
const FRAME_PARTS = {
  centerCol: 'center-column',
  sidebarCol: 'sidebar-column',
  mainPanel: 'main-panel',
};

/** The sidebar shell, its workspace browser, its rows and its foot seats. */
const SIDEBAR_PARTS = {
  topStrip: 'sidebar-top-strip',
  logoRow: 'logo-row',
  brand: 'brand-button',
  brandName: 'brand-name',
  brandMark: 'brand-mark',
  localBuildBrand: 'local-build-brand',
  newSessionRow: 'new-session-row',
  newSession: 'new-session',
  newSessionContent: 'new-session-content',
  panelList: 'panel-list',
  panelRow: 'panel-row',
  panelActive: 'panel-active',
  panelEntryActive: 'panel-entry-active',
  panelTitle: 'panel-title',
  regionArea: 'region-area',
  footArea: 'foot-area',
  settingsArea: 'settings-area',
  footerActions: 'footer-actions',
  toggle: 'sidebar-toggle',
  scrollRegion: 'sidebar-scroll-region',
  scrollArea: 'sidebar-scroll-area',
  scrollFade: 'sidebar-scroll-fade',
  sectionHeader: 'section-header',
  sectionLabel: 'section-label',
  list: 'list',
  fade: 'list-fade',
  searchExpanded: 'search-expanded',
  searchButton: 'search-button',
  treeBody: 'tree-body',
  triggerRow: 'settings-trigger-row',
  pinIndicator: 'pin-indicator',
};

/** The conversation header. */
const HEADER_PARTS = {
  header: 'conversation-header',
  headerBlank: 'conversation-header-blank',
  crumb: 'header-crumb',
  headerUtilities: 'header-utilities',
  headerCorner: 'header-corner',
};

/** The hero frame: its headline and workspace chip. */
const HERO_PARTS = {
  headline: 'hero-headline',
  workspace: 'hero-workspace',
};

/** The composer card's own parts. */
const COMPOSER_PARTS = {
  cardWorkspaceTrigger: 'composer-card-workspace-trigger',
  notice: 'composer-notice',
  // The send circle. Its stock fill is an info token the accent does not
  // remap, so the skin reaches it through a part instead of its class name.
  primary: 'composer-primary',
};

/** The conversation body wrapper, which embeds a second conversation. */
const CONTENT_PARTS = {
  embeddedBody: 'embedded-body',
};

/** The settings dialog and its navigation. */
const SETTINGS_PARTS = {
  overlay: 'settings-overlay',
  mask: 'settings-mask',
  balanceCard: 'account-balance-card',
};

/**
 * The dialog's own four seats. These local names (`header`, `options`,
 * `close`, `nav`) are generic enough to appear inside a settings page's
 * content, so they are only read from the dialog's direct children.
 */
const SETTINGS_SHELL_PARTS = {
  navTitle: 'settings-nav-title',
  nav: 'settings-nav',
  header: 'settings-header',
  options: 'settings-options',
};

/** The header's own close control, one level below the header seat. */
const SETTINGS_HEADER_PARTS = {
  close: 'settings-close',
};

/**
 * The navigation's inner parts. `active` is especially common, so this region
 * is anchored to the navigation itself and never sees page content.
 */
const SETTINGS_NAV_PARTS = {
  navList: 'settings-nav-list',
  navCell: 'settings-nav-cell',
  active: 'settings-nav-active',
  navIcon: 'settings-nav-icon',
};

/** The skin's own update entry, read from the host's foot and toggle seats. */
const FOOT_PARTS = {
  indicator: 'update-indicator',
};

/** The account trigger's label, kept out of the generic `label` name. */
const ACCOUNT_PARTS = {
  label: 'account-label',
};

/** The account wrapper inside the settings area: its root and anchor boxes. */
const ACCOUNT_SHELL_PARTS = {
  root: 'account-root',
  anchor: 'account-anchor',
};

/** The settings trigger's label. */
const SETTINGS_TRIGGER_PARTS = {
  triggerLabel: 'settings-trigger-label',
};

/** The sidebar toggle's update badge. */
const TOGGLE_PARTS = {
  badge: 'update-badge',
};

/**
 * Regions, in walk order. `within` is always a host promise or a part the
 * parent region wrote. `rootParts` reads the anchor's direct children; `skip`
 * keeps a region out of a subtree the host mounts inside its own box.
 */
const PART_REGIONS = Object.freeze([
  {
    id: 'frame',
    within: HOST.ROOT_SLOT,
    parts: FRAME_PARTS,
    rootParts: { frame: 'layout-frame' },
  },
  {
    id: 'sidebar',
    within: HOST.SIDEBAR_SLOT,
    parts: SIDEBAR_PARTS,
    rootParts: { root: 'sidebar-root', collapsed: 'sidebar-collapsed' },
  },
  {
    id: 'settings-trigger',
    within: HOST.SETTINGS_TRIGGER,
    parts: SETTINGS_TRIGGER_PARTS,
  },
  {
    id: 'sidebar-foot',
    within: partSelector('foot-area'),
    parts: FOOT_PARTS,
  },
  {
    id: 'account-shell',
    within: partSelector('settings-area'),
    parts: ACCOUNT_SHELL_PARTS,
  },
  {
    id: 'account-trigger',
    within: HOST.ACCOUNT_TRIGGER,
    parts: ACCOUNT_PARTS,
  },
  {
    id: 'sidebar-toggle',
    within: HOST.SIDEBAR_TOGGLE,
    parts: TOGGLE_PARTS,
  },
  {
    id: 'conversation-header',
    within: HOST.HEADER_SLOT,
    parts: HEADER_PARTS,
  },
  {
    id: 'conversation-content',
    within: HOST.CONVERSATION_CONTENT,
    parts: CONTENT_PARTS,
    skip: HOST.CONVERSATION_SCROLL,
  },
  {
    id: 'hero',
    within: '[data-slot="conversation.hero.frame"]',
    parts: HERO_PARTS,
  },
  {
    id: 'composer-card',
    within: HOST.COMPOSER_CARD,
    parts: COMPOSER_PARTS,
  },
  {
    // `panel` is a root part: only the dialog itself may take it. The plugin
    // settings pages also use a local `.panel` for their tab body, and
    // broadcasting the panel part into page content resized that body to the
    // skin's 860px dialog (issue #5, item 2).
    id: 'settings',
    within: HOST.SETTINGS_OVERLAY,
    parts: SETTINGS_PARTS,
    rootParts: { panel: 'settings-panel' },
  },
  {
    // The dialog's seats are direct children. Keeping them as rootParts stops
    // a page's own `.header`, `.options` or `.close` from inheriting them.
    id: 'settings-shell',
    within: partSelector('settings-panel'),
    parts: {},
    rootParts: SETTINGS_SHELL_PARTS,
  },
  {
    // `navCell`/`active`/`navIcon` stay inside the navigation subtree.
    id: 'settings-nav',
    within: partSelector('settings-nav'),
    parts: SETTINGS_NAV_PARTS,
  },
  {
    // The close button sits inside the header, so it gets its own seat.
    id: 'settings-header',
    within: partSelector('settings-header'),
    parts: {},
    rootParts: SETTINGS_HEADER_PARTS,
  },
]);

/** Compile one region's lookup once. */
function compile(region) {
  return {
    id: region.id,
    within: region.within,
    parts: new Map(Object.entries(region.parts)),
    rootParts: region.rootParts === undefined ? null : new Map(Object.entries(region.rootParts)),
    skip: region.skip ?? null,
  };
}

/** Read the parts one element plays, or null when it plays none. */
function partsOf(element, regions, skipped) {
  if (element.classList.length === 0) return null;
  let parts = null;
  for (const region of regions) {
    if (skipped.has(region.id)) continue;
    const directChild = region.rootParts !== null && element.parentElement !== null
      && element.parentElement.matches(region.within);
    for (const token of element.classList) {
      const local = localClassName(token);
      if (local === null) continue;
      const part = region.parts.get(local) ?? (directChild ? region.rootParts.get(local) : undefined);
      if (part === undefined) continue;
      parts ??= new Set();
      parts.add(part);
    }
  }
  return parts === null ? null : [...parts].sort().join(' ');
}

/** Write one element's parts, or take the attribute off when it plays none. */
function writeParts(element, regions, skipped) {
  const value = partsOf(element, regions, skipped);
  if (value === null) {
    if (element.hasAttribute(PART_ATTR)) element.removeAttribute(PART_ATTR);
    return;
  }
  if (element.getAttribute(PART_ATTR) !== value) element.setAttribute(PART_ATTR, value);
}

/**
 * Install the marking pass: one walk, then an observer for later mounts and
 * class flips. Returns the teardown.
 */
/**
 * The host model menu opens on a two-cell root pane ("model" / "effort") and
 * only the first cell leads to the searchable list. Splitting effort into its
 * own composer pill made that root pane pure friction, so drill straight into
 * the list the moment the trigger is pressed.
 */
    function installModelMenuAutoDrill() {
      if (typeof document === 'undefined') return () => {};
      const TRIGGER = "[data-composer-card] button[aria-haspopup='menu']";
      const DRILL_ATTR = 'data-islands-model-drill';
      const MAX_CLICKS = 2;
      const MAX_WAITS = 40;
      const HIDE_MS = 900;
      let timer = 0;
      let hides = 0;
      let clicks = 0;
      let waits = 0;
      let seen = false;
      let observer = null;
      const isModelTrigger = (element) => {
        const label = element.getAttribute('aria-label') ?? '';
        return label.indexOf('\u9009\u62e9\u6a21\u578b') >= 0 || /select model/i.test(label);
      };
      const unhide = () => {
        hides = 0;
        if (document.body !== null) document.body.removeAttribute(DRILL_ATTR);
      };
      const hide = () => {
        if (document.body !== null) document.body.setAttribute(DRILL_ATTR, '');
        if (hides !== 0) window.clearTimeout(hides);
        hides = window.setTimeout(unhide, HIDE_MS);
      };
      const detach = () => {
        if (timer !== 0) {
          window.clearInterval(timer);
          timer = 0;
        }
        if (observer !== null) {
          observer.disconnect();
          observer = null;
        }
      };
      const finish = () => {
        detach();
        unhide();
      };
      const menuOf = () => document.querySelector('body > div[data-menu-material]');
      const hasSearch = (menu) => menu.querySelector("input[role='searchbox']") !== null;
      const clickModelCell = (menu) => {
        const cells = Array.from(menu.querySelectorAll("button[role='menuitem']"));
        const target = cells.find((cell) => {
          const text = (cell.textContent ?? '').trim();
          return text.indexOf('\u6a21\u578b') === 0 || /^model/i.test(text);
        });
        if (target === undefined) return false;
        clicks += 1;
        target.click();
        return true;
      };
      /* Mutation callbacks are microtasks: this lands between the menu being
         inserted and the next paint, so the first frame the compositor sees is
         already the drilled list - no root pane in between. */
      const onMutate = () => {
        const menu = menuOf();
        if (menu === null) return;
        if (hasSearch(menu)) {
          finish();
          return;
        }
        if (clicks < MAX_CLICKS) clickModelCell(menu);
      };
      const tick = () => {
        const menu = menuOf();
        if (menu === null) {
          if (seen) {
            finish();
            return;
          }
          waits += 1;
          if (waits > MAX_WAITS) finish();
          return;
        }
        seen = true;
        if (hasSearch(menu)) {
          finish();
          return;
        }
        if (clicks >= MAX_CLICKS) return;
        clickModelCell(menu);
      };
      const onDown = (event) => {
        const source = event.target instanceof Element ? event.target : null;
        const trigger = source === null ? null : source.closest(TRIGGER);
        if (trigger === null || !isModelTrigger(trigger)) return;
        clicks = 0;
        waits = 0;
        seen = false;
        detach();
        hide();
        if (typeof MutationObserver !== 'undefined') {
          observer = new MutationObserver(onMutate);
          observer.observe(document.body, { childList: true });
        }
        timer = window.setInterval(tick, 40);
      };
      document.addEventListener('mousedown', onDown, true);
      return () => {
        document.removeEventListener('mousedown', onDown, true);
        finish();
      };
    }

function installParts() {
  if (typeof document === 'undefined' || document.body === null) return () => {};
  const lookups = PART_REGIONS.map(compile);
  const ANCHORS = lookups.map((lookup) => lookup.within).join(',');
  /** Regions in force for a marked element's subtree. */
  const active = new WeakMap();
  let observer = null;

  function inheritedOf(element) {
    for (let parent = element.parentElement; parent !== null; parent = parent.parentElement) {
      const found = active.get(parent);
      if (found !== undefined) return found;
    }
    return { regions: [], skipped: new Set() };
  }

  function mark(element, inherited) {
    const regions = inherited.regions.slice();
    const skipped = new Set(inherited.skipped);
    const enterRegions = () => {
      if (!element.matches(ANCHORS)) return false;
      let entered = false;
      for (const lookup of lookups) {
        if (regions.includes(lookup)) continue;
        if (element.matches(lookup.within)) {
          regions.push(lookup);
          entered = true;
        }
      }
      for (const lookup of regions) {
        if (lookup.skip !== null && element.matches(lookup.skip)) skipped.add(lookup.id);
      }
      return entered;
    };
    enterRegions();
    writeParts(element, regions, skipped);
    // A region may stand on a part the parent region just wrote (the sidebar
    // foot, the settings panel). Reconsider once the mark exists.
    if (enterRegions()) writeParts(element, regions, skipped);
    active.set(element, { regions, skipped });
    for (const child of element.children) mark(child, { regions, skipped });
  }

  function remark(element) {
    const inherited = inheritedOf(element);
    mark(element, inherited);
  }

  function markAdded(node) {
    if (!(node instanceof Element)) return;
    const inherited = inheritedOf(node);
    mark(node, inherited);
  }

  function onMutations(records) {
    for (const record of records) {
      if (record.type === 'childList') {
        for (const node of record.addedNodes) markAdded(node);
        continue;
      }
      if (record.type === 'attributes' && record.target instanceof Element) {
        // A region anchor's class or contract attribute can change the regions
        // in force below it; a plain element's change only rewrites its parts.
        if (record.target.matches(ANCHORS)) markAdded(record.target);
        else remark(record.target);
      }
    }
  }

  function start() {
    active.delete(document.body);
    mark(document.body, { regions: [], skipped: new Set() });
    observer = new MutationObserver(onMutations);
    observer.observe(document.documentElement, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: [
        'class',
        'data-phase',
        'data-content-phase',
        'data-sidebar-collapsed',
        'data-sidebar-drawer',
        'data-rightbar-collapsed',
        'data-sidebar-right-open',
        'data-sidebar-toggle',
        'data-signed-out',
        'data-composer-card',
        'data-conversation-scroll',
        'data-turn-trigger',
      ],
    });
  }

  start();

  return () => {
    observer?.disconnect();
    observer = null;
    for (const element of document.querySelectorAll(`[${PART_ATTR}]`)) {
      element.removeAttribute(PART_ATTR);
    }
  };
}
    /**
 * Smooth composer caret.
 *
 * A contenteditable caret is painted by the browser, so CSS cannot make it
 * glide. While the setting is on, the stylesheet makes that composer's native
 * caret transparent and this module paints one at the collapsed selection's
 * rect, transitioning `transform` between positions. It is scoped to the
 * conversation composer's `[data-composer-input]`; every other editable field
 * keeps its native caret.
 *
 * Compatibility is read from the composer's own hooks and from other caret
 * plugins' `data-*caret*` markers, never from a DSH release number: a build
 * that stops exposing a positioned anchor inside the scrollport, or a foreign
 * caret in the same area, falls back to the native caret and says so in the
 * matching settings row. Nothing here can turn the skin off.
 *
 * `build.mjs` inlines this file into `client.js` the same way as
 * `src/host/runtime.js`, so it must stay free of template internals: it may
 * only touch the DOM and the attributes it documents below.
 */

/** Storage key for the user's preference; on by default. */
const SMOOTH_CARET_KEY = 'dsh-islands-ui-plus:smooth-caret';
/** Set on `<body>` while the overlay owns the composer caret. */
const SMOOTH_CARET_ATTR = 'data-islands-smooth-caret';
/** Marks the composer input whose caret the overlay is currently painting. */
const CARET_ACTIVE_ATTR = 'data-islands-caret-active';
/** The skin's own body attribute; mirrors `SKIN_ATTR` in `./runtime.js`. */
const CARET_SKIN_ATTR = 'data-islands-ui';
const COMPOSER_INPUT_SELECTOR = '[data-composer-input]';
const COMPOSER_SCROLL_SELECTOR = '[data-input-scroll]';
/** The composer card scopes foreign-caret detection to the caret area. */
const COMPOSER_CARD_SELECTOR = '[data-composer-card]';

function readSmoothCaretSetting() {
  try {
    const stored = window.localStorage.getItem(SMOOTH_CARET_KEY);
    return stored === null ? true : stored === '1';
  } catch {
    return true;
  }
}

/** The user's preference, kept across incompatible builds and foreign carets. */
let smoothCaret = readSmoothCaretSetting();

/**
 * Caret-specific compatibility. This is intentionally separate from the
 * global shell gate: an incompatible composer, or another caret plugin on
 * the same composer, must disable only the smooth caret (and explain
 * itself in the settings row), never the whole skin.
 */
let caretCompat = { status: 'unknown', missing: [] };
let caretProbeInput = null;
let caretForeignObserver = null;
let caretForeignScope = null;

function setCaretCompat(next) {
  if (
    next.status === caretCompat.status &&
    next.missing.length === caretCompat.missing.length &&
    next.missing.every((value, index) => value === caretCompat.missing[index])
  ) {
    return;
  }
  caretCompat = next;
  // The user's preference is kept; an incompatible build or a foreign caret
  // taker only suppresses the effective state, so the caret returns later.
  applySmoothCaretSetting();
  syncCaretOverlay();
}

function smoothCaretActive() {
  return smoothCaret && caretCompat.status !== 'missing' && caretCompat.status !== 'yielded';
}

function applySmoothCaretSetting() {
  const body = document.body;
  if (body === null) return;
  if (smoothCaretActive()) body.setAttribute(SMOOTH_CARET_ATTR, '');
  else body.removeAttribute(SMOOTH_CARET_ATTR);
}

/** A foreign caret marker is any `data-*caret*` attribute outside our own namespace. */
function foreignCaretAttribute(element) {
  for (const attribute of element.attributes) {
    const name = attribute.name.toLowerCase();
    if (!name.startsWith('data-') || name.startsWith('data-islands-')) continue;
    if (name.includes('caret')) return true;
  }
  return false;
}

/**
 * Whether the composer area already carries another caret plugin's marker.
 * Scoped to the composer card/scrollport so unrelated fields elsewhere in
 * the app cannot make the smooth caret yield.
 */
function foreignCaretIn(scope) {
  if (!(scope instanceof Element)) return false;
  if (foreignCaretAttribute(scope)) return true;
  for (const element of scope.querySelectorAll('*')) {
    if (foreignCaretAttribute(element)) return true;
  }
  return false;
}

function caretScopeFor(input) {
  return (
    input.closest(COMPOSER_CARD_SELECTOR) ??
    input.closest(COMPOSER_SCROLL_SELECTOR) ??
    input.parentElement
  );
}

function caretMutationRelevant(records) {
  for (const record of records) {
    if (record.type === 'attributes') {
      const name = (record.attributeName ?? '').toLowerCase();
      if (name.startsWith('data-') && name.includes('caret') && !name.startsWith('data-islands-')) return true;
      continue;
    }
    if (record.type !== 'childList') continue;
    for (const node of record.addedNodes) {
      if (node instanceof Element && foreignCaretIn(node)) return true;
    }
    for (const node of record.removedNodes) {
      if (node instanceof Element && foreignCaretIn(node)) return true;
    }
  }
  return false;
}

/**
 * Watch the composer area for a foreign caret appearing or leaving. This is
 * what lets islands-ui yield only its own caret, and pick its caret back up
 * when the other plugin is disabled, without turning any other feature off.
 */
function observeForeignCaret(scope) {
  if (typeof MutationObserver !== 'function' || caretForeignScope === scope) return;
  caretForeignObserver?.disconnect();
  caretForeignScope = scope;
  if (!(scope instanceof Element)) return;
  if (caretForeignObserver === null) {
    caretForeignObserver = new MutationObserver((records) => {
      if (caretMutationRelevant(records)) probeCaretCompatibility();
    });
  }
  caretForeignObserver.observe(scope, { childList: true, subtree: true, attributes: true });
}

/**
 * Caret-specific compatibility probe. The global gate protects the shell;
 * this only decides whether the smooth overlay can trust the composer. It
 * checks the public composer hooks the overlay relies on — a positioned
 * anchor inside the scrollport — never a release number and never a
 * CSS-module class name. A foreign caret in the composer area becomes a
 * 'yielded' status rather than a skin failure.
 */
function probeCaretCompatibility() {
  const missing = [];
  const input = document.querySelector(COMPOSER_INPUT_SELECTOR);
  let foreign = false;
  if (input !== null) {
    const scroll = input.closest(COMPOSER_SCROLL_SELECTOR);
    if (scroll === null) missing.push('composer-scroll');
    const anchor = caretAnchorFor(input);
    if (
      anchor === null ||
      anchor === scroll ||
      window.getComputedStyle(anchor).position === 'static' ||
      (scroll !== null && !scroll.contains(anchor))
    ) {
      missing.push('composer-anchor');
    }
    const scope = caretScopeFor(input);
    observeForeignCaret(scope);
    foreign = foreignCaretIn(scope);
  } else {
    observeForeignCaret(null);
  }
  // With no composer mounted the structure cannot be judged; leave the
  // switch usable and probe again when the composer appears.
  const status =
    missing.length > 0 ? 'missing' : input === null ? 'unknown' : foreign ? 'yielded' : 'ok';
  setCaretCompat({ status, missing: foreign && missing.length === 0 ? ['foreign-caret'] : missing });
}

/** Skip repeated probes while the same composer is known-good. */
function maybeProbeCaretCompatibility() {
  const input = document.querySelector(COMPOSER_INPUT_SELECTOR);
  if (input !== null && input === caretProbeInput && caretCompat.status === 'ok') return;
  caretProbeInput = input;
  probeCaretCompatibility();
}

/* ---- Smooth composer caret -------------------------------------------
   A contenteditable caret is painted by the browser, so CSS cannot make it
   glide. With the setting on, the native caret is made transparent by the
   stylesheet and this controller paints one at the collapsed selection's
   rect, transitioning `transform` between positions. It is scoped to the
   conversation composer's `[data-composer-input]`; every other editable
   field keeps its native caret. */
let caretInstalled = false;
let caretElement = null;
let caretAnchor = null;
let caretInput = null;
let caretResize = null;
let caretResizeInput = null;
let caretObserver = null;
let caretFrame = 0;
let caretJumpFrame = 0;
let caretIdleTimer = 0;
let caretLastX = Number.NaN;
let caretLastY = Number.NaN;

/** Nearest positioned ancestor of the contenteditable (the composer's wrapper). */
function caretAnchorFor(input) {
  let node = input.parentElement;
  while (node !== null && node !== document.body) {
    if (window.getComputedStyle(node).position !== 'static') return node;
    node = node.parentElement;
  }
  return input.parentElement;
}

function hideCaret() {
  if (caretElement !== null) caretElement.classList.remove('is-on', 'is-typing');
  if (caretIdleTimer !== 0) {
    window.clearTimeout(caretIdleTimer);
    caretIdleTimer = 0;
  }
  if (caretInput !== null) caretInput.removeAttribute(CARET_ACTIVE_ATTR);
  caretLastX = Number.NaN;
  caretLastY = Number.NaN;
}

/** Hold the blink while the caret moves; resume it after a short idle. */
function markCaretMoving() {
  if (caretElement === null) return;
  const element = caretElement;
  element.classList.add('is-typing');
  if (caretIdleTimer !== 0) window.clearTimeout(caretIdleTimer);
  caretIdleTimer = window.setTimeout(() => {
    caretIdleTimer = 0;
    if (caretElement === element) element.classList.remove('is-typing');
  }, 260);
}

function dropCaret() {
  hideCaret();
  if (caretElement !== null) caretElement.remove();
  caretElement = null;
  caretAnchor = null;
  caretInput = null;
  caretResize?.disconnect();
  caretResizeInput = null;
  caretObserver?.disconnect();
}

/** Width/layout changes reflow the draft without a selectionchange. */
function observeCaretInput(input) {
  if (typeof ResizeObserver !== 'function' || caretResizeInput === input) return;
  if (caretResize === null) caretResize = new ResizeObserver(onCaretChange);
  caretResize.disconnect();
  caretResize.observe(input);
  caretResizeInput = input;
}

/**
 * React owns the wrapper's children. If a re-render ever drops our overlay,
 * the input's transparent native caret would otherwise stay invisible until
 * the next keystroke; re-create it on the next frame instead.
 */
function observeCaretHost(anchor) {
  if (typeof MutationObserver !== 'function') return;
  if (caretObserver === null) {
    caretObserver = new MutationObserver(() => {
      if (caretElement !== null && !caretElement.isConnected) scheduleCaretPaint();
    });
  }
  caretObserver.disconnect();
  caretObserver.observe(anchor, { childList: true });
}

function ensureCaret(input) {
  if (caretElement !== null && caretInput === input && caretElement.isConnected) return caretElement;
  dropCaret();
  const anchor = caretAnchorFor(input);
  if (anchor === null) return null;
  const element = document.createElement('span');
  element.className = 'isl-caret';
  element.dataset.islandsCaret = '';
  element.setAttribute('aria-hidden', 'true');
  anchor.append(element);
  caretElement = element;
  caretAnchor = anchor;
  caretInput = input;
  observeCaretInput(input);
  observeCaretHost(anchor);
  return element;
}

/**
 * Caret geometry in viewport coordinates. Some collapsed ranges report no
 * rect at all — an empty paragraph, or a caret sitting on a soft `<br>`
 * line — so the child at the range offset supplies the glyph box, and the
 * editable root is the last resort. The caret is as tall as the text, not
 * the line box, so it reads like a native caret.
 */
function measureCaret(input) {
  const selection = window.getSelection();
  if (selection === null || selection.rangeCount === 0 || !selection.isCollapsed) return null;
  const range = selection.getRangeAt(0);
  if (!input.contains(range.commonAncestorContainer)) return null;
  const style = window.getComputedStyle(input);
  const lineHeight = Number.parseFloat(style.lineHeight);
  const rects = range.getClientRects();
  let rect = rects.length > 0 ? rects[rects.length - 1] : range.getBoundingClientRect();
  let fallbackBlock = false;
  let emptySurface = false;
  if (rect.width === 0 && rect.height === 0) {
    const node = range.startContainer;
    const element = node.nodeType === Node.ELEMENT_NODE ? node : node.parentElement;
    let candidate = null;
    if (node.nodeType === Node.ELEMENT_NODE) {
      const children = node.childNodes;
      const at = range.startOffset;
      for (const index of [at, at - 1]) {
        const child = children[index];
        if (child === undefined || child.nodeType !== Node.ELEMENT_NODE) continue;
        const childRect = child.getBoundingClientRect();
        if (childRect.width !== 0 || childRect.height !== 0) {
          candidate = childRect;
          break;
        }
      }
    }
    if (candidate !== null) {
      rect = candidate;
    } else {
      const block = element?.closest('p, li, blockquote, h1, h2, h3, h4, h5, h6') ?? input.firstElementChild ?? input;
      rect = block.getBoundingClientRect();
      fallbackBlock = true;
      emptySurface = block === input;
    }
  }
  if (rect.width === 0 && rect.height === 0) return null;
  const lineBox = Number.isFinite(lineHeight) && lineHeight > 0 ? lineHeight : Math.max(rect.height, 16);
  const fontSize = Number.parseFloat(style.fontSize);
  const fontHeight = Number.isFinite(fontSize) && fontSize > 0 ? fontSize * 1.2 : 16;
  // The caret matches the text height, not the line box: use the glyph box
  // the browser reported when it is smaller than the line box, otherwise
  // the font's own height.
  const glyphHeight = rect.height > 0 && rect.height < lineBox ? rect.height : fontHeight;
  const height = Math.max(1, Math.min(glyphHeight, lineBox));
  let left = rect.left;
  let top;
  if (emptySurface) {
    // An empty Lexical surface has no paragraph at all: its selection sits
    // on the editable root, so align with the padding box the placeholder
    // uses instead of the input's border box.
    left += (Number.parseFloat(style.paddingLeft) || 0) + input.clientLeft;
    const lineTop = rect.top + (Number.parseFloat(style.paddingTop) || 0) + input.clientTop;
    top = lineTop + (lineBox - height) / 2;
  } else if (fallbackBlock) {
    // The block's rect starts at its first line box, not at a glyph box.
    top = rect.top + (lineBox - height) / 2;
  } else {
    // Glyph/candidate box: keep the caret inside that box.
    top = rect.top + (rect.height - height) / 2;
  }
  return { left, top, height };
}

function paintCaret() {
  caretFrame = 0;
  if (!caretInstalled || !smoothCaretActive() || document.body?.hasAttribute(CARET_SKIN_ATTR) !== true) {
    dropCaret();
    return;
  }
  const input = document.activeElement;
  if (
    !(input instanceof HTMLElement) ||
    !input.matches(COMPOSER_INPUT_SELECTOR) ||
    !document.hasFocus()
  ) {
    // The composer may have unmounted between events; drop the overlay and
    // its references with it instead of retaining a detached subtree.
    if (caretElement !== null && !caretElement.isConnected) dropCaret();
    else hideCaret();
    return;
  }
  // IME composition and selected command chips hide the native caret in the
  // stock composer; the overlay defers to the same states. The workspace
  // trigger is a focusable but non-editable div, so it gets no caret either.
  if (
    !input.isContentEditable ||
    input.getAttribute('aria-disabled') === 'true' ||
    input.hasAttribute('data-composer-composing') ||
    input.hasAttribute('data-composer-chip-selected')
  ) {
    hideCaret();
    return;
  }
  const measurement = measureCaret(input);
  if (measurement === null) {
    hideCaret();
    return;
  }
  const element = ensureCaret(input);
  if (element === null || caretAnchor === null) {
    hideCaret();
    return;
  }
  const anchorRect = caretAnchor.getBoundingClientRect();
  // The overlay is positioned against the anchor's padding box; subtract
  // its border so a bordered wrapper still lines up.
  const x = measurement.left - anchorRect.left - caretAnchor.clientLeft;
  const y = measurement.top - anchorRect.top - caretAnchor.clientTop;
  const changed =
    Number.isNaN(caretLastX) || Math.abs(x - caretLastX) > 0.1 || Math.abs(y - caretLastY) > 0.1;
  // Glide along a line; a vertical move is a line change, where a diagonal
  // slide would read as noise. The first placement also jumps into place.
  // 2px absorbs sub-pixel differences between the empty-surface and glyph
  // paths without hiding a real 24px line step.
  const lineChanged = !Number.isNaN(caretLastY) && Math.abs(y - caretLastY) > 2;
  const jumped = Number.isNaN(caretLastX) || lineChanged;
  caretLastX = x;
  caretLastY = y;
  element.style.height = `${measurement.height}px`;
  if (jumped) {
    element.classList.add('is-jump');
    if (caretJumpFrame !== 0) cancelAnimationFrame(caretJumpFrame);
    caretJumpFrame = requestAnimationFrame(() => {
      caretJumpFrame = 0;
      if (caretElement === element) element.classList.remove('is-jump');
    });
  } else {
    element.classList.remove('is-jump');
  }
  element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  input.setAttribute(CARET_ACTIVE_ATTR, '');
  if (changed) markCaretMoving();
  element.classList.add('is-on');
}

function scheduleCaretPaint() {
  if (!caretInstalled || caretFrame !== 0) return;
  caretFrame = requestAnimationFrame(paintCaret);
}

function syncCaretOverlay() {
  if (!caretInstalled) return;
  if (!smoothCaretActive() || document.body?.hasAttribute(CARET_SKIN_ATTR) !== true) {
    dropCaret();
    return;
  }
  scheduleCaretPaint();
}

function onCaretChange() {
  maybeProbeCaretCompatibility();
  scheduleCaretPaint();
}

function installCaretController() {
  if (caretInstalled) return;
  caretInstalled = true;
  probeCaretCompatibility();
  applySmoothCaretSetting();
  document.addEventListener('selectionchange', onCaretChange);
  document.addEventListener('focusin', onCaretChange);
  document.addEventListener('focusout', onCaretChange);
  document.addEventListener('input', onCaretChange, true);
  document.addEventListener('keyup', onCaretChange, true);
  document.addEventListener('mouseup', onCaretChange, true);
  document.addEventListener('compositionstart', onCaretChange, true);
  document.addEventListener('compositionend', onCaretChange, true);
  document.addEventListener('scroll', onCaretChange, true);
  document.addEventListener('visibilitychange', onCaretChange);
  window.addEventListener('resize', onCaretChange, { passive: true });
  // Cmd-Tab can deactivate the window without a DOM focus event; the paint
  // hides the overlay and restores it when the window comes back.
  window.addEventListener('blur', onCaretChange);
  window.addEventListener('focus', onCaretChange);
  scheduleCaretPaint();
}

function uninstallCaretController() {
  if (!caretInstalled) return;
  caretInstalled = false;
  document.removeEventListener('selectionchange', onCaretChange);
  document.removeEventListener('focusin', onCaretChange);
  document.removeEventListener('focusout', onCaretChange);
  document.removeEventListener('input', onCaretChange, true);
  document.removeEventListener('keyup', onCaretChange, true);
  document.removeEventListener('mouseup', onCaretChange, true);
  document.removeEventListener('compositionstart', onCaretChange, true);
  document.removeEventListener('compositionend', onCaretChange, true);
  document.removeEventListener('scroll', onCaretChange, true);
  document.removeEventListener('visibilitychange', onCaretChange);
  window.removeEventListener('resize', onCaretChange);
  window.removeEventListener('blur', onCaretChange);
  window.removeEventListener('focus', onCaretChange);
  if (caretFrame !== 0) {
    cancelAnimationFrame(caretFrame);
    caretFrame = 0;
  }
  if (caretJumpFrame !== 0) {
    cancelAnimationFrame(caretJumpFrame);
    caretJumpFrame = 0;
  }
  caretResize?.disconnect();
  caretResize = null;
  caretResizeInput = null;
  caretObserver?.disconnect();
  caretObserver = null;
  caretForeignObserver?.disconnect();
  caretForeignObserver = null;
  caretForeignScope = null;
  dropCaret();
}
    /**
 * Rail foot measurement.
 *
 * The skin's rail chrome — the settings gear and the desktop update entry —
 * is fixed to the viewport, while the rail's remaining foot seat (settings and
 * the account launcher) stacks upward. Anchoring those controls with constants
 * assumes the foot is always one account row, so a taller settings row either
 * lands under the gear or pushes the account into it. This module measures the
 * marked settings seat and publishes its height as `--isl-foot-height`; the
 * stylesheets derive every anchor from that value.
 *
 * Contributed `sidebar.footer.action` guests no longer sit in this stack: they
 * live at the bottom of the workspace island (see `src/host/footer.js`), so
 * the rail reserve only has to track the settings/account seat.
 *
 * The walker writes the part asynchronously and the sidebar can remount, so
 * the module watches the part attribute; box changes come from the
 * ResizeObserver. It publishes on `requestAnimationFrame` (before paint) and
 * skips identical values, which keeps streaming conversation DOM out of this
 * path.
 *
 * `build.mjs` inlines this file into `client.js` the same way as
 * `src/host/runtime.js`, `src/host/caret.js` and `src/host/footer.js`, so it
 * must stay free of template internals: it may only touch the DOM and the
 * attribute below.
 */

/** The walker's marker for the host's rail foot seat. */
const FOOT_SELECTOR = '[data-islands-part~="settings-area"]';
/** The property the stylesheets read, with the bare-account fallback. */
const FOOT_HEIGHT_PROPERTY = '--isl-foot-height';

/**
 * Start measuring the foot seat.
 *
 * @returns {() => void} teardown, which removes the published property.
 */
function installFootMeasure() {
  if (typeof document === 'undefined' || document.body === null) return () => {};

  const body = document.body;
  let foot = null;
  let frame = 0;
  let published = '';
  let resize = null;

  const publish = () => {
    frame = 0;
    const next = document.querySelector(FOOT_SELECTOR);
    if (next === null) {
      if (foot !== null) {
        resize?.disconnect();
        foot = null;
      }
      if (published !== '') {
        body.style.removeProperty(FOOT_HEIGHT_PROPERTY);
        published = '';
      }
      return;
    }
    if (foot !== next) {
      foot = next;
      resize?.disconnect();
      resize?.observe(foot);
    }
    const height = foot.getBoundingClientRect().height;
    // Windows hides the foot seat when the sidebar collapses. A hidden seat is
    // not an empty stack: keep the stylesheet fallback instead of anchoring
    // the gear to the canvas edge.
    if (height === 0) {
      if (published !== '') {
        body.style.removeProperty(FOOT_HEIGHT_PROPERTY);
        published = '';
      }
      return;
    }
    const value = `${Math.round(height)}px`;
    if (value !== published) {
      body.style.setProperty(FOOT_HEIGHT_PROPERTY, value);
      published = value;
    }
  };

  const schedule = () => {
    if (frame !== 0) return;
    frame = window.requestAnimationFrame(publish);
  };

  if (typeof ResizeObserver === 'function') resize = new ResizeObserver(schedule);

  // A part write means the seat appeared, moved or was replaced. The seat's
  // own box changes are the ResizeObserver's job, so this observer never sees
  // streaming conversation DOM.
  const mutation = new MutationObserver(schedule);
  mutation.observe(body, {
    attributes: true,
    attributeFilter: ['data-islands-part'],
    subtree: true,
  });
  window.addEventListener('resize', schedule);

  publish();

  return () => {
    if (frame !== 0) window.cancelAnimationFrame(frame);
    resize?.disconnect();
    mutation.disconnect();
    window.removeEventListener('resize', schedule);
    body.style.removeProperty(FOOT_HEIGHT_PROPERTY);
  };
}
    /**
 * Workspace footer panel controller.
 *
 * `sidebar.footer.action` is a wide seat at the bottom of the workspace island
 * (see `src/20-sidebar.css`). The host owns the seat and a plugin owns the
 * content; this module owns the container's *user state*: whether the panel is
 * collapsed, the height the user dragged it to, the height cap, and the two
 * skin-owned affordances — a click bar that toggles the panel and a thin
 * strip above it that resizes. Everything is published on the body as the
 * `data-islands-footer-*` attributes and the `--isl-footer-*` properties, so
 * the stylesheet stays declarative and only the DOM is touched here.
 *
 * Both affordances are `position: fixed` elements appended to `<body>` instead
 * of children of the host's `footerActions`: React owns that container, and
 * injecting nodes into it would be reconciled away on the next render.
 * A body-level overlay also escapes the footer's own scroll clip, so the bar
 * can mask scrolling content and the resize strip can sit above the seam.
 *
 * `build.mjs` inlines this file into `client.js` like the other host modules,
 * so it must stay free of template internals.
 */

/** The walker's marker for the host's contributed-footer seat. */
const FOOTER_SEAT_SELECTOR = '[data-islands-part~="footer-actions"]';
/** The host's outlet wrapper inside that seat. */
const FOOTER_SLOT_SELECTOR = '[data-slot="sidebar.footer.action"]';
/** Persisted `{ v, collapsed, height }`. */
const FOOTER_STORAGE_KEY = 'dsh-islands-ui-plus:footer';
/** Bumped when the stored shape or its meaning changes. */
const FOOTER_STATE_VERSION = 2;
const FOOTER_COLLAPSED_ATTR = 'data-islands-footer-collapsed';
const FOOTER_EMPTY_ATTR = 'data-islands-footer-empty';
const FOOTER_HEIGHT_PROPERTY = '--isl-footer-height';
const FOOTER_MIN_PROPERTY = '--isl-footer-min';
const FOOTER_MAX_PROPERTY = '--isl-footer-max';
const FOOTER_HANDLE_CLASS = 'isl-footerHandle';
const FOOTER_RESIZE_CLASS = 'isl-footerResize';
/** Comfort baseline; a shorter guest keeps only its own height. */
const FOOTER_MIN_HEIGHT = 200;
/** A scrollbar for a few px of content is noise; grow to the content instead. */
const FOOTER_SLIVER_PX = 16;
/** Absolute cap; also capped to a share of the sidebar height. */
const FOOTER_MAX_PX = 800;
const FOOTER_MAX_SHARE = 0.45;
/** The resize strip sits this far above the bar, outside the button itself. */
const FOOTER_RESIZE_STRIP = 5;
/** Must match `.isl-footerHandle { height }`. */
const FOOTER_HANDLE_HEIGHT = 20;

/**
 * The height stored by a previous session. 1.2.x persisted the 200px drag
 * floor whenever a drag ended there; that value cannot be told apart from
 * "never dragged", and it is exactly what keeps a short footer padded to
 * 200px. Normalize it away once. A versioned 200px is a deliberate choice and
 * survives a reload.
 */
function footerStoredHeight(parsed) {
  const height = Number.isFinite(parsed?.height) ? Number(parsed.height) : null;
  if (parsed?.v !== FOOTER_STATE_VERSION && height !== null && height <= FOOTER_MIN_HEIGHT) {
    return null;
  }
  return height;
}

function readFooterState() {
  try {
    const raw = window.localStorage.getItem(FOOTER_STORAGE_KEY);
    if (raw === null) return { collapsed: false, height: null };
    const parsed = JSON.parse(raw);
    const collapsed = parsed?.collapsed === true;
    const height = footerStoredHeight(parsed);
    const state = { collapsed, height };
    // Stamp the current version so a later, deliberate 200px drag survives.
    if (parsed?.v !== FOOTER_STATE_VERSION) writeFooterState(state);
    return state;
  } catch {
    return { collapsed: false, height: null };
  }
}

function writeFooterState(state) {
  try {
    window.localStorage.setItem(
      FOOTER_STORAGE_KEY,
      JSON.stringify({ v: FOOTER_STATE_VERSION, collapsed: state.collapsed, height: state.height }),
    );
  } catch {
    /* private mode / quota: the state simply does not survive the reload */
  }
}

/**
 * The effective height cap: the absolute 800px ceiling or 45% of the sidebar,
 * whichever is smaller.
 */
function footerMaxHeight(sidebarHeight) {
  return sidebarHeight > 0
    ? Math.min(FOOTER_MAX_PX, Math.round(sidebarHeight * FOOTER_MAX_SHARE))
    : FOOTER_MAX_PX;
}

/**
 * The effective floor of the expanded seat: the 200px comfort baseline, or the
 * content's own natural height when that is shorter. The natural height already
 * contains the 20px click-bar gap and the 8px bottom inset, so a short guest
 * never gets padded with blank space. The cap wins on short sidebars.
 */
function footerMinHeight(contentHeight, sidebarHeight) {
  const cap = footerMaxHeight(sidebarHeight);
  const natural = contentHeight > 0 ? contentHeight : FOOTER_MIN_HEIGHT;
  return Math.min(FOOTER_MIN_HEIGHT, natural, cap);
}

/**
 * Clamp a requested footer height. The floor follows the content
 * (`footerMinHeight`), so dragging can never squash a short footer into the
 * old fixed 200px, and the 200px floor still yields to the cap on short
 * sidebars so the workspace is not crushed.
 */
function clampFooterHeight(value, sidebarHeight, contentHeight = FOOTER_MIN_HEIGHT) {
  const cap = footerMaxHeight(sidebarHeight);
  const floor = footerMinHeight(contentHeight, sidebarHeight);
  return Math.min(Math.max(value, floor), cap);
}

/**
 * The fixed height to publish, or `null` for `auto`.
 *
 * A stored height at the content floor is redundant when `auto` already equals
 * the content (a short guest). But when the content is taller than the floor
 * (the 200px baseline or the 45% cap), `auto` means the full content height:
 * keeping the fixed floor is what stops a bottom drag from snapping back to
 * the full content.
 */
function footerRenderedHeight(storedHeight, naturalHeight, sidebarHeight) {
  if (storedHeight === null) return null;
  const cap = footerMaxHeight(sidebarHeight);
  const floor = footerMinHeight(naturalHeight, sidebarHeight);
  if (floor >= naturalHeight && storedHeight <= floor) return null;
  const clamped = Math.ceil(clampFooterHeight(storedHeight, sidebarHeight, naturalHeight));
  // A scrollbar for a sliver of the last guest is just noise. Unless the cap
  // itself forces the scroll, grow to the content when the overflow is small.
  if (clamped < naturalHeight && naturalHeight <= cap && naturalHeight - clamped <= FOOTER_SLIVER_PX) {
    return Math.ceil(naturalHeight);
  }
  return clamped;
}

/**
 * Whether a footer seat holds a rendered guest.
 *
 * The host wraps its outlet and every guest in `display: contents` anchors, so
 * a guest that renders nothing (a launcher that only appears on its own state,
 * for example) still leaves a zero-height wrapper behind. Treat those wrappers
 * as transparent: only a real element — or text — counts as content.
 *
 * Presence, not geometry, decides: the empty state hides the seat, and a guest
 * mounting afterwards then has zero-size children, so a rect test would keep
 * the seat hidden forever. A child set to `display: none` is still empty.
 *
 * @param root - the seat's `[data-slot]` outlet, or the seat without one.
 * @param readStyle - computed-style reader, injectable for tests.
 * @returns whether the seat has content to show.
 */
function footerSlotHasContent(root, readStyle = (element) => getComputedStyle(element)) {
  if (root == null) return false;
  // Only text owned by a visible node counts: `textContent` would also read the
  // text of a `display: none` child and keep an empty footer open.
  const hasText = (node) => node.nodeType === 3 && String(node.data ?? '').trim() !== '';
  const visit = (element) => {
    const { display } = readStyle(element);
    if (display === 'none') return false;
    if (display !== 'contents') return true;
    for (const node of element.childNodes ?? []) {
      if (hasText(node)) return true;
      if (node.nodeType === 1 && visit(node)) return true;
    }
    return false;
  };
  for (const node of root.childNodes ?? []) {
    if (hasText(node)) return true;
    if (node.nodeType === 1 && visit(node)) return true;
  }
  return false;
}

/**
 * Install the workspace footer panel.
 *
 * @returns {() => void} teardown that restores the host's default footer.
 */
function installFooterPanel() {
  if (typeof document === 'undefined' || document.body === null) return () => {};

  const body = document.body;
  const state = readFooterState();
  let seat = null;
  let handle = null;
  let resize = null;
  let seatObserver = null;
  let bodyObserver = null;
  let langObserver = null;
  let seatResize = null;
  let emptyFrame = 0;
  let placeFrame = 0;
  let drag = null;
  let lastToggle = 0;

  const seatHeight = () => (seat === null ? 0 : seat.getBoundingClientRect().height);

  const rootHeight = () => {
    const root = seat?.closest('[data-islands-part~="sidebar-root"]');
    return root?.getBoundingClientRect().height ?? 0;
  };

  /**
   * The seat's natural height: flow content plus the seat's own vertical
   * padding and row gap. `sidebar.footer.action` is `display: contents`, so its
   * guests are the seat's flex items; recurse through such wrappers instead of
   * reading their zero-height box. Only called when a height has to be clamped
   * (a restored height or the start of a drag), never per frame.
   */
  const measureNatural = () => {
    if (seat === null) return FOOTER_MIN_HEIGHT;
    const style = getComputedStyle(seat);
    const rowGap = parseFloat(style.rowGap) || 0;
    let total = (parseFloat(style.paddingTop) || 0) + (parseFloat(style.paddingBottom) || 0);
    let items = 0;
    const visit = (element) => {
      const childStyle = getComputedStyle(element);
      if (childStyle.display === 'none') return;
      if (childStyle.position === 'absolute' || childStyle.position === 'fixed') return;
      if (childStyle.display === 'contents') {
        for (const child of element.children) visit(child);
        return;
      }
      total +=
        element.getBoundingClientRect().height +
        (parseFloat(childStyle.marginTop) || 0) +
        (parseFloat(childStyle.marginBottom) || 0);
      items += 1;
    };
    const root = seat.querySelector(FOOTER_SLOT_SELECTOR) ?? seat;
    for (const child of root.children) visit(child);
    return total + rowGap * Math.max(0, items - 1);
  };

  /** Natural height, reusing the drag-start measurement during a gesture. */
  const naturalHeight = () => (drag === null ? measureNatural() : drag.content);

  const clampHeight = (value, natural = naturalHeight()) =>
    clampFooterHeight(value, rootHeight(), natural);

  /**
   * Publish the CSS floor. Re-measuring during a drag would read layout every
   * pointer move, so the gesture reuses the height captured at drag start.
   * Returns the unrounded floor so `publish` can tell a meaningful stored
   * height from one that merely sits at the content floor.
   */
  const publishMin = (natural = naturalHeight(), sidebar = rootHeight()) => {
    const floor = footerMinHeight(natural, sidebar);
    body.style.setProperty(FOOTER_MIN_PROPERTY, `${Math.ceil(floor)}px`);
    return floor;
  };

  /** The footer is hidden when the sidebar is in its collapsed rail. */
  const onRail = () =>
    seat === null ? false : seat.closest('[data-islands-part~="sidebar-collapsed"]') !== null;

  /** The host sets documentElement.lang (zh-CN / en), so follow it. */
  const footerLabel = () =>
    (document.documentElement.lang || 'en').toLowerCase().startsWith('zh') ? '底部栏' : 'Footer';

  const place = () => {
    placeFrame = 0;
    if (handle === null) return;
    if (seat === null) {
      handle.hidden = true;
      if (resize !== null) resize.hidden = true;
      return;
    }
    const empty = body.hasAttribute(FOOTER_EMPTY_ATTR);
    const workspaceCollapsed = body.hasAttribute('data-islands-workspace-collapsed');
    const rect = seat.getBoundingClientRect();
    const visible = !empty && !onRail() && !workspaceCollapsed && rect.width > 0 && rect.height > 0;
    handle.hidden = !visible;
    if (resize !== null) resize.hidden = !visible || state.collapsed;
    if (!visible) return;
    const style = getComputedStyle(seat);
    const padLeft = parseFloat(style.paddingLeft) || 0;
    const padRight = parseFloat(style.paddingRight) || 0;
    // The horizontal inset is the footer's own padding in both states, so the
    // bar keeps one width instead of jumping wider when the panel collapses.
    // Collapsed adds a 1px vertical inset to keep the island's bottom border
    // visible instead of covering it.
    const verticalInset = state.collapsed ? 1 : 0;
    const left = rect.left + padLeft;
    const width = Math.max(0, rect.width - padLeft - padRight);
    handle.style.left = `${left}px`;
    handle.style.top = `${rect.top + verticalInset}px`;
    handle.style.width = `${width}px`;
    handle.style.height = state.collapsed ? `${FOOTER_HANDLE_HEIGHT - verticalInset * 2}px` : '';
    if (resize !== null && !state.collapsed) {
      resize.style.left = `${left}px`;
      resize.style.top = `${rect.top - FOOTER_RESIZE_STRIP}px`;
      resize.style.width = `${width}px`;
      resize.style.height = `${FOOTER_RESIZE_STRIP}px`;
    }
  };

  const schedulePlace = () => {
    if (placeFrame !== 0) return;
    placeFrame = window.requestAnimationFrame(place);
  };

  const publish = () => {
    body.toggleAttribute(FOOTER_COLLAPSED_ATTR, state.collapsed);
    const natural = naturalHeight();
    const sidebar = rootHeight();
    publishMin(natural, sidebar);
    body.style.setProperty(FOOTER_MAX_PROPERTY, `${footerMaxHeight(sidebar)}px`);
    const rendered = footerRenderedHeight(state.height, natural, sidebar);
    if (rendered === null) body.style.removeProperty(FOOTER_HEIGHT_PROPERTY);
    else body.style.setProperty(FOOTER_HEIGHT_PROPERTY, `${rendered}px`);
    if (handle !== null) {
      handle.setAttribute('aria-expanded', state.collapsed ? 'false' : 'true');
      handle.setAttribute('aria-label', footerLabel());
    }
    schedulePlace();
  };

  const persist = () => writeFooterState({ collapsed: state.collapsed, height: state.height });

  const setCollapsed = (collapsed) => {
    state.collapsed = collapsed;
    persist();
    publish();
  };

  const applyHeight = (value) => {
    state.height = Math.round(clampHeight(value));
    publish();
  };

  const hasContent = () => {
    if (seat === null) return false;
    // Older shells have no [data-slot] anchor; there the guests are the seat's
    // direct children.
    return footerSlotHasContent(seat.querySelector(FOOTER_SLOT_SELECTOR) ?? seat);
  };

  const updateEmpty = () => {
    emptyFrame = 0;
    // Toggle first: a hidden seat measures as zero, so removing the empty
    // marker before measuring is what lets a newly mounted guest report its
    // real height.
    body.toggleAttribute(FOOTER_EMPTY_ATTR, !hasContent());
    // Publish, not just the floor: the rendered height also follows content
    // changes (a sliver may grow, a shrunk guest may reveal a stored height).
    publish();
  };

  const scheduleEmpty = () => {
    if (emptyFrame !== 0) return;
    emptyFrame = window.requestAnimationFrame(updateEmpty);
  };

  const onClick = () => {
    // Some pointer stacks deliver both the pointer click and a synthetic
    // click; swallow the duplicate so one press is one toggle.
    const now = Date.now();
    if (now - lastToggle < 200) return;
    lastToggle = now;
    setCollapsed(!state.collapsed);
  };

  const onResizeDown = (event) => {
    if (event.button !== 0 || seat === null) return;
    // Measure once for the whole gesture: the drag floor follows the content,
    // so a short footer can be pulled back down to its own height.
    drag = {
      id: event.pointerId,
      startY: event.clientY,
      startHeight: seatHeight(),
      content: measureNatural(),
    };
    resize.classList.add('is-dragging');
    handle?.classList.add('is-dragging');
    resize.setPointerCapture?.(event.pointerId);
    resize.addEventListener('pointermove', onResizeMove);
    resize.addEventListener('pointerup', onResizeUp);
    resize.addEventListener('pointercancel', onResizeUp);
    event.preventDefault();
  };

  const onResizeMove = (event) => {
    if (drag === null || event.pointerId !== drag.id) return;
    const delta = event.clientY - drag.startY;
    if (delta === 0) return;
    // The footer is bottom-anchored, so dragging its top edge up grows it.
    applyHeight(drag.startHeight - delta);
  };

  const onResizeUp = () => {
    if (drag === null) return;
    resize.classList.remove('is-dragging');
    handle?.classList.remove('is-dragging');
    resize.removeEventListener('pointermove', onResizeMove);
    resize.removeEventListener('pointerup', onResizeUp);
    resize.removeEventListener('pointercancel', onResizeUp);
    drag = null;
    persist();
  };

  const ensureHandle = () => {
    if (handle === null) {
      handle = document.createElement('button');
      handle.type = 'button';
      handle.className = FOOTER_HANDLE_CLASS;
      handle.innerHTML =
        '<svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M2 6.5 5 3.5l3 3" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
      handle.addEventListener('click', onClick);
      handle.hidden = true;
    }
    if (handle.parentElement !== body) body.appendChild(handle);
    if (seat !== null) {
      if (!seat.id) seat.id = 'isl-footer-seat';
      handle.setAttribute('aria-controls', seat.id);
    }
    if (resize === null) {
      resize = document.createElement('div');
      resize.className = FOOTER_RESIZE_CLASS;
      resize.setAttribute('aria-hidden', 'true');
      resize.addEventListener('pointerdown', onResizeDown);
      resize.hidden = true;
    }
    if (resize.parentElement !== body) body.appendChild(resize);
    publish();
  };

  const observeSeat = () => {
    seatObserver?.disconnect();
    seatResize?.disconnect();
    if (seat === null) return;
    seatObserver = new MutationObserver(scheduleEmpty);
    // The empty state hides the seat with `display: none`, and a ResizeObserver
    // stays silent under a hidden subtree — so this observer is the only way a
    // guest that mounts later can bring the seat back. Watch every attribute and
    // text change rather than a whitelist: a guest may flip its own visibility
    // through a `data-*`/`aria-*` attribute, and a missed mutation would hide
    // the footer for good. The callback is rAF-coalesced and the check is cheap.
    seatObserver.observe(seat, {
      childList: true,
      subtree: true,
      attributes: true,
      characterData: true,
    });
    if (typeof ResizeObserver === 'function') {
      seatResize = new ResizeObserver(() => {
        schedulePlace();
        scheduleEmpty();
      });
      seatResize.observe(seat);
    }
    scheduleEmpty();
    schedulePlace();
  };

  const locate = () => {
    const next = document.querySelector(FOOTER_SEAT_SELECTOR);
    if (next === seat) return;
    seat = next;
    observeSeat();
  };

  const onBodyAttributeChange = (records) => {
    let parts = false;
    let layout = false;
    for (const record of records) {
      if (record.attributeName === 'data-islands-part') parts = true;
      if (record.attributeName === 'data-islands-workspace-collapsed') layout = true;
      if (record.attributeName === 'data-sidebar-drawer') layout = true;
    }
    if (parts) {
      locate();
      ensureHandle();
    }
    if (parts || layout) {
      schedulePlace();
      scheduleEmpty();
    }
  };

  const onResize = () => {
    publish();
    schedulePlace();
  };

  langObserver = new MutationObserver(publish);
  langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  bodyObserver = new MutationObserver(onBodyAttributeChange);
  bodyObserver.observe(body, {
    attributes: true,
    attributeFilter: ['data-islands-part', 'data-islands-workspace-collapsed', 'data-sidebar-drawer'],
    subtree: true,
  });

  // The narrow workspace drawer opens/closes with a transform, which does not
  // resize the seat. Reposition after the drawer's transition settles.
  const onTransitionEnd = (event) => {
    if (event.target instanceof Element && event.target.closest('[data-islands-part~="layout-frame"], [data-islands-part~="sidebar-root"]')) {
      schedulePlace();
    }
  };

  window.addEventListener('resize', onResize);
  window.addEventListener('scroll', schedulePlace, true);
  document.addEventListener('transitionend', onTransitionEnd, true);

  locate();
  ensureHandle();
  publish();
  scheduleEmpty();

  return () => {
    window.cancelAnimationFrame(placeFrame);
    window.cancelAnimationFrame(emptyFrame);
    seatObserver?.disconnect();
    seatResize?.disconnect();
    bodyObserver?.disconnect();
    langObserver?.disconnect();
    window.removeEventListener('resize', onResize);
    window.removeEventListener('scroll', schedulePlace, true);
    document.removeEventListener('transitionend', onTransitionEnd, true);
    handle?.remove();
    resize?.remove();
    body.removeAttribute(FOOTER_COLLAPSED_ATTR);
    body.removeAttribute(FOOTER_EMPTY_ATTR);
    body.style.removeProperty(FOOTER_HEIGHT_PROPERTY);
    body.style.removeProperty(FOOTER_MIN_PROPERTY);
    body.style.removeProperty(FOOTER_MAX_PROPERTY);
  };
}
    /**
 * Host collapse policy.
 *
 * The skin keeps the host sidebar expanded in both states; the host can still
 * enter `data-sidebar-collapsed` on its own — below the 1024px breakpoint, on
 * a viewport resize, or when the right panel opens on a narrow frame. The
 * conversion must not treat those automatic collapses as the user pressing
 * ⌘B: toggling the skin state there flips the workspace the user explicitly
 * collapsed. Only a collapse with no auto context is a user gesture.
 *
 * `build.mjs` inlines this file into `client.js`; unit tests import it from
 * source.
 */

/** The host's own narrow breakpoint (`SIDEBAR_AUTO_COLLAPSE` in ui-layout). */
const HOST_NARROW_MAX = 1024;
/** How long after a viewport resize the host collapse is considered automatic. */
const RESIZE_GRACE_MS = 300;

/**
 * What the skin should do with its own collapse state for a host collapse.
 *
 * @param {object} input
 * @param {boolean} input.skinEnabled - the skin is on (`body[data-islands-ui]`).
 * @param {boolean} input.drawer - the host is in its narrow drawer mode.
 * @param {number} input.width - viewport width.
 * @param {boolean} input.recentResize - a resize happened within the grace  * @param {boolean} input.skinCollapsed - the skin's workspace is currently hidden.
 * @returns {'ignore' | 'clear' | 'collapse' | 'expand'}
 *   ignore: skin off, do nothing;
 *   clear: drawer mode owns the state, show the workspace;
 *   collapse: hide the workspace (automatic collapse, or the user collapsed it);
 *   expand: the user asked to expand while the skin was collapsed.
 */
function hostCollapseAction({ skinEnabled, drawer, width, recentResize, skinCollapsed }) {
  if (!skinEnabled) return 'ignore';
  if (drawer) return 'clear';
  if (width < HOST_NARROW_MAX || recentResize) return 'collapse';
  return skinCollapsed ? 'expand' : 'collapse';
}
    /**
 * Compatibility gate for the Glass Cards UI skin.
 *
 * The plugin's own chrome is plain React and keeps rendering no matter what
 * DSH does, while every layout rule is keyed to host contracts and skin parts.
 * A renamed anchor therefore yields a half-skinned, overlapping UI instead of
 * a clean fallback, so a mismatched build must stay on the untouched default.
 *
 * Everything here is injected (`doc`, `win`, `now`, the contract probe and the
 * callbacks), which keeps the state machine free of template internals and
 * unit testable from source — the same split as `collapse.js`.
 *
 * Timeline, and why it is shaped this way:
 *   1. the shell mounts *after* the skin boots, and a cold start can take
 *      seconds, so slowness must never be read as a rename — the gate waits
 *      for the root slot up to `timeout`;
 *   2. once it is there, the frame parts get `partGrace` to commit; only their
 *      absence after that counts as a mismatch;
 *   3. a failed gate keeps watching for `healWindow` and turns the skin on by
 *      itself if the anchors arrive late;
 *   4. every deadline is measured on *visible* time and the notice is only
 *      shown to a visible window — a hidden or minimised window throttles
 *      timers (rAF stops outright), and judging it there used to disable the
 *      skin for a user who could not see why.
 */

const COMPAT_TIMING = Object.freeze({
  /** Poll cadence while the gate waits for the shell. */
  poll: 100,
  /** No root slot at all after this long (visible time): the shell never mounted. */
  timeout: 10000,
  /** Root slot present but the frame parts never followed: a rename, not slowness. */
  partGrace: 1500,
  /** Hold the notice back this long so a mount that merely ran late is silent. */
  toastDelay: 1500,
  /** Keep watching a failed gate this long (visible time); a late mount may heal it. */
  healWindow: 60000,
  healInterval: 400,
});

/**
 * @param {object} deps
 * @param {Document} deps.doc            page to observe; only `visibilityState`,
 *                                       `querySelector` and the visibility event are read
 * @param {Window} deps.win              timer host
 * @param {() => string[]} deps.missingAnchors contract probe (empty = the build matches)
 * @param {string} deps.rootSlot         selector that only exists once the shell mounted
 * @param {(state: {status: 'ok'|'missing', missing: string[]}) => void} deps.publish
 * @param {() => boolean} deps.readStored whether the user wants the skin at all
 * @param {() => void} deps.showToast
 * @param {() => void} deps.dismissToast idempotent; a no-op when nothing is on screen
 * @param {() => void} deps.activate
 * @param {(message: string, detail: object) => void} [deps.warn]
 * @param {(message: string) => void} [deps.info]
 * @param {() => number} [deps.now]      injectable clock (tests drive it)
 * @param {Partial<typeof COMPAT_TIMING>} [deps.timing]
 * @returns {{ start: () => void, stop: () => void }}
 */
function createCompatGate(deps) {
  const timing = { ...COMPAT_TIMING, ...(deps.timing ?? {}) };
  const doc = deps.doc;
  const win = deps.win;
  const now = deps.now ?? (() => Date.now());
  const warn = deps.warn ?? (() => {});
  const info = deps.info ?? (() => {});

  let timer = null;
  let toastTimer = null;
  /** 'pending' while waiting, then 'ok' or 'missing' — never back to pending. */
  let decision = 'pending';
  let mountedAt = null;
  let failedAt = 0;
  /** Wall-clock milliseconds spent hidden, so deadlines only burn visible time. */
  let paused = 0;
  let hiddenAt = doc.visibilityState === 'hidden' ? now() : null;
  let pendingToast = false;
  let stopped = false;

  const startedAt = now();

  /** Visible-time clock: frozen while the page is hidden. */
  const clock = () => (hiddenAt === null ? now() : hiddenAt) - paused;

  const clearTimers = () => {
    if (timer !== null) win.clearTimeout(timer);
    if (toastTimer !== null) win.clearTimeout(toastTimer);
    timer = null;
    toastTimer = null;
  };

  const schedule = (run, ms) => {
    if (stopped) return;
    if (timer !== null) win.clearTimeout(timer);
    timer = win.setTimeout(run, ms);
  };

  const showToast = () => {
    if (decision !== 'missing') return;
    // A hidden window would create the notice, never show it and then run its
    // auto-dismiss: keep it owed until someone is actually looking.
    if (doc.visibilityState === 'hidden') {
      pendingToast = true;
      return;
    }
    pendingToast = false;
    deps.showToast();
  };

  const fail = (missing) => {
    if (decision !== 'pending') return;
    decision = 'missing';
    failedAt = clock();
    deps.publish({ status: 'missing', missing });
    warn('[glass-cards] host contracts missing; the skin stayed off:', { missing });
    // Someone who already switched the skin off does not need a popup; the
    // settings page still carries the explanation.
    if (deps.readStored()) {
      if (toastTimer !== null) win.clearTimeout(toastTimer);
      toastTimer = win.setTimeout(() => {
        toastTimer = null;
        showToast();
      }, timing.toastDelay);
    }
    schedule(heal, timing.healInterval);
  };

  const pass = () => {
    if (decision === 'ok') return;
    const recovered = decision === 'missing';
    decision = 'ok';
    clearTimers();
    deps.publish({ status: 'ok', missing: [] });
    if (recovered) {
      // The notice may already be on screen; the skin is about to cover the
      // same surface, so take it down rather than leave it stranded.
      deps.dismissToast();
      info('[glass-cards] host contracts arrived after the gate gave up; the skin turned itself back on');
    }
    deps.activate();
  };

  function heal() {
    timer = null;
    if (stopped || decision !== 'missing') return;
    if (deps.missingAnchors().length === 0) {
      pass();
      return;
    }
    if (clock() - failedAt > timing.healWindow) return;
    schedule(heal, timing.healInterval);
  }

  function tick() {
    timer = null;
    if (stopped || decision !== 'pending') return;
    const missing = deps.missingAnchors();
    if (missing.length === 0) {
      pass();
      return;
    }
    if (doc.querySelector(deps.rootSlot) !== null) {
      // The shell mounted: give its parts the rest of the commit to show up,
      // then treat their absence as a renamed build. Note that `#root` having
      // any child is NOT this signal — the boot skeleton renders there
      // seconds before the shell does.
      if (mountedAt === null) mountedAt = clock();
      if (clock() - mountedAt >= timing.partGrace) {
        fail(missing);
        return;
      }
    } else if (clock() - startedAt >= timing.timeout) {
      fail(missing);
      return;
    }
    schedule(tick, timing.poll);
  }

  const onVisibility = () => {
    if (stopped) return;
    if (doc.visibilityState === 'hidden') {
      if (hiddenAt === null) hiddenAt = now();
      return;
    }
    if (hiddenAt !== null) {
      paused += now() - hiddenAt;
      hiddenAt = null;
    }
    // Waking up after a long hidden stretch: decide immediately instead of
    // waiting out a timer the browser throttled to the next minute.
    if (pendingToast) showToast();
    if (decision === 'pending') schedule(tick, 0);
    else if (decision === 'missing') schedule(heal, 0);
  };

  return {
    start() {
      doc.addEventListener('visibilitychange', onVisibility);
      schedule(tick, 0);
    },
    stop() {
      stopped = true;
      clearTimers();
      doc.removeEventListener('visibilitychange', onVisibility);
    },
  };
}
    /**
 * Runtime yield policy: when the skin should step aside, and when it may return.
 *
 * The skin's layout premise is that the host sidebar stays expanded. Another
 * plugin that owns the shell can meanwhile ask the host to collapse the very
 * same sidebar, and answer every expand with another collapse: measured on
 * 0.2.2-rc.5 with ds-bot in Bot mode, the two trade the sidebar about once a
 * second, and on a build where the trade closes inside one task it freezes the
 * page instead. Neither side is broken on its own, so the skin is the one that
 * has to give way.
 *
 * Deciding *that* cannot live in a timer: a synchronous trade never returns to
 * the event loop, so a `setTimeout` verdict would never run. The counter is
 * therefore fed from the collapse observer itself, on the same synchronous path
 * that does the conversion, and the yield happens from inside that path.
 *
 * Counting only the attribute's *appearance* is enough, and needs no
 * self-filtering: the skin only ever removes `data-sidebar-collapsed` (it
 * expands the sidebar), so an appearance always came from someone else.
 *
 * Everything here is injected (`now`, timers, the collapse probe and the
 * apply/publish callbacks), which keeps the machine free of template internals
 * and unit testable from source — the same split as `collapse.js`.
 *
 * Timing, and why it is shaped this way:
 *   1. a user who presses ⌘B twice in a row must not be read as a fight, so it
 *      takes `strikes` collapses inside `window` before the skin stands down;
 *   2. every attempt waits for the attribute to stay gone for a while, so an
 *      ongoing fight is never probed in the middle of itself. The waits form a
 *      short ladder (500ms, 1s, 1.5s) rather than one long fixed wait: the
 *      counterpart re-collapses 240-280ms after every restore, so half a second
 *      already separates "still fighting" from "done", and someone who just
 *      left Bot mode gets their skin back almost at once;
 *   3. three failed attempts mean this is persistent rather than a race, so the
 *      guard asks the user (`onPrompt`) instead of trading silently. Holding on
 *      a slow `holdGap` afterwards keeps recovery alive if the other side does
 *      eventually leave, without flickering every second until then;
 *   4. surviving one whole window resets the ladder, so a single recovery does
 *      not leave the skin slow to come back for the rest of the session.
 */

const YIELD_TIMING = Object.freeze({
  /** Collapses inside this window count as one contention. */
  window: 3000,
  /** Collapses within the window that stand the skin down. */
  strikes: 3,
  /** How long the attribute must stay gone before attempts 1, 2, 3… */
  ladder: Object.freeze([500, 1000, 1500]),
  /** Wait between attempts once the ladder is used up. */
  holdGap: 30000,
  /** Consecutive failed attempts that make this worth telling the user about. */
  promptAfter: 3,
  /** A hidden window throttles timers; look again later instead of probing. */
  hiddenRetry: 5000,
});

/**
 * @param {object} deps
 * @param {() => number} [deps.now]        injectable clock (tests drive it)
 * @param {(run: () => void, ms: number) => unknown} deps.schedule timer host
 * @param {(id: unknown) => void} deps.cancel           timer host
 * @param {(active: boolean) => void} deps.apply       attach/detach the skin
 * @param {() => boolean} deps.read                    is the host still collapsed?
 * @param {() => boolean} [deps.isHidden]              page hidden?
 * @param {(state: {status: string, since: number|null, attempts: number}) => void} [deps.onChange]
 * @param {(state: {attempts: number}) => void} [deps.onPrompt]  three failures and counting
 * @param {Partial<typeof YIELD_TIMING>} [deps.timing]
 * @returns {{
 *   observe: (collapsed: boolean, now?: number) => 'convert'|'skip',
 *   retry: (now?: number) => boolean,
 *   wake: (now?: number) => void,
 *   snapshot: () => {status: string, since: number|null, attempts: number},
 *   stop: () => void,
 * }}
 */
function createYieldGuard(deps) {
  const timing = { ...YIELD_TIMING, ...(deps.timing ?? {}) };
  const ladder = [...(timing.ladder ?? YIELD_TIMING.ladder)];
  const now = deps.now ?? (() => Date.now());
  const schedule = deps.schedule;
  const cancel = deps.cancel;
  const apply = deps.apply;
  const read = deps.read;
  const isHidden = deps.isHidden ?? (() => false);
  const onChange = deps.onChange ?? (() => {});
  const onPrompt = deps.onPrompt ?? (() => {});

  /** 'active' while the skin shows, 'yielded' while it stands down. */
  let state = 'active';
  /** Collapse timestamps still inside the current window. */
  let strikes = [];
  /** When the attribute was first seen gone, while yielded. */
  let absenceSince = null;
  /** When the skin last stood down. */
  let yieldedSince = null;
  /** Failed attempts since the last recovery; drives the wait and the prompt. */
  let attempts = 0;
  /** While set, a yield counts as a failed attempt. */
  let probationSince = null;
  /** The prompt fires once per hold, not once per failed attempt. */
  let prompted = false;
  let timer = null;
  let stopped = false;

  const snapshot = () => ({ status: state, since: yieldedSince, attempts });

  /** Wait before attempt `attempts + 1` once the sidebar has settled. */
  const waitBefore = (count) =>
    count < ladder.length ? ladder[count] : timing.holdGap;

  const clearTimer = () => {
    if (timer !== null) cancel(timer);
    timer = null;
  };

  /** Re-arm the probe from the current absence. */
  function arm(t) {
    clearTimer();
    if (stopped || state !== 'yielded') return;
    if (absenceSince === null) return;
    timer = schedule(() => probe(now()), Math.max(0, absenceSince + waitBefore(attempts) - t));
  }

  function settle(t) {
    timer = null;
    if (stopped || state !== 'active' || probationSince === null) return;
    const elapsed = t - probationSince;
    if (elapsed < timing.window) {
      timer = schedule(() => settle(now()), timing.window - elapsed);
      return;
    }
    // A whole window without a strike: the contention is over.
    probationSince = null;
    if (attempts !== 0 || prompted) {
      attempts = 0;
      prompted = false;
      onChange(snapshot());
    }
  }

  function standDown(t, fromProbation) {
    if (fromProbation) attempts += 1;
    state = 'yielded';
    strikes = [];
    absenceSince = null;
    probationSince = null;
    yieldedSince = t;
    clearTimer();
    apply(false);
    onChange(snapshot());
    if (fromProbation && attempts >= timing.promptAfter && !prompted) {
      prompted = true;
      onPrompt(snapshot());
    }
  }

  function probe(t) {
    timer = null;
    if (stopped || state !== 'yielded') return;
    if (read()) {
      // Collapsed again while waiting: the wait clock starts over.
      absenceSince = null;
      return;
    }
    if (isHidden()) {
      timer = schedule(() => probe(now()), timing.hiddenRetry);
      return;
    }
    state = 'active';
    strikes = [];
    yieldedSince = null;
    probationSince = t;
    apply(true);
    onChange(snapshot());
    timer = schedule(() => settle(now()), timing.window);
  }

  return {
    /**
     * Feed one observation of the host attribute. `convert` means the caller
     * may run its normal collapse conversion; `skip` means leave it alone.
     */
    observe(collapsed, at) {
      if (stopped) return 'skip';
      const t = typeof at === 'number' ? at : now();
      if (collapsed) {
        if (state === 'yielded') {
          // Still being collapsed while standing down: keep the wait clock off.
          absenceSince = null;
          clearTimer();
          return 'skip';
        }
        strikes = strikes.filter((stamp) => t - stamp < timing.window);
        strikes.push(t);
        if (strikes.length >= timing.strikes) {
          standDown(t, probationSince !== null);
          return 'skip';
        }
        return 'convert';
      }
      if (state === 'yielded') {
        if (absenceSince === null) absenceSince = t;
        arm(t);
      }
      return 'skip';
    },

    /** The settings page's and the toast's "try again": never waits. */
    retry(at) {
      if (stopped || state !== 'yielded' || read()) return false;
      probe(typeof at === 'number' ? at : now());
      return state === 'active';
    },

    /** Re-evaluate after the page became visible again. */
    wake(at) {
      if (stopped || state !== 'yielded') return;
      arm(typeof at === 'number' ? at : now());
    },

    snapshot,

    stop() {
      stopped = true;
      clearTimer();
    },
  };
}
    const CSS = "/* ---- 00-tokens.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 00 tokens\n   One source of truth for the skin. Every rule below reads these variables,\n   so light/dark, radius, elevation and spacing are changed in one place.\n   `--dsw-*` aliases are re-pointed at the Islands scale so shipped components\n   inherit the new language without per-component overrides.\n   ========================================================================== */\n\nbody[data-islands-ui] {\n  /* Canvas: the unified background all islands float on. */\n  --isl-canvas: #f7f7f7;\n\n  /* Island surfaces. */\n  --isl-surface: #ffffff;\n  --isl-surface-muted: #f3f5f8;\n  --isl-surface-sunken: #eceef3;\n  /* Hairlines: Islands uses tinted, very quiet borders. */\n  --isl-border-soft: rgba(17, 24, 39, 0.06);\n  --isl-border: rgba(17, 24, 39, 0.09);\n  --isl-border-strong: rgba(17, 24, 39, 0.14);\n  --isl-hover: rgba(17, 24, 39, 0.055);\n  --isl-active: rgba(17, 24, 39, 0.09);\n  --isl-accent: #4176e6;\n  /* Rail hover label: an inverted chip on light canvases. */\n  --isl-tooltip-bg: #17181b;\n  --isl-tooltip-fg: #ffffff;\n  --isl-tooltip-ring: transparent;\n  --isl-tooltip-shadow:\n    0 2px 6px rgba(17, 24, 39, 0.16), 0 10px 24px -12px rgba(17, 24, 39, 0.4);\n  /* Geometry. */\n  --isl-radius-xl: 20px;\n  --isl-radius-lg: 16px;\n  --isl-radius-md: 12px;\n  --isl-radius-sm: 8px;\n  --isl-gap: 5px;\n  --isl-topbar-height: 40px;\n  /* Extra chrome above the app top bar (the Windows title bar). */\n  --isl-chrome-top: 0px;\n  --isl-rail-width: 48px;\n  /* The collapsed track is the rail column by definition. */\n  --isl-rail-collapsed-width: var(--isl-rail-width);\n  /* Rail foot band: the space between the measured foot stack and the gear,\n     and between the gear and the update entry. */\n  --isl-foot-gap: 20px;\n  --isl-update-gap: 8px;\n  /* Elevation: a hairline ring plus one soft, deep shadow. */\n  --isl-shadow-island: none;\n  --isl-shadow-float:\n    0 0 0 1px rgba(17, 24, 39, 0.05), 0 10px 24px -10px rgba(17, 24, 39, 0.14),\n    0 28px 64px -32px rgba(17, 24, 39, 0.3);\n\n  /* ---- DSH alias layer -------------------------------------------------- */\n  --dsw-alias-bg-base: var(--isl-surface);\n  --dsw-alias-bg-layer-1: var(--isl-surface);\n  --dsw-alias-bg-layer-2: var(--isl-surface);\n  --dsw-alias-bg-layer-3: var(--isl-surface-muted);\n  --dsw-alias-bg-overlay: var(--isl-surface);\n  --dsw-alias-bg-module-platform: var(--isl-surface-muted);\n  --dsw-alias-bg-multi-select: var(--isl-surface-muted);\n  --dsw-alias-bg-skeleton: rgba(17, 24, 39, 0.06);\n  --dsw-specific-sidebar-fill: var(--isl-surface);\n  --dsw-specific-input-major: var(--isl-surface);\n  --dsw-specific-selector: var(--isl-surface-muted);\n  --dsw-specific-tip: var(--isl-surface-muted);\n  --dsw-specific-bubble: var(--isl-surface-muted);\n  --dsw-specific-bubble-highlight: #eef1f6;\n  --dsw-specific-sidebar-nav-item-active: var(--isl-surface-muted);\n  --dsw-specific-sidebar-nav-item-active-accent: color-mix(\n    in srgb,\n    var(--dsw-alias-state-business-primary) 16%,\n    transparent\n  );\n  --dsw-specific-menu: color-mix(in srgb, var(--isl-surface) 90%, transparent);\n  --dsw-alias-menu-group-header-fill: color-mix(in srgb, var(--isl-surface-muted) 92%, transparent);\n  --dsw-alias-markdown-code-block: var(--isl-surface-muted);\n  --dsw-alias-markdown-code-block-banner: var(--isl-surface-muted);\n  --dsw-alias-markdown-inline-code: var(--isl-surface-muted);\n  --dsw-alias-markdown-tag: var(--isl-surface-muted);\n  --dsw-alias-settings-card-fill: color-mix(in srgb, var(--isl-surface-muted) 68%, var(--isl-surface));\n  --dsw-alias-settings-card-stroke: var(--isl-border-soft);\n  --dsw-alias-border-l1: var(--isl-border-soft);\n  --dsw-alias-border-l2: var(--isl-border-soft);\n  --dsw-alias-border-l3: var(--isl-border);\n  --dsw-alias-border-l4: var(--isl-border-strong);\n  --dsw-alias-interactive-bg-hover: var(--isl-hover);\n  --dsw-alias-interactive-bg-active: var(--isl-active);\n  --dsw-alias-interactive-bg-hover-solid: var(--isl-surface-muted);\n  --dsw-alias-button-elevated-fill: var(--isl-surface);\n  --dsw-alias-button-floating-fill: var(--isl-surface);\n  --dsw-alias-button-floating-hover: var(--isl-surface-muted);\n  --dsw-radius-xs: 6px;\n  --dsw-radius-sm: 8px;\n  --dsw-radius-md: 10px;\n  --dsw-radius-lg: 14px;\n  --dsw-radius-xl: 18px;\n  --dsw-radius-panel: 20px;\n  --dsw-menu-backdrop-filter: blur(18px) saturate(140%);\n  --dsw-mask-blur: blur(3px);\n  --dsw-alias-bg-mask-1: rgba(107, 114, 128, 0.3);\n  --dsw-alias-bg-mask-2: rgba(107, 114, 128, 0.18);\n\n  background-color: var(--isl-canvas) !important;\n}\n\n/* Elevation tokens are declared on `body, body *` by the shipped theme, so the\n   override has to be declared on descendants too, not only on body. */\nbody[data-islands-ui] * {\n  --dsw-elevation-stroke-color: var(--isl-border);\n  --dsw-elevation-stroke: 0 0 0 0.5px var(--isl-border);\n  --dsw-elevation-soft:\n    0 0 0 0.5px var(--isl-border), 0 6px 16px -6px rgba(17, 24, 39, 0.1),\n    0 18px 40px -24px rgba(17, 24, 39, 0.24);\n  --dsw-elevation-panel:\n    0 0 0 0.5px var(--isl-border), 0 8px 20px -8px rgba(17, 24, 39, 0.12),\n    0 24px 48px -28px rgba(17, 24, 39, 0.24);\n  --dsw-elevation-prominent:\n    0 0 0 0.5px var(--isl-border), 0 12px 28px -10px rgba(17, 24, 39, 0.16),\n    0 32px 64px -32px rgba(17, 24, 39, 0.3);\n  --dsw-shadow-lv1: 0 2px 4px rgba(17, 24, 39, 0.05);\n  --dsw-shadow-lv2: 0 4px 12px rgba(17, 24, 39, 0.06), 0 2px 8px rgba(17, 24, 39, 0.04);\n  --dsw-shadow-lv3:\n    0 0 1px rgba(17, 24, 39, 0.2), 0 12px 32px rgba(17, 24, 39, 0.08);\n}\n\n/* ---- Dark --------------------------------------------------------------- */\nbody[data-islands-ui][data-ds-dark-theme] {\n  --isl-canvas: #0f1012;\n\n  --isl-surface: #1b1c1f;\n  --isl-surface-muted: #232428;\n  --isl-surface-sunken: #151619;\n  --isl-border-soft: rgba(255, 255, 255, 0.06);\n  --isl-border: rgba(255, 255, 255, 0.09);\n  --isl-border-strong: rgba(255, 255, 255, 0.16);\n  --isl-hover: rgba(255, 255, 255, 0.06);\n  --isl-active: rgba(255, 255, 255, 0.1);\n  /* On a dark canvas the chip cannot invert, so it lifts instead: one step\n     above the rail surface, a faint ring and a deeper shadow. */\n  --isl-tooltip-bg: #2c2d31;\n  --isl-tooltip-fg: #f4f5f7;\n  --isl-tooltip-ring: rgba(255, 255, 255, 0.09);\n  --isl-tooltip-shadow: 0 10px 26px -12px rgba(0, 0, 0, 0.72);\n  --isl-shadow-island: none;\n  --isl-shadow-float:\n    0 0 0 1px rgba(0, 0, 0, 0.55), 0 12px 28px -12px rgba(0, 0, 0, 0.6),\n    0 32px 72px -36px rgba(0, 0, 0, 0.85);\n\n  --dsw-alias-bg-skeleton: rgba(255, 255, 255, 0.07);\n  --dsw-specific-bubble-highlight: #2a2c31;\n  --dsw-specific-menu: color-mix(in srgb, var(--isl-surface) 88%, transparent);\n  --dsw-alias-bg-mask-1: rgba(0, 0, 0, 0.55);\n  --dsw-alias-bg-mask-2: rgba(0, 0, 0, 0.32);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] * {\n  --dsw-elevation-stroke-color: var(--isl-border);\n  --dsw-elevation-stroke: 0 0 0 0.5px var(--isl-border);\n  --dsw-elevation-soft:\n    0 0 0 0.5px var(--isl-border), 0 8px 20px -8px rgba(0, 0, 0, 0.55),\n    0 20px 44px -24px rgba(0, 0, 0, 0.7);\n  --dsw-elevation-panel:\n    0 0 0 0.5px var(--isl-border), 0 10px 24px -10px rgba(0, 0, 0, 0.55),\n    0 28px 56px -30px rgba(0, 0, 0, 0.75);\n  --dsw-elevation-prominent:\n    0 0 0 0.5px var(--isl-border), 0 14px 32px -12px rgba(0, 0, 0, 0.6),\n    0 36px 72px -36px rgba(0, 0, 0, 0.85);\n  --dsw-shadow-lv1: 0 2px 6px rgba(0, 0, 0, 0.35);\n  --dsw-shadow-lv2: 0 6px 16px rgba(0, 0, 0, 0.4);\n  --dsw-shadow-lv3: 0 0 1px rgba(0, 0, 0, 0.6), 0 16px 40px rgba(0, 0, 0, 0.45);\n}\n\n/* Windows keeps its native title bar above the app top bar. The title bar is\n   the only chrome there: the island top bar is not rendered, so its 40px\n   reservation collapses and the islands start directly below the caption. */\nhtml[data-windows-titlebar] body[data-islands-ui] {\n  --isl-chrome-top: var(--dsh-windows-titlebar-height, 32px);\n  --isl-topbar-height: 0px;\n}\n\n/* User-selected accent: remap the business tokens everywhere. */\nbody[data-islands-ui][data-islands-accent],\nbody[data-islands-ui][data-islands-accent] * {\n  --dsw-alias-state-business-primary: var(--isl-accent);\n  --dsw-alias-state-business-tertiary: color-mix(in srgb, var(--isl-accent) 16%, transparent);\n}\n\n/* macOS ships a tinted, translucent sidebar. Islands wants an opaque canvas\n   instead, so the tint is replaced everywhere it is declared. */\nhtml[data-platform='darwin'] body[data-islands-ui],\nhtml[data-platform='darwin'] body[data-islands-ui][data-ds-dark-theme] {\n  --dsw-specific-menu: color-mix(in srgb, var(--isl-surface) 88%, transparent);\n  --dsw-alias-menu-group-header-fill: color-mix(in srgb, var(--isl-surface-muted) 94%, transparent);\n}\n\n/* DSH shapes every corner through a global `*` rule\n   (`corner-shape: superellipse(1.5)`), which renders a 50% radius as the\n   host's iOS-style squircle instead of a circle. The islands keep that\n   language, but anything the skin means as a true circle — or as a pill whose\n   ends must stay round — opts back to round arcs. Chromium supports\n   `corner-shape`; elsewhere the declaration is ignored and the radius alone\n   already draws a circle. */\nbody[data-islands-ui] .isl-updateButton,\nbody[data-islands-ui] .isl-updateErrorDot,\nbody[data-islands-ui] .isl-railRipple,\nbody[data-islands-ui] .isl-effortSlider::-webkit-slider-thumb,\nbody[data-islands-ui] .isl-switch,\nbody[data-islands-ui] .isl-switchThumb,\nbody[data-islands-ui] .isl-accentSwatch,\nbody[data-islands-ui] .isl-accentCustom {\n  corner-shape: round;\n}\n\n/* ---- 10-shell.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 10 shell\n   The frame becomes a canvas; the three columns become detachable islands.\n   ========================================================================== */\n\nbody[data-islands-ui] [data-islands-part~='layout-frame'] {\n  /* The ocean is a solid surface, never the desktop showing through vibrancy. */\n  background: var(--isl-canvas);\n  padding: calc(var(--isl-chrome-top) + var(--isl-topbar-height) + var(--isl-gap)) var(--isl-gap) var(--isl-gap);\n  /* Column gap only: the empty bottom track must not steal an extra row gap,\n     so the islands stay symmetric top and bottom. */\n  gap: 0 var(--isl-gap);\n}\n\n/* A real bottom panel (terminal, banner) still gets breathing room. */\nbody[data-islands-ui] [data-shell-bottom]:has([data-slot='shell.bottom'] > *) {\n  margin-top: var(--isl-gap);\n}\n\n/* The closed right column is a zero-width track, but the grid still reserves a\n   gap beside it; pull the centre island over that gap so the canvas margin on\n   the right equals the margin on the left. */\nbody[data-islands-ui] [data-islands-part~='layout-frame'][data-rightbar-collapsed] [data-islands-part~='center-column'] {\n  margin-right: calc(-1 * var(--isl-gap));\n}\n\n/* Center column: the conversation island. */\nbody[data-islands-ui] [data-islands-part~='center-column'] {\n  background: var(--isl-surface);\n  border: 1px solid var(--isl-border-soft);\n  border-radius: var(--isl-radius-lg);\n  box-shadow: var(--isl-shadow-island);\n  overflow: hidden;\n}\n\n/* Shipped desktop rules paint the sidebar with a gradient and give the center\n   column a left hairline; both are removed so the canvas reads as one plane. */\n[data-platform='darwin'] body[data-islands-ui] [data-islands-part~='layout-frame'] {\n  background: var(--isl-canvas);\n}\n\n[data-platform='darwin'] body[data-islands-ui] [data-islands-part~='layout-frame']:not([data-sidebar-drawer]) [data-islands-part~='sidebar-column'] {\n  background: transparent;\n  border-right: 0;\n  backdrop-filter: none;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-column'] {\n  background: transparent;\n  border-right: 0;\n}\n\n[data-platform='darwin'] body[data-islands-ui] [data-islands-part~='center-column'],\nbody[data-islands-ui] [data-islands-part~='center-column'] {\n  background: var(--isl-surface);\n  border: 1px solid var(--isl-border-soft);\n  border-left: 1px solid var(--isl-border-soft);\n}\n\nbody[data-islands-ui] [data-islands-part~='main-panel'] {\n  background: transparent;\n}\n\n/* Right workbench: only while a pane is open does the column render an island. */\nbody[data-islands-ui] [data-rightbar-col] {\n  background: transparent;\n}\n\nbody[data-islands-ui] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']) {\n  background: var(--isl-surface);\n  border: 1px solid var(--isl-border-soft);\n  border-radius: var(--isl-radius-lg);\n  box-shadow: var(--isl-shadow-island);\n  overflow: clip;\n}\n\n/* Drawer mask on narrow windows: Islands keeps the veil light and blurred. */\nbody[data-islands-ui] [data-sidebar-mask] {\n  background: var(--dsw-alias-bg-mask-1);\n  backdrop-filter: var(--dsw-mask-blur);\n}\n\n/* A fullscreen right pane is still mounted inside the frame's right track and\n   positioned with `right: 0`. While that track is zero-width the pane covers\n   the window almost by accident; as soon as the track has any width the pane is\n   pushed off-screen, so the window shows plain canvas while the toggle still\n   reports the pane as open. A fullscreen pane owns the window, so pin it to the\n   viewport and stop letting the grid decide where it lands. */\nbody[data-islands-ui] [data-sidebar-right-panel][data-sidebar-right-panel='fullscreen'][data-sidebar-right-open] {\n  position: fixed;\n  inset:\n    calc(var(--isl-chrome-top) + var(--isl-topbar-height) + var(--isl-gap))\n    0\n    var(--isl-gap)\n    0;\n  width: auto !important;\n  height: auto !important;\n  max-width: none !important;\n  max-height: none !important;\n  /* Above the drawer mask (70), the drawer (71) and the shell overlay (72). */\n  z-index: 78;\n}\n\n/* The shell overlay layer is where the rail and window top bar live. In\n   drawer mode it must paint above the drawer mask (70) and the drawer (71),\n   otherwise the persistent rail disappears under the open workspace drawer. */\n@media (width <= 767px) {\n  body[data-islands-ui] [data-shell-overlay] {\n    z-index: 72;\n  }\n}\n\n/* The resize handle is invisible chrome; keep it grabbable but quiet. */\nbody[data-islands-ui] [data-side='sidebar'],\nbody[data-islands-ui] [data-side='rightbar'] {\n  width: 10px;\n  margin-left: -5px;\n}\n\n/* The shell computes the right handle's inline `left` from the frame's\n   border-box width, but its absolute containing block is the padded grid area\n   and the panel itself sits inside the right padding. That shifts the handle\n   two gaps to the right — wholly inside the right island. Cancel the frame's\n   horizontal padding so the strip straddles the right island's left edge\n   (covering the whole canvas gap plus 5px of the panel) like the left one. */\nbody[data-islands-ui] [data-side='rightbar'] {\n  margin-left: calc(-5px - 2 * var(--isl-gap));\n}\n\n/* Windows title bar keeps its native height; the frame padding already gives\n   the rounded content corner room, so only the radius is unified. */\n[data-windows-titlebar] body[data-islands-ui] [data-islands-part~='center-column'] {\n  border-radius: var(--isl-radius-lg);\n}\n\n[data-windows-titlebar] body[data-islands-ui] [data-islands-part~='layout-frame'] {\n  background: var(--isl-canvas);\n}\n\n/* Collapsed sidebar on macOS drops the center column's left hairline; the\n   island keeps its outline regardless. */\n[data-platform='darwin'] body[data-islands-ui] [data-sidebar-collapsed] [data-islands-part~='center-column'] {\n  border-left: 1px solid var(--isl-border-soft);\n}\n\n/* ==========================================================================\n   Workbench panels (better-sidebar bottom dock + native right sidebar)\n   Both must read as independent islands, not as sheets pasted onto the\n   conversation island.\n   ========================================================================== */\n\n/* The bottom workbench reserves its height on the conversation column, not on\n   the inner panel, so the island itself shrinks and a canvas gap opens between\n   the two islands. The peer-specific rules live in 60-peers.css. */\nbody[data-islands-ui] [data-islands-part~='center-column'] {\n  margin-bottom: var(--dsh-sidebar-height, 0px);\n  transition: margin-bottom var(--ds-transition-duration-slow) var(--ds-ease-in-out);\n}\n\n/* The native right sidebar keeps its own width preference, which can exceed\n   the track the frame grants; clamp it to the track so it never hangs over\n   the conversation island. */\nbody[data-islands-ui] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']) {\n  box-sizing: border-box;\n  width: 100% !important;\n  max-width: 100% !important;\n  min-width: 0;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  body[data-islands-ui] [data-islands-part~='center-column'] {\n    transition: none;\n  }\n}\n\n/* ==========================================================================\n   Independent workspace collapse\n   The DSH collapse swaps the whole sidebar render tree for its rail-only\n   variant. Instead the expanded rail stays mounted and only the workspace\n   column hides, so the left column never re-renders or re-flows.\n   ========================================================================== */\n\n/* The width handle keeps its expanded inline position while the workspace is\n   collapsed, which would leave an invisible drag target over the conversation.\n   The workspace must be expanded to resize it. */\nbody[data-islands-ui][data-islands-workspace-collapsed] [data-side='sidebar'] {\n  display: none;\n}\n\n/* The right column must keep its own track while the workspace is collapsed.\n   Pin it to 0 only while the right pane is closed; when it opens, use the\n   pane's PREFERRED width (published by the client). Reading the current\n   column width here deadlocks: it is 0 while closed, so opening the pane\n   could never grow the track, and the panel's `width: 100%` clamp would keep\n   it at two border pixels. The fallback keeps the pane visible even before\n   the width source has been located. */\nbody[data-islands-ui][data-islands-workspace-collapsed]\n  [data-islands-part~='layout-frame']:not(\n    :has([data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']))\n  ) {\n  grid-template-columns:\n    var(--isl-rail-collapsed-width) minmax(0, 1fr) 0 !important;\n}\n\nbody[data-islands-ui][data-islands-workspace-collapsed]\n  [data-islands-part~='layout-frame']:has(\n    [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen'])\n  ) {\n  grid-template-columns:\n    var(--isl-rail-collapsed-width) minmax(0, 1fr)\n    var(--isl-rightbar-w, max(300px, 45vw)) !important;\n}\n\nbody[data-islands-ui] [data-islands-part~='layout-frame'][data-islands-animating] {\n  transition: grid-template-columns var(--ds-transition-duration-slow) var(--ds-ease-in-out);\n}\n\n/* ---- 15-topbar.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 15 top bar\n   A window-chrome strip above the three islands on platforms that need one.\n   It clears the macOS traffic lights and docks the header tools; Windows\n   renders neither, using its native caption row and conversation header.\n   ========================================================================== */\n\n/* Registered even when the skin is off; the base rule keeps it out of the way. */\n.isl-topbar {\n  display: none;\n}\n\nbody[data-islands-ui] .isl-topbar {\n  position: fixed;\n  inset: var(--isl-chrome-top) 0 auto;\n  z-index: 30;\n  box-sizing: border-box;\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  height: var(--isl-topbar-height);\n  /* macOS centers the traffic lights in its 48px window-chrome band; the\n     controls follow that center (10 + 14 = 24), not the 40px bar's own. */\n  padding: 10px 10px 0 8px;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 13px;\n  line-height: 20px;\n  /* The bar itself must never swallow clicks meant for controls that are\n     docked over it; only the toggle and the drag handle opt back in. */\n  pointer-events: none;\n  -webkit-app-region: no-drag;\n  user-select: none;\n}\n\n/* Left lead (traffic-light strip) and the centre of the bar are draggable;\n   both stop short of the docked controls so clicks keep working. */\n/* The 88px lead exists only for the macOS traffic lights. */\nbody[data-islands-ui] .isl-topbarLead {\n  display: none;\n}\n\nhtml[data-platform='darwin'] body[data-islands-ui] .isl-topbar {\n  padding-left: 88px;\n}\n\nhtml[data-platform='darwin'] body[data-islands-ui] .isl-topbarLead {\n  position: absolute;\n  inset: 0 auto 0 0;\n  display: block;\n  width: 88px;\n  pointer-events: auto;\n  -webkit-app-region: drag;\n}\n\nbody[data-islands-ui] .isl-topbarDrag {\n  flex: 1;\n  align-self: stretch;\n  min-width: 0;\n  margin-right: 250px;\n  pointer-events: auto;\n  -webkit-app-region: drag;\n}\n\n/* Windows has no island top bar: every control lives in the native caption row\n   or the conversation header, so the strip and its 40px reservation are gone. */\nhtml[data-windows-titlebar] body[data-islands-ui] .isl-topbar {\n  display: none;\n}\n\nbody[data-islands-ui] .isl-topbarToggle {\n  box-sizing: border-box;\n  flex: none;\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  padding: 0;\n  border: 0;\n  border-radius: var(--isl-radius-sm);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  pointer-events: auto;\n  -webkit-app-region: no-drag;\n}\n\nbody[data-islands-ui] .isl-topbarToggle:hover {\n  background: var(--isl-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\nbody[data-islands-ui] .isl-topbarToggle:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n\n/* Narrow desktop: the top bar remains the window chrome (drag strip + right\n   panel toggle), but the rail's home button owns the workspace drawer. The\n   chrome must paint above the drawer mask (70) and the drawer (71). */\n@media (width <= 767px) {\n  body[data-islands-ui] .isl-topbar {\n    z-index: 72;\n  }\n\n  body[data-islands-ui] .isl-topbarToggle {\n    display: none;\n  }\n\n  body[data-islands-ui] .isl-topbarDrag {\n    margin-right: 40px;\n  }\n}\n\n/* ---- 16-rail.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 16 left rail\n   Every registered panel launcher lives directly in the rail. Drag an icon to\n   reorder it; right-click the rail to show or hide launchers.\n   ========================================================================== */\n\n/* Registered even while the skin is off; the base rule keeps the launchers\n   out of the page until the attribute says otherwise. */\n.isl-rail {\n  display: none;\n}\n\n.isl-railGhost {\n  display: none;\n}\n\nbody[data-islands-ui] .isl-rail {\n  position: fixed;\n  top: calc(var(--isl-chrome-top) + var(--isl-topbar-height) + 10px);\n  left: var(--isl-gap);\n  z-index: 25;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 4px;\n  width: var(--isl-rail-width);\n  /* Reserve the measured foot stack plus the fixed band above it: one foot\n     gap, the gear, and one more gap before the list. The fallback is the bare\n     account row, so a shell without the measure keeps the shipped geometry. */\n  max-height: calc(\n    100vh - var(--isl-chrome-top) - var(--isl-topbar-height)\n      - var(--isl-foot-height, 36px) - var(--isl-foot-gap) - 36px - var(--isl-foot-gap)\n  );\n  padding: 2px 6px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: none;\n  pointer-events: auto;\n  user-select: none;\n}\n\nbody[data-islands-ui] .isl-rail::-webkit-scrollbar {\n  width: 0;\n  height: 0;\n}\n\n/* The settings seat on the sidebar foot renders a launcher into a host slot\n   with no skin wrapper, so the button hides itself when the skin is off. */\n.isl-railBtn {\n  display: none;\n}\n\nbody[data-islands-ui] .isl-railBtn {\n  box-sizing: border-box;\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  border: 0;\n  border-radius: var(--isl-radius-md);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  touch-action: none;\n  transition:\n    background-color 0.12s var(--ds-ease-in-out),\n    color 0.12s var(--ds-ease-in-out),\n    opacity 0.12s var(--ds-ease-in-out);\n}\n\nbody[data-islands-ui] .isl-railBtn:hover {\n  background: var(--isl-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\n/* ---- Hover label ------------------------------------------------------- */\n/* The rail clips horizontally (`overflow-x: hidden`) and scrolls vertically,\n   so the label cannot be a pseudo-element of the tile: it is a fixed-position\n   pill portalled to <body> and parked just right of the hovered tile, centred\n   on it. It never takes pointer events, so it cannot steal the hover it\n   belongs to. */\nbody[data-islands-ui] .isl-railTip {\n  position: fixed;\n  z-index: 1200;\n  box-sizing: border-box;\n  max-width: 220px;\n  padding: 6px 12px;\n  border-radius: 10px;\n  background: var(--isl-tooltip-bg);\n  box-shadow:\n    0 0 0 1px var(--isl-tooltip-ring),\n    var(--isl-tooltip-shadow);\n  color: var(--isl-tooltip-fg);\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 500;\n  line-height: 18px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  pointer-events: none;\n  user-select: none;\n  transform: translateY(-50%);\n  animation: isl-rail-tip-in 120ms var(--ds-ease-in-out) both;\n}\n\n@keyframes isl-rail-tip-in {\n  from {\n    opacity: 0;\n    transform: translate(-4px, -50%);\n  }\n\n  to {\n    opacity: 1;\n    transform: translate(0, -50%);\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  body[data-islands-ui] .isl-railTip {\n    animation: none;\n  }\n}\n\n/* The house is a pure navigation trigger (conversation / workspace drawer),\n   not a destination in the panel model. It has no persistent selected state;\n   hover keeps the standard rail feedback and a click paints a translucent\n   ripple clipped to the rounded tile. */\nbody[data-islands-ui] .isl-railBtn[data-rail-id='workspace'] {\n  position: relative;\n  overflow: hidden;\n}\n\nbody[data-islands-ui] .isl-railRipple {\n  position: absolute;\n  display: block;\n  border-radius: 50%;\n  background: currentColor;\n  pointer-events: none;\n  transform: translate(-50%, -50%) scale(0.2);\n  animation: isl-rail-ripple 560ms cubic-bezier(0.2, 0.6, 0.3, 1) forwards;\n  will-change: transform, opacity;\n}\n\n@keyframes isl-rail-ripple {\n  0% {\n    transform: translate(-50%, -50%) scale(0.2);\n    opacity: 0.2;\n  }\n\n  100% {\n    transform: translate(-50%, -50%) scale(1);\n    opacity: 0;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  body[data-islands-ui] .isl-railRipple {\n    animation-duration: 1ms;\n  }\n}\n\nbody[data-islands-ui] .isl-railBtn.is-active {\n  background: var(--isl-active);\n  color: var(--dsw-alias-label-primary);\n}\n\nbody[data-islands-ui] .isl-railBtn:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n\nbody[data-islands-ui] .isl-rail.is-dragging,\nbody[data-islands-ui] .isl-rail.is-dragging .isl-railBtn {\n  cursor: grabbing;\n}\n\nbody[data-islands-ui] .isl-railBtn.is-dragging {\n  background: var(--isl-active);\n  opacity: 0.45;\n}\n\n/* Floating copy of the dragged icon; follows the pointer at 90% opacity. */\nbody[data-islands-ui] .isl-railGhost {\n  position: fixed;\n  top: 0;\n  left: 0;\n  z-index: 1200;\n  box-sizing: border-box;\n  display: grid;\n  place-items: center;\n  width: 36px;\n  height: 36px;\n  border: 1px solid var(--isl-border-soft);\n  border-radius: var(--isl-radius-md);\n  background: var(--isl-surface);\n  box-shadow: var(--isl-shadow-float);\n  color: var(--dsw-alias-label-primary);\n  opacity: 0.9;\n  pointer-events: none;\n  will-change: transform;\n}\n\nbody[data-islands-ui] .isl-railAdd {\n  color: var(--dsw-alias-label-tertiary);\n}\n\nbody[data-islands-ui] .isl-railDivider {\n  flex: none;\n  width: 24px;\n  height: 1px;\n  margin: 2px 0;\n  background: var(--isl-border-soft);\n}\n\n/* ---- Rail management menu --------------------------------------------- */\nbody[data-islands-ui] .isl-railMenu {\n  position: fixed;\n  z-index: 35;\n  box-sizing: border-box;\n  width: 248px;\n  max-height: min(60vh, 440px);\n  padding: 6px;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: thin;\n  border: 1px solid var(--isl-border-soft);\n  border-radius: var(--isl-radius-md);\n  background: var(--isl-surface);\n  box-shadow: var(--isl-shadow-float);\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  line-height: 20px;\n  user-select: none;\n}\n\nbody[data-islands-ui] .isl-railMenuTitle {\n  padding: 4px 8px 6px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\nbody[data-islands-ui] .isl-railMenuRow {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  min-height: 36px;\n  padding: 5px 8px;\n  border: 0;\n  border-radius: var(--isl-radius-sm);\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  text-align: left;\n  cursor: pointer;\n}\n\nbody[data-islands-ui] .isl-railMenuRow:hover,\nbody[data-islands-ui] .isl-railMenuRow.is-current {\n  background: var(--isl-hover);\n}\n\nbody[data-islands-ui] .isl-railMenuRow.is-hidden .isl-railMenuIcon,\nbody[data-islands-ui] .isl-railMenuRow.is-hidden .isl-railMenuText {\n  opacity: 0.5;\n}\n\nbody[data-islands-ui] .isl-railMenuIcon {\n  display: inline-flex;\n  flex: none;\n  color: var(--dsw-alias-label-secondary);\n}\n\nbody[data-islands-ui] .isl-railMenuText {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n  gap: 1px;\n  min-width: 0;\n}\n\nbody[data-islands-ui] .isl-railMenuLabel {\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\nbody[data-islands-ui] .isl-railMenuSub {\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  line-height: 14px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\nbody[data-islands-ui] .isl-railMenuCheck {\n  box-sizing: border-box;\n  display: grid;\n  place-items: center;\n  flex: none;\n  width: 18px;\n  height: 18px;\n  border: 1px solid var(--isl-border-soft);\n  border-radius: 6px;\n  color: transparent;\n}\n\nbody[data-islands-ui] .isl-railMenuCheck.is-on {\n  border-color: transparent;\n  background: color-mix(in srgb, var(--isl-accent) 14%, transparent);\n  color: var(--isl-accent);\n}\n\nbody[data-islands-ui] .isl-railMenuSwitch {\n  padding: 0;\n  border: 0;\n  background: none;\n  color: var(--isl-accent);\n  font: inherit;\n  cursor: pointer;\n}\nbody[data-islands-ui] .isl-railMenuSwitch:hover {\n  text-decoration: underline;\n}\nbody[data-islands-ui] .isl-railMenuHint {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  margin-top: 4px;\n  padding: 6px 8px 2px;\n  border-top: 1px solid var(--isl-border-soft);\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 10px;\n  line-height: 14px;\n}\n\nbody[data-islands-ui] .isl-railMenuEmpty {\n  padding: 8px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n}\n\n/* Settings gear pinned above the account avatar. The offset is the measured\n   foot stack plus the rail gap: contributed footer actions grow the stack and\n   the gear moves with it instead of sitting on their row. */\n\nbody[data-islands-ui] .isl-railSettings {\n  position: fixed;\n  left: calc(var(--isl-gap) + (var(--isl-rail-width) - 36px) / 2);\n  bottom: calc(var(--isl-foot-height, 36px) + var(--isl-foot-gap));\n  z-index: 26;\n  display: grid;\n  place-items: center;\n}\n\n/* Narrow desktop: the rail is the persistent navigation; the workspace is a\n   drawer opened from its home button. Both the rail and its menus must sit\n   above the drawer (71) and the drawer mask (70). */\n@media (width <= 767px) {\n  body[data-islands-ui] .isl-rail {\n    z-index: 72;\n  }\n\n  body[data-islands-ui] .isl-railSettings {\n    z-index: 72;\n  }\n\n  body[data-islands-ui] .isl-railMenu {\n    z-index: 1100;\n  }\n}\n\n/* ---- 17-update.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 17 desktop update\n   One 30px circular update entry above the settings gear. The skin owns the\n   whole surface: the shipped indicator lives in the settings row, overflows\n   beside the account avatar and exposes no phase attribute.\n\n   Busy phases draw a progress ring inside the disc edge. `downloading` is\n   determinate (`percent` from `dshDesktop.updates`); `verifying` and\n   `installing` carry no percentage, so the same ring runs an indeterminate\n   sweep — steady for verification, faster and breathing while the app\n   prepares to restart.\n   ========================================================================== */\n\n/* The native indicator (and its tiny toggle badge) would duplicate the rail\n   button. The walker marks both seats, so the rules survive a host rebuild\n   without naming a hashed class. */\nbody[data-islands-ui] [data-islands-part~='update-indicator'],\nbody[data-islands-ui] [data-islands-part~='update-badge'] {\n  display: none !important;\n}\n\nbody[data-islands-ui] {\n  /* The update entry is an accent surface like the send button and the caret:\n     it reads the business token, which the skin remaps to the user's accent.\n     Deriving the hover shade here keeps the two in step — a separate literal\n     would stay brand blue while everything else moved. */\n  --isl-update-bg: var(--dsw-alias-state-business-primary);\n  --isl-update-bg-hover: color-mix(in srgb, var(--isl-update-bg) 88%, #111214);\n  --isl-update-danger: #d93a40;\n  /* Ring on the accent disc: white bar, translucent track. */\n  --isl-update-ring-bar: #fff;\n  --isl-update-ring-track: rgba(255, 255, 255, 0.22);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] {\n  --isl-update-bg-hover: color-mix(in srgb, var(--isl-update-bg) 88%, #fff);\n  --isl-update-danger: #ff6369;\n}\n\nbody[data-islands-ui] .isl-updateButton {\n  position: fixed;\n  left: calc(var(--isl-gap) + (var(--isl-rail-width) - 30px) / 2);\n  /* Stacked above the gear, so it follows the measured foot stack too. The\n     36px below is the gear tile, not this button. */\n  bottom: calc(\n    var(--isl-foot-height, 36px) + var(--isl-foot-gap) + 36px + var(--isl-update-gap)\n  );\n  z-index: 26;\n  box-sizing: border-box;\n  display: grid;\n  place-items: center;\n  width: 30px;\n  height: 30px;\n  margin: 0;\n  padding: 0;\n  border: 1px solid transparent;\n  border-radius: 50%;\n  background: var(--isl-update-bg);\n  color: #fff;\n  cursor: default;\n  /* Flat on purpose: the disc is the whole entry, and a coloured shadow made a\n     30px button read as a floating pill that competed with the rail tiles. */\n  box-shadow: none;\n  transition:\n    background-color 0.15s var(--ds-ease-in-out),\n    transform 0.15s var(--ds-ease-in-out),\n    border-color 0.15s var(--ds-ease-in-out);\n}\n\nbody[data-islands-ui] .isl-updateButton.is-clickable {\n  cursor: pointer;\n}\n\nbody[data-islands-ui] .isl-updateButton.is-clickable:hover {\n  background: var(--isl-update-bg-hover);\n  transform: translateY(-1px);\n}\n\nbody[data-islands-ui] .isl-updateButton.is-clickable:active {\n  transform: translateY(0) scale(0.96);\n}\n\nbody[data-islands-ui] .isl-updateButton:focus-visible {\n  outline: 2px solid color-mix(in srgb, var(--isl-update-bg) 40%, transparent);\n  outline-offset: 2px;\n}\n\n/* The click guard between pressing the entry and the update panel opening.\n   It must not fade the element: `opacity` lightened the surface towards the\n   canvas, so the entry read as a pale disc. Keep the surface saturated and\n   drop the lift; the hover state is covered too because the pointer is still\n   resting on the button while the panel opens. */\nbody[data-islands-ui] .isl-updateButton.is-pending,\nbody[data-islands-ui] .isl-updateButton.is-pending.is-clickable:hover {\n  background: var(--isl-update-bg-hover);\n  transform: none;\n  cursor: default;\n}\n\n/* Busy phases keep the circle but let the matrix carry the state. */\nbody[data-islands-ui] .isl-updateButton[aria-busy='true'] {\n  cursor: default;\n}\n\n/* Error: a translucent danger surface, danger stroke, status dot and a retry\n   glyph. The dot keeps the state readable without relying on color alone. */\nbody[data-islands-ui] .isl-updateButton.is-error {\n  border-color: color-mix(in srgb, var(--isl-update-danger) 55%, transparent);\n  background: color-mix(in srgb, var(--isl-update-danger) 14%, transparent);\n  color: var(--isl-update-danger);\n}\n\nbody[data-islands-ui] .isl-updateButton.is-error.is-clickable:hover {\n  border-color: color-mix(in srgb, var(--isl-update-danger) 72%, transparent);\n  background: color-mix(in srgb, var(--isl-update-danger) 22%, transparent);\n}\n\nbody[data-islands-ui] .isl-updateButton.is-error:focus-visible {\n  outline-color: color-mix(in srgb, var(--isl-update-danger) 55%, transparent);\n}\n\n/* Busy phases keep the accent disc: the ring is the state, the disc is the\n   surface it belongs to. */\nbody[data-islands-ui] .isl-updateButton.is-downloading,\nbody[data-islands-ui] .isl-updateButton.is-verifying,\nbody[data-islands-ui] .isl-updateButton.is-installing {\n  cursor: default;\n}\n\nbody[data-islands-ui] .isl-updateErrorDot {\n  position: absolute;\n  top: 0;\n  right: 0;\n  width: 5px;\n  height: 5px;\n  border-radius: 50%;\n  background: var(--isl-update-danger);\n  box-shadow: 0 0 0 1.5px var(--isl-surface);\n}\n\n/* ---- Progress ring ------------------------------------------------------ */\n\n/* Covers the 1px transparent border as well (`inset: -1px`). The circle is\n   r=12 with a 2px stroke, so the ring sits 2px inside the disc edge: that rim\n   keeps the arc from reading as a border and leaves room for the round caps. */\nbody[data-islands-ui] .isl-updateRing {\n  position: absolute;\n  inset: -1px;\n  /* Start the arc at twelve o’clock. */\n  transform: rotate(-90deg);\n  pointer-events: none;\n}\n\nbody[data-islands-ui] .isl-updateRing circle {\n  fill: none;\n  stroke-width: 2;\n}\n\nbody[data-islands-ui] .isl-updateRingTrack {\n  stroke: var(--isl-update-ring-track);\n}\n\nbody[data-islands-ui] .isl-updateRingBar {\n  stroke: var(--isl-update-ring-bar);\n  stroke-linecap: round;\n  /* The circle carries pathLength='100', so the dash is a plain percentage. */\n  transition: stroke-dasharray 0.3s var(--ds-ease-in-out);\n}\n\n/* Verification: one steady sweep around the ring. */\nbody[data-islands-ui] .isl-updateRing.is-verify .isl-updateRingBar {\n  stroke-dasharray: 24 76;\n  animation: isl-update-ring-sweep 1.6s linear infinite;\n}\n\n/* Installation: the same sweep, faster, breathing while the app packs up. */\nbody[data-islands-ui] .isl-updateRing.is-install .isl-updateRingBar {\n  stroke-dasharray: 24 76;\n  animation:\n    isl-update-ring-sweep 0.9s linear infinite,\n    isl-update-ring-breathe 1.2s var(--ds-ease-in-out) infinite;\n}\n\n@keyframes isl-update-ring-sweep {\n  from {\n    stroke-dashoffset: 0;\n  }\n\n  to {\n    stroke-dashoffset: -100;\n  }\n}\n\n@keyframes isl-update-ring-breathe {\n  0%,\n  100% {\n    opacity: 1;\n  }\n\n  50% {\n    opacity: 0.55;\n  }\n}\n\n/* Narrow desktop: the rail floats above the workspace drawer. */\n@media (width <= 767px) {\n  body[data-islands-ui] .isl-updateButton {\n    z-index: 72;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  body[data-islands-ui] .isl-updateButton {\n    transition: none;\n  }\n\n  body[data-islands-ui] .isl-updateRingBar {\n    transition: none;\n    animation: none !important;\n  }\n\n  /* No sweep: hold a static quarter arc so the ring still reads as 'working'. */\n  body[data-islands-ui] .isl-updateRing.is-verify .isl-updateRingBar,\n  body[data-islands-ui] .isl-updateRing.is-install .isl-updateRingBar {\n    stroke-dasharray: 24 76;\n  }\n}\n\n/* ---- 20-sidebar.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 20 sidebar\n   The expanded sidebar is one full-height island: a persistent icon rail on\n   the left and the workspace browser on the same surface. The island spans the\n   exact same top and bottom edges as the conversation island. Collapsed mode\n   keeps the shipped rail untouched.\n   ========================================================================== */\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root'] {\n  background: transparent;\n}\n\n/* ---- Expanded: chrome rail + workspace island --------------------------- */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) {\n  display: grid;\n  grid-template-columns: var(--isl-rail-width) minmax(0, 1fr);\n  grid-template-rows: var(--isl-gap) auto minmax(0, 1fr) auto auto;\n  column-gap: var(--isl-gap);\n  padding: 0;\n  background: transparent;\n  border: 0;\n  border-radius: 0;\n  box-shadow: none;\n  overflow: hidden;\n  position: relative;\n  isolation: isolate;\n}\n\n/* The workspace browser is the sidebar's only island. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after {\n  content: '';\n  position: absolute;\n  z-index: -1;\n  inset: 0 0 0 calc(var(--isl-rail-width) + var(--isl-gap));\n  background: var(--isl-surface);\n  border: 1px solid var(--isl-border-soft);\n  border-radius: var(--isl-radius-lg);\n  box-shadow: var(--isl-shadow-island);\n  pointer-events: none;\n}\n\n/* The top band is a small breathing gap inside the sidebar column. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='sidebar-top-strip'] {\n  grid-area: 1 / 1 / 2 / -1;\n  height: 100%;\n  margin: 0;\n  padding: 0 4px 0 0;\n  justify-content: flex-end;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='logo-row'] {\n  grid-area: 2 / 1;\n  height: 36px;\n  margin: 0 0 6px;\n  padding: 0;\n  justify-content: center;\n  overflow: visible;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='brand-button'] {\n  justify-content: center;\n  overflow: visible;\n}\n\n/* The brand wordmark and build stamp belong to window chrome, not the rail. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='brand-name'],\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='local-build-brand'] {\n  display: none;\n}\n\nbody[data-islands-ui] [data-islands-part~='brand-mark'] {\n  width: 28px;\n  height: 28px;\n}\n\n/* Two host shapes share this rule set: before 0.2.2-rc.3 the button itself is\n   the sidebar grid item; from rc.3 a `newSessionRow` wrapper carries the\n   session-action slot and is the grid item. The button keeps its grid-area so\n   the older shape still lays out; inside the row the property is inert and the\n   row owns the outer margin. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='new-session'] {\n  grid-area: 2 / 2;\n  height: 36px;\n  margin: 0 6px 6px;\n  padding: 0 8px;\n  justify-content: flex-start;\n  border: 0;\n  border-radius: var(--isl-radius-md);\n  background: transparent;\n  box-shadow: none;\n  color: var(--dsw-alias-label-primary);\n  font-weight: 400;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='new-session-row'] {\n  grid-area: 2 / 2;\n  height: 36px;\n  margin: 0 6px 6px;\n  padding: 0;\n  align-items: center;\n}\n\n/* rc.3: the row owns the outer spacing; the button fills it. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='new-session-row'] [data-islands-part~='new-session'] {\n  margin: 0;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='new-session-content'] {\n  justify-content: flex-start;\n  width: 100%;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='new-session']:hover {\n  background: var(--isl-hover);\n}\n\n/* The global panel list becomes the rail's primary navigation. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='panel-list'] {\n  grid-area: 3 / 1;\n  align-self: start;\n  align-items: center;\n  gap: 4px;\n  margin: 2px 0 0;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='panel-row'] {\n  width: 36px;\n  height: 36px;\n  justify-content: center;\n  padding: 0;\n  border: 0;\n  border-radius: var(--isl-radius-md);\n  background-clip: border-box;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='panel-row'][data-islands-part~='panel-active'] {\n  background: var(--dsw-specific-sidebar-nav-item-active-accent);\n  color: var(--dsw-alias-state-business-primary);\n}\n\n/* The label leaves the visual rail but stays in the accessibility tree. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='panel-title'] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n  overflow: hidden;\n}\n\n/* ---- Workspace browser: same surface, full height ----------------------- */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='region-area'] {\n  grid-area: 3 / 2 / 5 / 3;\n  margin: 0;\n  padding: 0 4px 0;\n  background: transparent;\n  border: 0;\n  border-radius: 0;\n  box-shadow: none;\n  overflow: hidden;\n}\n\nbody[data-islands-ui] [data-islands-part~='region-area'] {\n  --dsh-session-list-edge-inset: 4px;\n}\n\nbody[data-islands-ui] [data-islands-part~='section-header'] {\n  padding-inline: 8px;\n  margin-right: 0;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 12px;\n  letter-spacing: 0.01em;\n}\n\nbody[data-islands-ui] [data-islands-part~='section-label'] {\n  font-weight: 500;\n}\n\nbody[data-islands-ui] [data-islands-part~='list'] {\n  padding-bottom: 8px;\n}\n\nbody[data-islands-ui] [data-islands-part~='list-fade'] {\n  background: linear-gradient(to bottom, transparent, var(--isl-surface));\n}\n\nbody[data-islands-ui] [data-row-key^='session:'],\nbody[data-islands-ui] [data-row-key^='workspace:'] {\n  border-radius: var(--isl-radius-sm);\n  padding-inline: 8px;\n}\n\n/* ---- Rail foot: settings gear ------------------------------------------\n   `foot-area` is the host's wrapper for `footer-actions` + `settings-area`.\n   In the expanded layout the two children take different seats, so the\n   wrapper becomes layout-neutral: settings keeps the rail's bottom-left\n   corner and footer actions take the workspace column's bottom row. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='foot-area'] {\n  display: contents;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='settings-area'] {\n  /* Spans the settings row and the footer row, bottom-aligned, so the account\n     stays at the rail's bottom edge whatever height the footer takes. */\n  grid-area: 4 / 1 / 6 / 2;\n  align-self: end;\n  display: flex;\n  flex-direction: column;\n  width: auto;\n  align-items: center;\n  justify-content: center;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='settings-trigger-row'] {\n  flex-direction: column;\n  width: auto;\n  height: auto;\n  margin: 4px 0 2px;\n  gap: 2px;\n  justify-content: center;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-slot='sidebar'] button[aria-haspopup='dialog'] {\n  flex: none;\n  width: 36px;\n  height: 36px;\n  margin: 0;\n  padding: 0;\n  justify-content: center;\n  border-inline: 0;\n  border-radius: var(--isl-radius-md);\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='settings-trigger-label'] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n  overflow: hidden;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-slot='sidebar'] button[aria-haspopup='dialog']:hover,\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-slot='sidebar'] button[aria-haspopup='dialog'][aria-expanded='true'] {\n  background: var(--isl-hover);\n}\n\n/* ---- Workspace footer: plugin footer actions ----------------------------\n   `sidebar.footer.action` is a WIDE seat at the bottom of the workspace\n   island, not a 48px rail tile. The host already reports `wide` because the\n   sidebar is expanded; giving the seat the workspace column's width makes that\n   contract true again, so wide-aware plugins (cost meters, gateways) render\n   their normal layout instead of overflowing a narrow rail.\n\n   The skin owns the CONTAINER, not the guest: it stacks the footer under the\n   workspace, caps/collapses it, lets it scroll, and remembers the height.\n   Guest geometry is not rewritten here; the 36px-tile normalization now lives\n   on the collapsed rail below. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='footer-actions'] {\n  grid-area: 5 / 2;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  /* The seat is a vertical stack. `wrap` would turn a vertical overflow into\n     extra columns to the right, pushing the other guests out of the island. */\n  flex-wrap: nowrap;\n  align-items: stretch;\n  gap: 6px;\n  width: 100%;\n  min-width: 0;\n  margin: 0;\n  /* The top gap is the click bar's seat. No border: the gap is the separator. */\n  padding: 20px 8px 8px;\n  /* The controller publishes the floor: min(200px, natural content height).\n     A short guest therefore keeps the seat at its own height instead of\n     carrying blank space, while a restored height can never clip content. */\n  min-height: var(--isl-footer-min, 0px);\n  height: var(--isl-footer-height, auto);\n  max-height: var(--isl-footer-max, 800px);\n  /* Vertical overflow stays inside the seat; a guest that is wider than the\n     island must wrap or scroll inside itself, never widen the footer. The\n     scrollbar is hidden like the rail's: a 5px bar inside a 227px seat is\n     visual noise, and the wheel/trackpad still scrolls. */\n  overflow-x: hidden;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-width: none;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='footer-actions']::-webkit-scrollbar {\n  width: 0;\n  height: 0;\n}\n\n/* Direct guests are flex items of that column. Cap their width so a guest with\n   its own intrinsic width cannot push its siblings out of the island, and keep\n   their height: a guest taller than the seat should scroll, not be squashed. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] > *,\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='footer-actions'] > * {\n  min-width: 0;\n  max-width: 100%;\n  flex-shrink: 0;\n}\n\n/* The click bar is the skin's affordance for collapse/expand and the opaque\n   mask over the footer's top gap. It is portalled to <body> so React never\n   reconciles it away and the footer's own scroll clip cannot cut it. */\n.isl-footerHandle {\n  display: none;\n}\n\nbody[data-islands-ui] .isl-footerHandle {\n  position: fixed;\n  z-index: 30;\n  box-sizing: border-box;\n  display: grid;\n  place-items: center;\n  width: auto;\n  min-width: 0;\n  height: 20px;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  border-radius: 0;\n  background: var(--isl-surface, #fff);\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n  touch-action: none;\n  user-select: none;\n  -webkit-user-select: none;\n  transition: color 0.12s var(--ds-ease-in-out);\n}\n\n/* Rounded full-row highlight drawn above the opaque mask. */\n.isl-footerHandle::before {\n  content: '';\n  position: absolute;\n  inset: 1px 0;\n  border-radius: var(--isl-radius-sm);\n  background: var(--isl-hover);\n  opacity: 0;\n  transition: opacity 0.25s var(--ds-ease-in-out);\n}\n\n.isl-footerHandle:hover::before,\n.isl-footerHandle.is-dragging::before {\n  opacity: 1;\n}\n\n/* The resize strip sits 5px ABOVE the bar, outside the button's hit area, so\n   the click target and the height-drag target never overlap. */\n.isl-footerResize {\n  display: none;\n}\n\nbody[data-islands-ui] .isl-footerResize {\n  position: fixed;\n  z-index: 30;\n  display: block;\n  height: 5px;\n  margin: 0;\n  padding: 0;\n  border: 0;\n  background: transparent;\n  cursor: row-resize;\n  touch-action: none;\n}\n\n/* Accent bar while the resize strip is hovered or dragged: the trigger area\n   itself lights up, not just the row below it. */\n.isl-footerResize::before {\n  content: '';\n  position: absolute;\n  left: 0;\n  right: 0;\n  top: 50%;\n  height: 3px;\n  transform: translateY(-50%);\n  border-radius: 999px;\n  background: var(--dsw-alias-state-business-primary);\n  opacity: 0;\n  transition: opacity 0.12s var(--ds-ease-in-out);\n}\n\n.isl-footerResize:hover::before,\n.isl-footerResize.is-dragging::before {\n  opacity: 1;\n}\n\n.isl-footerHandle svg {\n  position: relative;\n  z-index: 1;\n  transition: transform 0.15s var(--ds-ease-in-out);\n}\n\n/* The skin rules above set `display` on both affordances, and an author rule\n   always beats the UA's `[hidden] { display: none }` — a bare `[hidden]` rule\n   here loses on specificity, so the controller's `hidden` property would leave\n   a floating bar (and its resize strip) over an empty footer. Repeat the\n   `<body>` prefix so the hidden state still wins. */\nbody[data-islands-ui] .isl-footerHandle[hidden],\nbody[data-islands-ui] .isl-footerResize[hidden] {\n  display: none;\n}\n\n.isl-footerHandle[aria-expanded='true'] svg {\n  transform: rotate(180deg);\n}\n\n.isl-footerHandle:hover,\n.isl-footerHandle:focus-visible {\n  color: var(--dsw-alias-label-secondary);\n}\n\n.isl-footerHandle:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .isl-footerHandle,\n  .isl-footerHandle::before,\n  .isl-footerHandle svg {\n    transition: none;\n  }\n}\n\n/* Narrow desktop: the workspace is a drawer (mask 70, panel 71, rail 72).\n   The body-level bar and resize strip must paint above it; the controller\n   repositions them on drawer transitions. */\n@media (width <= 767px) {\n  .isl-footerHandle,\n  .isl-footerResize {\n    z-index: 72;\n  }\n}\n\n/* Collapsed: the footer keeps only the handle strip; the workspace gets the\n   space back. The slot content (not the handle, which lives on <body>) is what\n   disappears. */\nbody[data-islands-ui][data-islands-footer-collapsed] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='footer-actions'] {\n  height: 20px;\n  min-height: 20px;\n  max-height: 20px;\n  /* Keep the same horizontal inset as the expanded footer so the bar does\n     not jump wider when the panel collapses. */\n  padding: 0 8px;\n  overflow: hidden;\n}\n\n/* The collapsed bar is the island's bottom cap: follow the card's bottom\n   rounding instead of covering it with square corners. */\nbody[data-islands-ui][data-islands-footer-collapsed] .isl-footerHandle {\n  border-bottom-left-radius: calc(var(--isl-radius-lg) - 1px);\n  border-bottom-right-radius: calc(var(--isl-radius-lg) - 1px);\n}\n\nbody[data-islands-ui][data-islands-footer-collapsed] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] {\n  /* The host writes `style='display: contents'` on the outlet wrapper, so the\n     collapsed hide must beat the inline declaration. */\n  display: none !important;\n}\n\n/* No guest content: hide the seat entirely so the workspace keeps full\n   height; the controller owns the `data-islands-footer-empty` marker. */\nbody[data-islands-ui][data-islands-footer-empty] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='footer-actions'] {\n  display: none;\n}\n\n/* ---- Collapsed rail: guest footer controls ------------------------------\n   In the 48px rail the host reports a narrow foot of additive actions, so the\n   1.2.2 normalization stays here only: every top-level guest control becomes a\n   36px tile and an icon-bearing control's text label moves to the accessible\n   tree. The expanded footer above is a wide seat and must NOT inherit these\n   pixel rules. The host wraps every slot outlet in a `display: contents`\n   `[data-slot]` anchor, so each rule names the anchor path and the direct\n   child fallback. */\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] > :is(button, a, [role='button']),\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > :is(button, a, [role='button']) {\n  box-sizing: border-box !important;\n  flex: none !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 0 !important;\n  width: 36px !important;\n  min-width: 0 !important;\n  max-width: 36px !important;\n  height: 36px !important;\n  min-height: 0 !important;\n  max-height: 36px !important;\n  margin: 3px 0 !important;\n  padding: 0 !important;\n  overflow: clip !important;\n  white-space: nowrap !important;\n  border-radius: var(--isl-radius-md);\n  cursor: pointer;\n  transition: background-color 0.12s var(--ds-ease-in-out);\n}\n\n/* Icon-bearing controls: hide only the bare text span (an icon wrapper may\n   itself be a span and must stay visible). This is a visual hide rather than\n   `display: none`, so a plugin without an aria-label keeps its accessible\n   name. Controls with no icon keep their label and are clipped instead. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] > :is(button, a, [role='button']):has(svg, img) > span:not(:has(*)),\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > :is(button, a, [role='button']):has(svg, img) > span:not(:has(*)) {\n  position: absolute !important;\n  width: 1px !important;\n  height: 1px !important;\n  clip: rect(0 0 0 0) !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n}\n\n/* Guest tiles borrow the rail's interaction states. The background needs\n   `!important` because plugins commonly write `background: transparent`\n   inline, which would otherwise leave the tile with no feedback. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] > :is(button, a, [role='button']):hover,\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > :is(button, a, [role='button']):hover {\n  background: var(--isl-hover) !important;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] > :is(button, a, [role='button']):focus-visible,\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > :is(button, a, [role='button']):focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)) !important;\n  outline-offset: 1px;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] > :is(button, a, [role='button'])[aria-pressed='true'],\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] > :is(button, a, [role='button'])[aria-expanded='true'],\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > :is(button, a, [role='button'])[aria-pressed='true'],\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > :is(button, a, [role='button'])[aria-expanded='true'] {\n  background: var(--isl-active) !important;\n}\n\n/* A control that expands a panel in place must not clip that panel. The\n   label is clipped by its own rule, so only the panel benefits. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] > :is(button, a, [role='button'])[aria-expanded='true'],\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > :is(button, a, [role='button'])[aria-expanded='true'] {\n  overflow: visible !important;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  body[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > [data-slot='sidebar.footer.action'] > :is(button, a, [role='button']),\n  body[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='footer-actions'] > :is(button, a, [role='button']) {\n    transition: none;\n  }\n}\n\n/* ---- Collapsed rail ------------------------------------------------------ */\n/* Collapsing hides the workspace browser only; the rail keeps its own island. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] {\n  /* The rail is chrome, not an island: it sits directly on the ocean. */\n  background: transparent;\n  border: 0;\n  border-radius: 0;\n  box-shadow: none;\n  padding: 8px 6px 6px;\n  overflow: hidden;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root'][data-islands-part~='sidebar-collapsed'] [data-islands-part~='sidebar-top-strip'] {\n  height: 36px;\n  margin: 0;\n  padding: 0;\n  justify-content: center;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-collapsed'] [data-islands-part~='new-session'] {\n  border-radius: var(--isl-radius-md);\n}\n\n/* The window top bar / rail own the collapse controls; the in-island toggle\n   would duplicate them at every width. Windows is the exception: DSH pins its\n   native toggle in the caption row, so there the skin must not hide or restyle\n   it — the top bar drops its own copy and leaves the native control alone. */\nhtml:not([data-windows-titlebar]) body[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='sidebar-toggle'] {\n  display: none;\n}\n\n@media (min-width: 768px) {\n  /* On macOS the shipped frame gives a collapsed sidebar zero width, hiding\n     the rail too. Restore one rail-wide track (right panel still closed). */\n  [data-platform='darwin'] body[data-islands-ui] [data-islands-part~='layout-frame'][data-sidebar-collapsed][data-rightbar-collapsed] {\n    grid-template-columns: var(--isl-rail-collapsed-width) minmax(0, 1fr) 0 !important;\n  }\n\n  /* The rail itself is the expand control; do not reserve header space for the\n     floating seat and do not show a second expand button over the island. */\n  [data-platform='darwin'] body[data-islands-ui] [data-islands-part~='layout-frame'][data-sidebar-collapsed] {\n    --dsh-frame-leading-clearance: 0px;\n  }\n}\n\n/* The window chrome and the rail own the sidebar controls; the floating seat\n   is redundant (and at narrow widths would sit under the traffic lights). */\nbody[data-islands-ui] [data-shell-leading] {\n  display: none;\n}\n\n/* ---- Search / section chrome inside the island --------------------------- */\nbody[data-islands-ui] [data-islands-part~='search-expanded'] {\n  border-color: var(--isl-border-soft);\n  background: var(--isl-surface-muted);\n  border-radius: var(--isl-radius-sm);\n}\n\nbody[data-islands-ui] [data-islands-part~='search-expanded'] [data-islands-part~='search-button']:hover {\n  background: transparent;\n}\n\n/* ---- Narrow drawer ------------------------------------------------------- */\n/* Below the top bar's breakpoint the workspace becomes an overlay drawer. It\n   starts at the frame's content top (below the top bar and its 5px gap) and\n   leaves the window's 5px canvas margin on the left; the workspace card inside\n   keeps the right/bottom 5px so the drawer still reads as an island. */\nbody[data-islands-ui] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-column'] {\n  top: calc(var(--isl-chrome-top) + var(--isl-topbar-height) + var(--isl-gap));\n  bottom: 0;\n  left: var(--isl-gap);\n  background: var(--isl-canvas);\n  border-right: 0;\n  box-shadow: var(--isl-shadow-float);\n}\n\nbody[data-islands-ui] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  inset: 0 var(--isl-gap) var(--isl-gap) calc(var(--isl-rail-width) + var(--isl-gap));\n}\n\n/* The sidebar's grid track is zero in drawer mode, but its column gap remains;\n   shift the conversation island right by the persistent rail so the closed\n   drawer leaves the rail visible and the island keeps its 5px gap. */\nbody[data-islands-ui] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='center-column'] {\n  margin-left: var(--isl-rail-width);\n}\n\n/* The drawer card keeps a canvas gap at the bottom; the footer row must end at\n   the card's bottom, not below it. */\nbody[data-islands-ui] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='footer-actions'] {\n  margin-bottom: var(--isl-gap);\n}\n\n/* ---- Account launcher (settings.launcher) --------------------------------\n   In this build the sidebar foot is the account menu rather than the bare\n   settings gear, so the same rail geometry applies to its trigger. The\n   trigger itself is the host's `data-signed-out` button; its label is marked\n   by the walker. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='account-root'] {\n  flex: none;\n  width: 36px;\n  margin-inline: 0;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='account-anchor'] {\n  width: 36px;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='foot-area'] [data-signed-out],\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='foot-area'] [data-signed-out][data-signed-out='false']:not([data-collapsed='true']),\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='foot-area'] [data-signed-out][data-signed-out='true']:not([data-collapsed='true']) {\n  width: 36px;\n  height: 36px;\n  padding: 0;\n  justify-content: center;\n  border-inline: 0;\n  border-radius: var(--isl-radius-md);\n  background-clip: border-box;\n}\n\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='foot-area'] [data-islands-part~='account-label'] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  clip: rect(0 0 0 0);\n  white-space: nowrap;\n  overflow: hidden;\n}\n\n/* ---- Guests in the rail seat --------------------------------------------\n   Plugins add their entries to the host's settings row. The skin's seat is\n   the 48px rail column, cannot hold the account plus a wide action side by\n   side, and the host still reports `wide=true`, so entries arrive in their\n   wide shape. The skin folds every direct guest into one rail tile: natural\n   36px width, wrapping (a multi-icon group becomes a vertical pill), `order:\n   -1` above the account. Guest text moves into the accessibility tree, the\n   same way the rail treats its own tiles. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='settings-area'] > [data-slot='sidebar.settings'] > * > :not([data-slot]):not([data-islands-part]):not([role='status']):not([aria-live]) {\n  order: -1;\n  flex: none;\n  box-sizing: border-box;\n  min-width: 0;\n  max-width: 36px;\n  flex-wrap: wrap;\n  justify-content: center;\n}\n\n/* An icon-bearing guest keeps its icon and moves a leaf text label into the\n   accessibility tree. Text left in flow would wrap inside the 36px column and\n   grow the foot, pushing the gear and the rail reserve up. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='settings-area'] > [data-slot='sidebar.settings'] > * > :not([data-slot]) :is(a, button) > span:not(:has(*)) {\n  position: absolute !important;\n  width: 1px !important;\n  height: 1px !important;\n  clip: rect(0 0 0 0) !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n}\n\n/* A launcher that replaces the account menu (dsh-quick-restart, DS-Bot) uses\n   flat class names the walker cannot mark, and the host still reports `wide`,\n   so it renders its name. The rail keeps the avatar: every leaf child after\n   the first moves into the accessibility tree. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='settings-area'] button[aria-haspopup] > :not(:first-child):not(:has(*)) {\n  position: absolute !important;\n  width: 1px !important;\n  height: 1px !important;\n  clip: rect(0 0 0 0) !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n}\n\n/* ---- Independent workspace collapse ------------------------------------- */\n/* Hide the workspace island only; the rail keeps its expanded-layout DOM and\n   position, so nothing in the left column is re-rendered by the toggle. */\nbody[data-islands-ui][data-islands-workspace-collapsed] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='new-session-row'],\nbody[data-islands-ui][data-islands-workspace-collapsed] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='new-session'],\nbody[data-islands-ui][data-islands-workspace-collapsed] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='region-area'],\nbody[data-islands-ui][data-islands-workspace-collapsed] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='footer-actions'],\nbody[data-islands-ui][data-islands-workspace-collapsed] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after {\n  display: none !important;\n}\n\n/* The hidden workspace column no longer needs a layout track; keeping it at 0\n   stops the clipped workspace from laying out behind the 48px rail. */\nbody[data-islands-ui][data-islands-workspace-collapsed] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) {\n  grid-template-columns: var(--isl-rail-width) 0;\n}\n\n/* ---- Custom rail replaces the shipped brand + panel icon column ---------- */\n/* Windows is the one platform that keeps the logo row in the tree: DSH's\n   fixed caption-row toggle is a child, and `display: none` on the ancestor\n   would remove the native button. The row loses its own box below instead. */\nhtml:not([data-windows-titlebar]) body[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='logo-row'],\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='panel-list'] {\n  display: none !important;\n}\n\nhtml[data-windows-titlebar] body[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='logo-row'] {\n  display: contents;\n}\n\nhtml[data-windows-titlebar] body[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) [data-islands-part~='logo-row'] [data-islands-part~='brand-button'] {\n  display: none;\n}\n\n/* ---- Aggregate pinned sessions ------------------------------------------ */\n.isl-pinnedHost {\n  display: none;\n  flex: none;\n}\n\nbody[data-islands-ui] .isl-pinnedHost {\n  display: block;\n}\n\n.isl-pinned {\n  display: none;\n  padding: 2px 4px 0;\n}\n\nbody[data-islands-ui] .isl-pinned {\n  display: block;\n}\n\n/* Pinned rows stay in place in their workspace groups and are also collected\n   in the aggregate block above. The original row keeps a subtle tint. */\nbody[data-islands-ui] [data-islands-part~='pin-indicator'] {\n  color: var(--dsw-alias-state-business-primary);\n}\n\nbody[data-islands-ui] [data-row-key^='session:']:has([data-islands-part~='pin-indicator']) {\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 6%, transparent);\n}\n\nbody[data-islands-ui] [data-row-key^='session:']:has([data-islands-part~='pin-indicator']):hover {\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 10%, transparent);\n}\n\n.isl-pinnedHead {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n  height: 32px;\n  padding: 0 6px;\n  border: 0;\n  border-radius: var(--isl-radius-sm);\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 400;\n  line-height: 20px;\n  text-align: left;\n  cursor: pointer;\n}\n\n/* Collapsible header mirrors the quiet workspace section header: colour only. */\n.isl-pinnedHead:hover {\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n}\n\n.isl-pinnedChevron {\n  display: inline-flex;\n  flex: none;\n  color: var(--dsw-alias-label-tertiary);\n  transform: rotate(-90deg);\n  transition: transform 0.12s var(--ds-ease-in-out);\n}\n\n.isl-pinned[data-open] .isl-pinnedChevron {\n  transform: rotate(0deg);\n}\n\n.isl-pinnedTitle {\n  min-width: 0;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.isl-pinnedCount {\n  margin-left: auto;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  font-weight: 400;\n}\n\n.isl-pinnedList {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  padding: 1px 0 3px;\n}\n\n.isl-pinnedRow {\n  box-sizing: border-box;\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n  height: 32px;\n  padding: 0 8px 0 34px;\n  border: 0;\n  border-radius: var(--isl-radius-sm);\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n  font: inherit;\n  font-size: 14px;\n  line-height: 20px;\n  text-align: left;\n  cursor: pointer;\n}\n\n.isl-pinnedRow:hover {\n  background: var(--dsw-alias-interactive-bg-hover);\n}\n\n.isl-pinnedName {\n  flex: 1;\n  min-width: 0;\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n/* Hover marquee: clip the ellipsis, fade both edges as the title crawls. */\n.isl-pinnedRow:hover .isl-pinnedName {\n  text-overflow: clip;\n}\n\n.isl-pinnedRow .isl-pinnedName[data-scrolled] {\n  mask-image: linear-gradient(90deg, #0000, #000 12px);\n}\n\n.isl-pinnedRow .isl-pinnedName[data-clipped] {\n  mask-image: linear-gradient(270deg, #0000, #000 12px);\n}\n\n.isl-pinnedRow .isl-pinnedName[data-scrolled][data-clipped] {\n  mask-image: linear-gradient(90deg, #0000, #000 12px calc(100% - 12px), #0000);\n}\n\n.isl-pinnedRow:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n\n.isl-pinnedPinBtn,\n.isl-pinnedLocate {\n  display: none;\n  place-items: center;\n  flex: none;\n  width: 24px;\n  height: 24px;\n  margin-left: 4px;\n  padding: 0;\n  border: 0;\n  border-radius: var(--isl-radius-xs, 6px);\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary);\n  cursor: pointer;\n  transition:\n    background-color 0.12s var(--ds-ease-in-out),\n    color 0.12s var(--ds-ease-in-out);\n}\n\n.isl-pinnedRow:hover .isl-pinnedPinBtn,\n.isl-pinnedRow:focus-within .isl-pinnedPinBtn,\n.isl-pinnedPinBtn:focus-visible,\n.isl-pinnedRow:hover .isl-pinnedLocate,\n.isl-pinnedRow:focus-within .isl-pinnedLocate,\n.isl-pinnedLocate:focus-visible {\n  display: grid;\n}\n\n.isl-pinnedPinBtn:hover,\n.isl-pinnedLocate:hover {\n  background: transparent;\n  color: var(--dsw-alias-label-primary);\n}\n\n.isl-pinnedPinBtn:focus-visible,\n.isl-pinnedLocate:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n\n/* Brief highlight on the session the locate action focuses. */\nbody[data-islands-ui] [data-row-key^='session:'].isl-located {\n  background: color-mix(in srgb, var(--dsw-alias-state-business-primary) 14%, transparent) !important;\n}\n\n/* ==========================================================================\n   Sidebar scroll containers\n   Releases from 0.2.2-rc.2 wrap the panel list and workspace browser in\n   `scrollRegion > scrollArea`. The parts are only written when those wrappers\n   exist, so the same sheet covers the older flat shell without a variant.\n   ========================================================================== */\n\n/* The browser column replaces the old direct regionArea grid item. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) > [data-islands-part~='sidebar-scroll-region'] {\n  grid-area: 3 / 2 / 5 / 3;\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  min-height: 0;\n  margin: 0;\n}\n\n/* The shipped grid only made sense inside the full-height shell; the island\n   grid wants a plain column so the workspace browser can fill the island. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) > [data-islands-part~='sidebar-scroll-region'] > [data-islands-part~='sidebar-scroll-area'] {\n  display: flex;\n  flex: 1;\n  flex-direction: column;\n  min-height: 0;\n  margin: 0;\n  overflow: hidden;\n}\n\nbody[data-islands-ui]\n  [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])\n  > [data-islands-part~='sidebar-scroll-region']\n  > [data-islands-part~='sidebar-scroll-area']\n  > [data-islands-part~='region-area'] {\n  flex: 1;\n  min-height: 0;\n}\n\n/* The shipped bottom fade reads as a panel edge; the island supplies its own. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) > [data-islands-part~='sidebar-scroll-region'] > [data-islands-part~='sidebar-scroll-fade'] {\n  display: none;\n}\n\n/* The selected-panel state moved from the row onto the wrapping entry; mirror\n   the base active rule for the shipped rail. */\nbody[data-islands-ui] [data-islands-part~='sidebar-root'] [data-islands-part~='panel-entry-active'] [data-islands-part~='panel-row'] {\n  background: var(--dsw-specific-sidebar-nav-item-active-accent);\n  color: var(--dsw-alias-state-business-primary);\n}\n\n/* ---- 30-conversation.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 30 conversation & composer\n   ========================================================================== */\n\nbody[data-islands-ui] [data-phase] {\n  background: transparent;\n}\n\nbody[data-islands-ui] [data-islands-part~='conversation-header'] {\n  border-bottom-color: var(--isl-border-soft);\n}\n\nbody[data-islands-ui] [data-islands-part~='conversation-header-blank'] {\n  border-bottom-color: transparent;\n}\n\nbody[data-islands-ui] [data-conversation-scroll] {\n  margin-right: 0;\n}\n\n/* Composer: the one element that should visibly float above the island. */\nbody[data-islands-ui] [data-composer-card] {\n  background: var(--isl-surface);\n  border: 1px solid var(--isl-border-soft);\n  box-shadow: none;\n}\n\nbody[data-islands-ui] [data-islands-part~='composer-card-workspace-trigger']:after {\n  border-radius: var(--dsw-radius-panel);\n  color: var(--isl-border-strong);\n}\n\nbody[data-islands-ui] [data-islands-part~='composer-notice'] {\n  border-radius: var(--isl-radius-md);\n  background: var(--isl-surface-muted);\n}\n\n/* Sticky composer seat fades into the island surface, not into a raw token. */\nbody[data-islands-ui] [data-phase='active'] [data-composer-seat],\nbody[data-islands-ui] [data-islands-part~='embedded-body'][data-content-phase='active'] [data-composer-seat] {\n  background: linear-gradient(\n    180deg,\n    color-mix(in srgb, var(--isl-surface) 0%, transparent) 0px,\n    var(--isl-surface) 36px\n  );\n}\n\n/* Hero: a calmer, slightly tighter headline on the open island. */\nbody[data-islands-ui] [data-islands-part~='hero-headline'] {\n  letter-spacing: -0.01em;\n}\n\nbody[data-islands-ui] [data-islands-part~='hero-workspace'] {\n  border-radius: 999px;\n  background: var(--isl-surface-muted);\n}\n\nbody[data-islands-ui] [data-islands-part~='hero-workspace']:hover {\n  background: var(--isl-hover);\n}\n\n/* Tool / turn cards keep their own hierarchy but gain island hairlines. */\nbody[data-islands-ui] [data-turn-trigger] {\n  border-color: var(--isl-border-soft);\n  background: var(--isl-surface-muted);\n}\n\nbody[data-islands-ui] [data-turn-trigger]:hover {\n  background: var(--isl-surface-sunken);\n}\n\n/* Header chips and breadcrumbs. */\nbody[data-islands-ui] [data-islands-part~='header-crumb'] {\n  border-radius: var(--isl-radius-sm);\n}\n\n/* View tabs sit on the island as a quiet segmented row. */\nbody[data-islands-ui] [data-conversation-tabs] {\n  gap: 22px;\n}\n\nbody[data-islands-ui] [data-conversation-tabs] [role='tab'][aria-selected='true']:after {\n  border-radius: 999px;\n  height: 2px;\n}\n\n/* ==========================================================================\n   Header utilities live in the window bar\n   The three trailing controls (session tools, side panel, right panel) leave\n   the conversation island and dock at the bar's right edge, vertically aligned\n   with the workspace toggle on the left.\n   ========================================================================== */\n@media (min-width: 768px) {\n  /* Windows leaves these controls in the conversation header: the native\n     caption row already exists, so the skin keeps no extra strip to dock\n     them into. */\n  html:not([data-windows-titlebar]) body[data-islands-ui] [data-islands-part~='header-utilities'] {\n    position: fixed;\n    top: calc(var(--isl-chrome-top) + 10px);\n    right: 41px; /* frame gap 5 + corner 28 + gap 8 */\n    z-index: 31;\n    height: 28px;\n    margin: 0;\n    align-items: center;\n  }\n\n  html:not([data-windows-titlebar]) body[data-islands-ui] [data-islands-part~='header-corner'] {\n    position: fixed;\n    top: calc(var(--isl-chrome-top) + 10px);\n    right: var(--isl-gap);\n    z-index: 31;\n    height: 28px;\n    margin: 0;\n    align-items: center;\n  }\n}\n\n/* ==========================================================================\n   Always-visible right sidebar toggle\n   The native header button unmounts while the panel is open and the panel\n   carries its own collapse control. On every platform except Windows the top\n   bar owns one persistent toggle instead, and closes through the native\n   collapse action. Windows keeps DSH's own controls: the header corner opens\n   the panel and the panel header closes it.\n   ========================================================================== */\n/* Body-portaled (see RightPanelToggle): keep it out of the DOM flow while the\n   skin is off, so the base rule cannot leak a raw button into the page. */\n.isl-rightToggle {\n  display: none;\n}\n\n/* z-index 900: above the workbench panel host (dsh-better-sidebar: host 25,\n   dock 40, float 60, floating window 90) and the app's transient tooltip/\n   hovercard layer (100), below menus and dialogs (1000+). The button is\n   portaled to <body>, so this value competes with the body-level layers\n   directly instead of being trapped in the frame's z-index-20 overlay layer. */\nbody[data-islands-ui] .isl-rightToggle {\n  position: fixed;\n  top: calc(var(--isl-chrome-top) + 10px);\n  right: var(--isl-gap);\n  z-index: 900;\n  box-sizing: border-box;\n  display: grid;\n  place-items: center;\n  width: 28px;\n  height: 28px;\n  padding: 0;\n  border: 0;\n  border-radius: var(--isl-radius-sm);\n  background: transparent;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n  pointer-events: auto;\n  -webkit-app-region: no-drag;\n}\n\nbody[data-islands-ui] .isl-rightToggle:hover,\nbody[data-islands-ui] .isl-rightToggle[aria-pressed='true'] {\n  background: var(--isl-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\nbody[data-islands-ui] .isl-rightToggle:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: -2px;\n}\n\n/* Windows has no island top bar, so the portalled copy steps aside and DSH's\n   own expand/collapse buttons below are left alone. */\nhtml[data-windows-titlebar] body[data-islands-ui] .isl-rightToggle {\n  display: none;\n}\n\n/* Outside Windows the top bar owns open and close; the island's own\n   expand/collapse controls would duplicate it. */\nhtml:not([data-windows-titlebar]) body[data-islands-ui] [data-sidebar-right-expand] {\n  /* Keep the native expand button's box in the layout even though the top\n     bar's toggle paints over it. Other header plugins anchor to this\n     button's rect (dsh-better-sidebar's blank-session dock fallback does),\n     and `display: none` collapses that rect to 0x0, sending them to the\n     top-left corner where they collide with the workspace toggle. */\n  visibility: hidden !important;\n  pointer-events: none !important;\n}\n\nhtml:not([data-windows-titlebar]) body[data-islands-ui] [data-sidebar-right-toggle] {\n  display: none !important;\n}\n\n/* ---- 31-caret.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 31 composer caret\n   The send circle and the smooth caret of the conversation composer. Both are\n   driven by the accent token, so a custom Islands accent reaches them without\n   naming a host class: the send button is read through its skin part, and the\n   caret through the composer's own `data-composer-*` hooks.\n   ========================================================================== */\n\n/* The send circle is the composer's primary action. The stock sheet paints it\n   with the info-fill token, which a custom accent does not remap; use the\n   accent token so the setting reaches it. The stock hover still applies while\n   following the theme; a custom accent derives its own shade in the direction\n   the stock token uses for that theme. */\nbody[data-islands-ui] [data-islands-part~='composer-primary'] {\n  background-color: var(--dsw-alias-state-business-primary);\n}\n\nbody[data-islands-ui][data-islands-accent] [data-islands-part~='composer-primary']:hover:not(:disabled) {\n  background-color: color-mix(in srgb, var(--isl-accent) 86%, #fff);\n}\n\nbody[data-islands-ui][data-islands-accent][data-ds-dark-theme] [data-islands-part~='composer-primary']:hover:not(:disabled) {\n  background-color: color-mix(in srgb, var(--isl-accent) 86%, #000);\n}\n\n/* ---- Caret ---------------------------------------------------------------\n   The caret always follows the theme accent: a custom Islands accent remaps\n   `--dsw-alias-state-business-primary`, so both the native caret and the\n   smooth overlay below read the same token. */\n\nbody[data-islands-ui] [data-composer-input] {\n  caret-color: var(--dsw-alias-state-business-primary);\n}\n\n/* Smooth caret: while the overlay is painting a composer, that composer's\n   native caret is hidden. Every fallback state (IME composition, no\n   measurement, a non-collapsed selection) removes the marker first, so the\n   native caret is never lost. A selected command chip suppresses the caret\n   entirely, as in the stock composer. */\nbody[data-islands-ui][data-islands-smooth-caret] [data-composer-input][data-islands-caret-active] {\n  caret-color: transparent;\n}\n\nbody[data-islands-ui][data-islands-smooth-caret] [data-composer-input][data-composer-composing]:not([data-composer-chip-selected]) {\n  caret-color: var(--dsw-alias-state-business-primary);\n}\n\nbody[data-islands-ui] [data-composer-input][data-composer-chip-selected] {\n  caret-color: transparent;\n}\n\n/* The overlay is a sibling of the contenteditable inside its positioned\n   wrapper, so it scrolls and clips with the draft instead of floating over\n   the island. 2px is a deliberate accent treatment at the composer's 14px\n   type size (the native caret is 1px); height matches the text glyph box. */\n.isl-caret {\n  position: absolute;\n  top: 0;\n  left: 0;\n  z-index: 1;\n  display: block;\n  width: 2px;\n  border-radius: 1px;\n  background: var(--dsw-alias-state-business-primary, var(--isl-accent, #4176e6));\n  opacity: 0;\n  pointer-events: none;\n  will-change: transform;\n  transition: transform 150ms cubic-bezier(0.2, 0.7, 0.2, 1);\n}\n\n.isl-caret.is-jump {\n  transition: none;\n}\n\n.isl-caret.is-on {\n  opacity: 1;\n  animation: isl-caret-blink 1.06s step-end infinite;\n}\n\n/* Keep the caret solid while it is moving; the blink resumes after a short\n   idle, like a native caret. */\n.isl-caret.is-typing {\n  animation: none;\n  opacity: 1;\n}\n\n@keyframes isl-caret-blink {\n  0%,\n  49% {\n    opacity: 1;\n  }\n\n  50%,\n  100% {\n    opacity: 0;\n  }\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .isl-caret,\n  .isl-caret.is-jump {\n    transition: none;\n  }\n}\n\n/* ---- 40-settings.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 40 settings (and shared dialog surfaces)\n   The settings window is an island; its navigation is a recessed island.\n   ========================================================================== */\n\nbody[data-islands-ui] [data-islands-part~='settings-overlay'] {\n  background: transparent;\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-mask'] {\n  background: var(--dsw-alias-bg-mask-1);\n  backdrop-filter: var(--dsw-mask-blur);\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-panel'] {\n  width: 860px;\n  background: var(--isl-surface);\n  border: 1px solid var(--isl-border-soft);\n  border-radius: 24px;\n  box-shadow: var(--isl-shadow-float);\n  padding: 10px;\n  gap: 8px;\n  grid-template-columns: 188px minmax(0, 1fr);\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-nav-title'] {\n  padding: 8px 8px 6px;\n  font-size: 15px;\n  font-weight: 600;\n  letter-spacing: -0.01em;\n}\n\n/* The navigation mirrors the workspace list: no recessed panel, quiet rows. */\nbody[data-islands-ui] [data-islands-part~='settings-nav'] {\n  padding: 4px;\n  background: transparent;\n  border: 0;\n  border-radius: 0;\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-nav-list'] {\n  gap: 2px;\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-nav-cell'] {\n  height: 32px;\n  padding: 6px 8px;\n  border-radius: var(--isl-radius-sm);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 13px;\n  line-height: 18px;\n  gap: 8px;\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-nav-cell']:hover {\n  background: var(--isl-hover);\n  color: var(--dsw-alias-label-primary);\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-nav-cell'][data-islands-part~='settings-nav-active'] {\n  background: var(--isl-active);\n  color: var(--dsw-alias-label-primary);\n  font-weight: 500;\n  box-shadow: none;\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-nav-icon'] {\n  width: 16px;\n  height: 16px;\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-nav-icon'] svg {\n  width: 100%;\n  height: 100%;\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-header'] {\n  height: 48px;\n  padding: 6px 6px 0 8px;\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-options'] {\n  padding: 0 8px 16px;\n  background: transparent;\n}\n\nbody[data-islands-ui] [data-islands-part~='settings-close'] {\n  border-radius: var(--isl-radius-sm);\n}\n\n/* Cards and sections inside settings pages keep the host's own geometry and\n   use the skin's card tokens (00-tokens). They are deliberately not matched by\n   local class name: the plugin settings pages also ship `.card`/`.section`,\n   and a broad match restyles their internals. */\n\n/* The general-page rows keep their separators but at island quietness. */\nbody[data-islands-ui] [data-slot='settings.general.item'] > * {\n  border-bottom-color: var(--isl-border-soft);\n}\n\nbody[data-islands-ui] [data-slot='settings.general.item']:last-child > * {\n  border-bottom: 0;\n}\n\n/* Dialogs opened from settings (confirmations, pickers). */\nbody[data-islands-ui] [role='dialog'] {\n  border-radius: var(--isl-radius-xl);\n}\n\n/* Account page cards. */\nbody[data-islands-ui] [data-islands-part~='account-balance-card'] {\n  border-radius: var(--isl-radius-lg);\n  border: 1px solid var(--isl-border-soft);\n  background: var(--isl-surface);\n}\n\n/* ---- 45-model-picker.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 45 composer model picker\n   Trigger chip + model list + reasoning slider, in the Islands language.\n   ========================================================================== */\n\n/* Mounted into the composer slot whether or not the skin is on; the base rule\n   keeps a raw chip out of the composer when the attribute is absent. */\n.isl-model {\n  display: none;\n}\n\nbody[data-islands-ui] .isl-model {\n  position: relative;\n  display: flex;\n  align-items: center;\n  min-width: 0;\n}\n\nbody[data-islands-ui] .isl-effortSliderWrap {\n  position: relative;\n  margin: 7px 2px 0;\n}\n\nbody[data-islands-ui] .isl-effortSlider {\n  -webkit-appearance: none;\n  appearance: none;\n  display: block;\n  width: 100%;\n  height: 24px;\n  margin: 0;\n  padding: 0;\n  background: transparent;\n  cursor: pointer;\n}\n\nbody[data-islands-ui] .isl-effortSlider::-webkit-slider-runnable-track {\n  height: 20px;\n  border-radius: 999px;\n  background: linear-gradient(\n    90deg,\n    var(--dsw-alias-state-business-primary) 0\n      calc(12px + (100% - 24px) * var(--isl-ratio, 0)),\n    var(--isl-surface-sunken) calc(12px + (100% - 24px) * var(--isl-ratio, 0)) 100%\n  );\n}\n\nbody[data-islands-ui] .isl-effortSlider::-webkit-slider-thumb {\n  -webkit-appearance: none;\n  appearance: none;\n  box-sizing: border-box;\n  width: 24px;\n  height: 24px;\n  margin-top: -2px;\n  border: 0;\n  border-radius: 50%;\n  background: #fff;\n  box-shadow:\n    0 1px 4px rgba(17, 24, 39, 0.22),\n    0 0 0 0.5px rgba(17, 24, 39, 0.06);\n}\n\nbody[data-islands-ui] .isl-effortSlider:focus-visible {\n  outline: none;\n}\n\nbody[data-islands-ui] .isl-effortSlider:focus-visible::-webkit-slider-thumb {\n  box-shadow:\n    0 0 0 3px color-mix(in srgb, var(--dsw-alias-state-business-primary) 26%, transparent),\n    0 1px 4px rgba(17, 24, 39, 0.22);\n}\n\nbody[data-islands-ui] .isl-modelError {\n  margin: 8px 8px 2px;\n  padding: 6px 8px;\n  border-radius: var(--isl-radius-sm);\n  background: var(--dsw-alias-interactive-bg-hover-danger);\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n/* ---- 50-components.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 50 shared components\n   Small, reusable pieces used by the skin's own surfaces. All values come from\n   the token layer, so nothing here is page-specific.\n   ========================================================================== */\n\n/* ---- Preference row (rendered into settings.general.item) ---------------- */\nbody[data-islands-ui] .isl-prefRow,\n.isl-prefRow {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 24px;\n  padding: 16px 0;\n  border-bottom: 0.5px solid var(--dsw-alias-border-l2);\n  color: var(--dsw-alias-label-primary);\n  font-size: 14px;\n  line-height: 20px;\n}\n\nbody[data-islands-ui] .isl-prefRow:last-child,\n.isl-prefRow:last-child {\n  border-bottom: 0;\n}\n\n.isl-prefText {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n\n.isl-prefTitle {\n  color: var(--dsw-alias-label-primary);\n  font-size: 14px;\n  line-height: 20px;\n}\n\n.isl-prefDesc {\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n/* Inline compatibility hint on a preference row (never a global notice). */\n.isl-prefWarn {\n  margin-top: 2px;\n  color: #a86b00;\n  font-size: 11px;\n  line-height: 16px;\n}\n\nbody[data-ds-dark-theme] .isl-prefWarn {\n  color: #f0c274;\n}\n\n/* ---- Switch -------------------------------------------------------------- */\n.isl-switch {\n  position: relative;\n  flex: none;\n  width: 38px;\n  height: 22px;\n  padding: 0;\n  border: 0;\n  border-radius: 999px;\n  cursor: pointer;\n  background: var(--dsw-alias-bg-layer-3);\n  box-shadow: inset 0 0 0 1px var(--dsw-alias-border-l2);\n  transition: background-color 0.15s var(--ds-ease-in-out);\n}\n\n.isl-switch[aria-checked='true'] {\n  background: var(--dsw-alias-state-business-primary);\n  box-shadow: none;\n}\n\n.isl-switch:focus-visible {\n  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));\n  outline-offset: 2px;\n}\n\n.isl-switchThumb {\n  position: absolute;\n  top: 3px;\n  left: 3px;\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  background: #fff;\n  box-shadow: 0 1px 2px rgba(17, 24, 39, 0.25);\n  transition: transform 0.15s var(--ds-ease-in-out);\n}\n\n.isl-switch[aria-checked='true'] .isl-switchThumb {\n  transform: translateX(16px);\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .isl-switch,\n  .isl-switchThumb {\n    transition: none;\n  }\n}\n\n/* ---- Popover / menu materials ------------------------------------------- */\nbody[data-islands-ui] [data-menu-material] {\n  border-radius: var(--isl-radius-lg);\n  border: 1px solid var(--isl-border-soft);\n  box-shadow: var(--isl-shadow-float);\n}\n\nbody[data-islands-ui] [role='dialog'],\nbody[data-islands-ui] [role='menu'],\nbody[data-islands-ui] [role='listbox'] {\n  border-radius: var(--isl-radius-lg);\n}\n\n/* ---- Scrollbars ---------------------------------------------------------- */\nbody[data-islands-ui] ::-webkit-scrollbar-thumb {\n  border-radius: 999px;\n}\n\n/* ---- Focus --------------------------------------------------------------- */\nbody[data-islands-ui] :focus-visible {\n  outline-offset: 1px;\n}\n\n/* ---- Dedicated settings page ------------------------------------------- */\n.isl-settingsPage {\n  box-sizing: border-box;\n  max-width: 760px;\n  padding: 4px 8px 24px;\n}\n\n.isl-settingsPageHead {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.isl-settingsPageLogo {\n  display: inline-flex;\n  flex: none;\n}\n\n.isl-settingsPageHeadText {\n  min-width: 0;\n}\n\n.isl-settingsPageTitle {\n  color: var(--dsw-alias-label-primary);\n  font-size: 15px;\n  font-weight: 600;\n  line-height: 22px;\n}\n\n.isl-settingsPageDesc {\n  margin-top: 4px;\n  color: var(--dsw-alias-label-secondary);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.isl-settingsPage .isl-prefRow:first-of-type {\n  margin-top: 12px;\n}\n\n/* Detected DSH release + sidebar dialect: diagnosis for support reports. */\n.isl-settingsMeta {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 6px;\n  margin-top: 10px;\n  color: var(--dsw-alias-label-tertiary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n.isl-settingsMetaValue {\n  padding: 0 5px;\n  border-radius: 4px;\n  background: var(--isl-surface-muted);\n  color: var(--dsw-alias-label-secondary);\n  font-family: var(--dsw-font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);\n  font-size: 11px;\n}\n\n.isl-settingsMetaSeparator {\n  opacity: 0.6;\n}\n\n.isl-accentPicker {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.isl-accentSwatch {\n  box-sizing: border-box;\n  width: 24px;\n  height: 24px;\n  padding: 0;\n  border: 1px solid var(--dsw-alias-border-l2);\n  border-radius: 50%;\n  background-clip: padding-box;\n  cursor: pointer;\n  transition:\n    transform 0.12s var(--ds-ease-in-out),\n    box-shadow 0.12s var(--ds-ease-in-out);\n}\n\n.isl-accentSwatch:hover {\n  transform: scale(1.08);\n}\n\n.isl-accentSwatch.is-selected {\n  box-shadow:\n    0 0 0 2px var(--dsw-alias-bg-base),\n    0 0 0 3.5px var(--dsw-alias-label-primary);\n}\n\n.isl-accentSwatch.is-default {\n  background: linear-gradient(135deg, #ffffff 0 47%, #c4c8ce 47% 53%, #1b1c1f 53% 100%);\n}\n\n.isl-accentCustom {\n  position: relative;\n  display: grid;\n  place-items: center;\n  width: 24px;\n  height: 24px;\n  border: 1px dashed var(--dsw-alias-border-l3);\n  border-radius: 50%;\n  color: var(--dsw-alias-label-secondary);\n  cursor: pointer;\n}\n\n.isl-accentCustom::before {\n  content: '+';\n  font-size: 14px;\n  line-height: 1;\n}\n\n.isl-accentCustom input {\n  position: absolute;\n  inset: -4px;\n  width: 32px;\n  height: 32px;\n  opacity: 0;\n  cursor: pointer;\n}\n\n/* ---- Compatibility notice ------------------------------------------------\n   Rendered while the skin is OFF, so nothing here may rely on the `--isl-*`\n   scale or on `body[data-islands-ui]`. Every custom property carries a\n   fallback and every color comes from the public DSH theme tokens. */\n\n.isl-compatToast {\n  position: fixed;\n  right: 16px;\n  bottom: 16px;\n  z-index: 2000;\n  box-sizing: border-box;\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  width: min(380px, calc(100vw - 32px));\n  padding: 12px 10px 12px 14px;\n  border: 1px solid rgba(224, 160, 24, 0.5);\n  border-left: 3px solid #e0a018;\n  border-radius: var(--isl-radius-lg, 16px);\n  background: var(--dsw-alias-bg-overlay, #ffffff);\n  color: var(--dsw-alias-label-primary, #1f2328);\n  box-shadow: 0 14px 36px -14px rgba(0, 0, 0, 0.35);\n  font-size: 13px;\n  line-height: 19px;\n  cursor: pointer;\n  opacity: 0;\n  transform: translateY(10px);\n  transition:\n    opacity 0.16s ease,\n    transform 0.16s ease;\n}\n\n.isl-compatToast.is-visible {\n  opacity: 1;\n  transform: none;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .isl-compatToast {\n    transition: none;\n  }\n}\n\n.isl-compatToastBody {\n  flex: 1;\n  min-width: 0;\n}\n\n.isl-compatToastTitle {\n  font-weight: 600;\n}\n\n.isl-compatToastText {\n  margin-top: 2px;\n  color: var(--dsw-alias-label-secondary, #555b63);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.isl-compatToastAction {\n  margin-top: 6px;\n  color: #a86b00;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.isl-compatToastClose {\n  flex: none;\n  width: 22px;\n  height: 22px;\n  padding: 0;\n  border: 0;\n  border-radius: 6px;\n  background: transparent;\n  color: var(--dsw-alias-label-tertiary, #737a82);\n  font-size: 16px;\n  line-height: 1;\n  cursor: pointer;\n}\n\n.isl-compatToastClose:hover {\n  background: var(--dsw-alias-interactive-bg-hover, rgba(17, 24, 39, 0.06));\n  color: var(--dsw-alias-label-primary, #1f2328);\n}\n\n/* The yield prompt. Same shell as the compatibility toast, but it is a\n   decision rather than a notice: it does not respond to a click anywhere, it\n   has real buttons, and it stays until answered. Blue accent, not amber. */\n.isl-yieldToast {\n  position: fixed;\n  right: 16px;\n  bottom: 16px;\n  z-index: 2001;\n  box-sizing: border-box;\n  display: flex;\n  align-items: flex-start;\n  gap: 6px;\n  width: min(400px, calc(100vw - 32px));\n  padding: 12px 10px 12px 14px;\n  border: 1px solid color-mix(in srgb, var(--isl-accent, #4176e6) 45%, transparent);\n  border-left: 3px solid var(--isl-accent, #4176e6);\n  border-radius: var(--isl-radius-lg, 16px);\n  background: var(--dsw-alias-bg-overlay, #ffffff);\n  color: var(--dsw-alias-label-primary, #1f2328);\n  box-shadow: 0 14px 36px -14px rgba(0, 0, 0, 0.35);\n  font-size: 13px;\n  line-height: 19px;\n  opacity: 0;\n  transform: translateY(10px);\n  /* Clip the countdown bar to the rounded corners. */\n  overflow: hidden;\n  transition:\n    opacity 0.16s ease,\n    transform 0.16s ease;\n}\n\n.isl-yieldToast.is-visible {\n  opacity: 1;\n  transform: none;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .isl-yieldToast {\n    transition: none;\n  }\n}\n\n.isl-yieldToastBody {\n  flex: 1;\n  min-width: 0;\n}\n\n.isl-yieldToastTitle {\n  font-weight: 600;\n}\n\n.isl-yieldToastText {\n  margin-top: 2px;\n  color: var(--dsw-alias-label-secondary, #555b63);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.isl-yieldToastActions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-top: 8px;\n}\n\n.isl-yieldToastPrimary,\n.isl-yieldToastAction {\n  padding: 4px 10px;\n  border-radius: 8px;\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n}\n\n.isl-yieldToastPrimary {\n  border: 1px solid transparent;\n  background: var(--isl-accent, #4176e6);\n  color: #ffffff;\n  font-weight: 600;\n}\n\n.isl-yieldToastPrimary:hover {\n  background: color-mix(in srgb, var(--isl-accent, #4176e6) 86%, #000);\n}\n\n.isl-yieldToastAction {\n  border: 1px solid var(--dsw-alias-border-secondary, rgba(17, 24, 39, 0.16));\n  background: transparent;\n  color: var(--dsw-alias-label-primary, #1f2328);\n}\n\n/* Session-only 'don't ask again': quiet enough to sit beside the buttons. */\n.isl-yieldToastMute {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  margin-left: 2px;\n  color: var(--dsw-alias-label-secondary, #555b63);\n  font-size: 12px;\n  line-height: 18px;\n  cursor: pointer;\n}\n\n.isl-yieldToastMute input {\n  width: 13px;\n  height: 13px;\n  margin: 0;\n  accent-color: var(--isl-accent, #4176e6);\n  cursor: pointer;\n}\n\n/* Countdown: a two-pixel bar draining along the top edge, clipped by the\n   prompt's rounded corners. No digits, nothing round beside the buttons. */\n.isl-yieldToastTimebar {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  height: 2px;\n  background: var(--isl-accent, #4176e6);\n  transform: scaleX(1);\n  transform-origin: left center;\n  pointer-events: none;\n  will-change: transform;\n}\n\n/* A dark theme needs the same hue lifted rather than swapped for blue. */\nbody[data-ds-dark-theme] .isl-yieldToastTimebar {\n  background: color-mix(in srgb, var(--isl-accent, #4176e6) 70%, #fff);\n}\n\n/* The drain itself: one compositor-driven transform over the whole window,\n   so it stays smooth no matter what the page's JavaScript is doing. */\n@keyframes isl-yield-countdown {\n  from {\n    transform: scaleX(1);\n  }\n\n  to {\n    transform: scaleX(0);\n  }\n}\n\n.isl-yieldToast.is-counting .isl-yieldToastTimebar {\n  animation: isl-yield-countdown 8000ms linear forwards;\n}\n\n.isl-yieldToast.is-paused .isl-yieldToastTimebar {\n  animation-play-state: paused;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .isl-yieldToast.is-counting .isl-yieldToastTimebar {\n    animation: none;\n  }\n}\n\n.isl-yieldToastAction:hover {\n  background: var(--dsw-alias-interactive-bg-hover, rgba(17, 24, 39, 0.06));\n}\n\n/* The settings-page warning bar. */\n.isl-compatBanner {\n  display: flex;\n  align-items: flex-start;\n  gap: 10px;\n  margin: 12px 0 4px;\n  padding: 12px 14px;\n  border: 1px solid rgba(224, 160, 24, 0.45);\n  border-radius: var(--isl-radius-lg, 16px);\n  background: rgba(240, 180, 41, 0.14);\n  background: color-mix(in srgb, #f0b429 14%, transparent);\n  color: var(--dsw-alias-label-primary, #1f2328);\n  font-size: 13px;\n  line-height: 20px;\n}\n\n.isl-compatBannerIcon {\n  flex: none;\n  display: inline-flex;\n  margin-top: 1px;\n  color: #b47400;\n}\n\n.isl-compatBannerText {\n  flex: 1;\n  min-width: 0;\n}\n\n.isl-compatBannerTitle {\n  font-weight: 600;\n}\n\n.isl-compatBannerBody,\n.isl-compatBannerHint {\n  margin-top: 2px;\n  color: var(--dsw-alias-label-secondary, #555b63);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.isl-compatBannerHint {\n  margin-top: 6px;\n}\n\n.isl-compatBannerList {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 4px;\n  margin-top: 6px;\n  color: var(--dsw-alias-label-secondary, #555b63);\n  font-size: 12px;\n}\n\n.isl-compatAnchor {\n  padding: 0 4px;\n  border-radius: 4px;\n  background: rgba(17, 24, 39, 0.06);\n  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;\n  font-size: 11px;\n}\n\n.isl-compatBannerAction,\n.isl-yieldAction {\n  flex: none;\n  align-self: flex-start;\n  padding: 5px 10px;\n  border: 1px solid rgba(224, 160, 24, 0.5);\n  border-radius: 8px;\n  background: transparent;\n  color: #8a5a00;\n  font: inherit;\n  font-size: 12px;\n  cursor: pointer;\n}\n\n.isl-compatBannerAction:hover,\n.isl-yieldAction:hover {\n  background: rgba(240, 180, 41, 0.18);\n}\n\n.isl-compatForced {\n  margin: 8px 0 0;\n  color: var(--dsw-alias-label-tertiary, #737a82);\n  font-size: 12px;\n  line-height: 18px;\n}\n\n.isl-switch:disabled {\n  opacity: 0.45;\n  cursor: not-allowed;\n}\n\n/* The notice renders while the skin is off, so darkness is read straight from\n   the host theme attribute its own stylesheet uses. */\nbody[data-ds-dark-theme] .isl-compatBannerIcon {\n  color: #e8b451;\n}\n\nbody[data-ds-dark-theme] .isl-compatBannerAction,\nbody[data-ds-dark-theme] .isl-yieldAction {\n  border-color: rgba(240, 180, 41, 0.45);\n  color: #f2c879;\n}\n\nbody[data-ds-dark-theme] .isl-compatBannerAction:hover,\nbody[data-ds-dark-theme] .isl-yieldAction:hover {\n  background: rgba(240, 180, 41, 0.16);\n}\n\nbody[data-ds-dark-theme] .isl-compatAnchor {\n  background: rgba(255, 255, 255, 0.08);\n}\n\nbody[data-ds-dark-theme] .isl-compatToastAction {\n  color: #f0c274;\n}\n\n/* ---- 60-peers.css ---- */\n/* ==========================================================================\n   Glass Cards UI · 60 peer adapters\n   Rules for plugins that mount their own surfaces inside the frame. These are\n   not host contracts: each peer owns the attributes and class names below, and\n   the core stylesheets never read them. The CSS gate allows [class*=...] only\n   in this file; a peer that renames its internals degrades these rules alone.\n   ========================================================================== */\n\n/* dsh-better-sidebar: the bottom workbench reserves its height on the\n   conversation column, not on the inner panel. `data-dsh-center-col` and\n   `--dsh-sidebar-height` are the peer's own marks. */\nbody[data-islands-ui] #root [data-dsh-center-col] {\n  margin-bottom: 0;\n}\n\nbody[data-islands-ui]:has([data-dsh-bottom-panel]:not([class*='Hidden'])) [data-islands-part~='center-column'] {\n  /* one gap above the panel and one below it */\n  margin-bottom: calc(var(--dsh-sidebar-height, 0px) + var(--isl-gap));\n}\n\nbody[data-islands-ui] [data-dsh-bottom-panel] {\n  box-sizing: border-box;\n  /* Align the panel with the conversation island edges and let the frame\n     padding provide the bottom gap, so every island shares one gap width. */\n  margin: 0;\n  bottom: var(--isl-gap);\n  background: var(--isl-surface);\n  border: 1px solid var(--isl-border-soft);\n  border-radius: var(--isl-radius-lg);\n  box-shadow: none;\n  /* The rounded island clips its content, but NOT the height-drag strip: the\n     strip must reach into the canvas gap above the panel to be reachable\n     there. Clip the body instead (below), so the strip can overhang. */\n  overflow: visible;\n}\n\n/* Keep the island's rounded content edge with the panel's own clipping gone:\n   the body carries the radius, while the absolute resize strip and the close\n   control stay outside this clip. */\nbody[data-islands-ui] [data-dsh-bottom-panel] > [class*='panelBody'] {\n  overflow: clip;\n  border-radius: calc(var(--isl-radius-lg) - 1px);\n}\n\n/* The peer centers its strip on the panel's top border (`top: -4px;\n   height: 8px`), which was right before the skin opened a canvas gap between\n   the conversation island and the panel. Anchor the 10px strip to that gap\n   instead: 5px above the border box top (the whole gap) and 5px inside the\n   panel, matching the side handles' straddle. `top` is relative to the panel's\n   padding box, hence the extra 1px border compensation. */\nbody[data-islands-ui] [data-dsh-bottom-panel] > [class*='bottomResize'] {\n  top: calc(-1px - var(--isl-gap));\n  height: 10px;\n}";

    const THEME_KEY = 'dsh-islands-ui-plus:theme';
    const PALETTE_KEY = 'dsh-islands-ui-plus:palette';
    const MATERIAL_KEY = 'dsh-islands-ui-plus:material';
    const THEME_MODES = ['light', 'dark', 'auto'];
    const PALETTES = [
      { id: 'classic', label: '经典蓝', labelEn: 'Classic', accent: '#4176e6', swatch: '#4176e6' },
      { id: 'violet', label: '星云紫', labelEn: 'Violet', accent: '#7c5cff', swatch: '#7c5cff' },
      { id: 'emerald', label: '翡翠绿', labelEn: 'Emerald', accent: '#1f9d63', swatch: '#1f9d63' },
      { id: 'amber', label: '琥珀橙', labelEn: 'Amber', accent: '#e07a2e', swatch: '#e07a2e' },
      { id: 'rose', label: '玫瑰红', labelEn: 'Rose', accent: '#d94f8a', swatch: '#d94f8a' },
      { id: 'crimson', label: '深绯红', labelEn: 'Crimson', accent: '#d64545', swatch: '#d64545' },
      { id: 'mist', label: '雾霭青', labelEn: 'Mist', accent: '#7a8f55', swatch: '#9caf7d' },
      { id: 'aurora', label: '极光青', labelEn: 'Aurora', accent: '#2e8fa8', swatch: '#4bb3c4' },
      { id: 'sunset', label: '晚霞橙', labelEn: 'Sunset', accent: '#d97545', swatch: '#ed9a6c' },
      { id: 'lavender', label: '薰衣草', labelEn: 'Lavender', accent: '#8a63c4', swatch: '#ab8ad8' },
      { id: 'ocean', label: '深海蓝', labelEn: 'Ocean', accent: '#3a6fb0', swatch: '#5b90cf' },
      { id: 'peach', label: '蜜桃粉', labelEn: 'Peach', accent: '#d1657f', swatch: '#ee93a5' },
      { id: 'slate', label: '雾霭灰', labelEn: 'Slate', accent: '#5c7488', swatch: '#8298a9' },
    ];
    const THEME_OVERRIDE_CSS = "\n/* ---- Islands UI Plus: palette + settings overrides ----\n   Theme (light/dark/auto) is resolved by directly controlling the host's\n   body[data-ds-dark-theme] attribute (see applyTheme). That makes the whole,\n   tested token set — including foreground/text colors the host defines —\n   switch together, so dark mode actually stays readable. This sheet only adds\n   palette re-tinting and the new settings controls. Loaded after the base\n   sheet so the last matching rule wins.\n-------------------------------------------------------------------------- */\n\n/* 1. Native color-scheme follows the same attribute we now own. */\nbody[data-islands-ui] { color-scheme: light; }\nbody[data-islands-ui][data-ds-dark-theme] { color-scheme: dark; }\n\n/* 1b. Eye-comfort base. Light mode swaps pure #ffffff panels for a warm\n      off-white and lowers contrast; dark mode lifts the near-black canvas to\n      a soft charcoal. Both cut glare over long sessions. */\nbody[data-islands-ui]:not([data-ds-dark-theme]) {\n  --isl-canvas: #edeae3;\n\n  --isl-surface: #f8f6f0;\n  --isl-surface-muted: #f1eee5;\n  --isl-surface-sunken: #e9e5da;\n  --isl-border-soft: rgba(70,58,40,.07);\n  --isl-border: rgba(70,58,40,.11);\n  --isl-border-strong: rgba(70,58,40,.17);\n  --isl-hover: rgba(70,58,40,.06);\n  --isl-active: rgba(70,58,40,.1);\n}\nbody[data-islands-ui][data-ds-dark-theme] {\n  --isl-canvas: #16181c;\n\n  --isl-surface: #212429;\n  --isl-surface-muted: #292d33;\n  --isl-surface-sunken: #1a1d21;\n  --isl-border-soft: rgba(205,214,228,.07);\n  --isl-border: rgba(205,214,228,.11);\n  --isl-border-strong: rgba(205,214,228,.17);\n  --isl-hover: rgba(205,214,228,.07);\n  --isl-active: rgba(205,214,228,.11);\n}\n\n/* 2. Palette layer. Re-tints canvas/surfaces/borders/hover; --isl-accent is\n      left to the separate accent picker. Dark variants match the host dark\n      attribute, which the Plus theme controller now owns. */\nbody[data-islands-ui][data-islands-palette='violet'] { --isl-canvas: #f1eef6; --isl-surface: #faf8fd; --isl-surface-muted: #f2eef9; --isl-surface-sunken: #e9e2f4; --isl-border-soft: rgba(76,45,130,.07); --isl-border: rgba(76,45,130,.11); --isl-border-strong: rgba(76,45,130,.16); --isl-hover: rgba(76,45,130,.06); --isl-active: rgba(76,45,130,.1); }\nbody[data-islands-ui][data-islands-palette='emerald'] { --isl-canvas: #edf3ee; --isl-surface: #f7faf7; --isl-surface-muted: #edf4ef; --isl-surface-sunken: #dfece2; --isl-border-soft: rgba(22,92,56,.07); --isl-border: rgba(22,92,56,.11); --isl-border-strong: rgba(22,92,56,.16); --isl-hover: rgba(22,92,56,.06); --isl-active: rgba(22,92,56,.1); }\nbody[data-islands-ui][data-islands-palette='amber'] { --isl-canvas: #f5f0e8; --isl-surface: #fbf8f2; --isl-surface-muted: #f5eee2; --isl-surface-sunken: #efe3d0; --isl-border-soft: rgba(130,82,22,.07); --isl-border: rgba(130,82,22,.11); --isl-border-strong: rgba(130,82,22,.16); --isl-hover: rgba(130,82,22,.06); --isl-active: rgba(130,82,22,.1); }\nbody[data-islands-ui][data-islands-palette='rose'] { --isl-canvas: #f6eef1; --isl-surface: #fbf6f8; --isl-surface-muted: #f7edf2; --isl-surface-sunken: #f0dfe7; --isl-border-soft: rgba(138,36,86,.07); --isl-border: rgba(138,36,86,.11); --isl-border-strong: rgba(138,36,86,.16); --isl-hover: rgba(138,36,86,.06); --isl-active: rgba(138,36,86,.1); }\nbody[data-islands-ui][data-islands-palette='crimson'] { --isl-canvas: #f6eeee; --isl-surface: #fbf7f7; --isl-surface-muted: #f7eded; --isl-surface-sunken: #efdddd; --isl-border-soft: rgba(140,30,30,.07); --isl-border: rgba(140,30,30,.11); --isl-border-strong: rgba(140,30,30,.16); --isl-hover: rgba(140,30,30,.06); --isl-active: rgba(140,30,30,.1); }\nbody[data-islands-ui][data-islands-palette='violet'][data-ds-dark-theme] { --isl-canvas: #1b1726; --isl-surface: #28213a; --isl-surface-muted: #322a46; --isl-surface-sunken: #161120; --isl-border-soft: rgba(198,176,255,.08); --isl-border: rgba(198,176,255,.12); --isl-border-strong: rgba(198,176,255,.19); --isl-hover: rgba(198,176,255,.07); --isl-active: rgba(198,176,255,.12); }\nbody[data-islands-ui][data-islands-palette='emerald'][data-ds-dark-theme] { --isl-canvas: #161e18; --isl-surface: #202e25; --isl-surface-muted: #29382e; --isl-surface-sunken: #121a14; --isl-border-soft: rgba(140,220,170,.08); --isl-border: rgba(140,220,170,.12); --isl-border-strong: rgba(140,220,170,.19); --isl-hover: rgba(140,220,170,.07); --isl-active: rgba(140,220,170,.12); }\nbody[data-islands-ui][data-islands-palette='amber'][data-ds-dark-theme] { --isl-canvas: #1d1811; --isl-surface: #2b241a; --isl-surface-muted: #362d21; --isl-surface-sunken: #17130d; --isl-border-soft: rgba(240,190,120,.08); --isl-border: rgba(240,190,120,.12); --isl-border-strong: rgba(240,190,120,.19); --isl-hover: rgba(240,190,120,.07); --isl-active: rgba(240,190,120,.12); }\nbody[data-islands-ui][data-islands-palette='rose'][data-ds-dark-theme] { --isl-canvas: #1d151b; --isl-surface: #2c2027; --isl-surface-muted: #382932; --isl-surface-sunken: #171016; --isl-border-soft: rgba(255,176,208,.08); --isl-border: rgba(255,176,208,.12); --isl-border-strong: rgba(255,176,208,.19); --isl-hover: rgba(255,176,208,.07); --isl-active: rgba(255,176,208,.12); }\nbody[data-islands-ui][data-islands-palette='crimson'][data-ds-dark-theme] { --isl-canvas: #1d1515; --isl-surface: #2c2020; --isl-surface-muted: #382929; --isl-surface-sunken: #171010; --isl-border-soft: rgba(255,176,176,.08); --isl-border: rgba(255,176,176,.12); --isl-border-strong: rgba(255,176,176,.19); --isl-hover: rgba(255,176,176,.07); --isl-active: rgba(255,176,176,.12); }\n\n/* 2b. Misty Sage — a soft yellow-green gradient canvas. Brand-new palette\n      stacked on top; every palette above stays exactly as it was. */\nbody[data-islands-ui][data-islands-palette='mist'] {\n  --isl-canvas: #edf1e1;\n\n  --isl-surface: #fbfcf6;\n  --isl-surface-muted: #f2f5e8;\n  --isl-surface-sunken: #e6ecd8;\n  --isl-border-soft: rgba(74,92,50,.07);\n  --isl-border: rgba(74,92,50,.11);\n  --isl-border-strong: rgba(74,92,50,.17);\n  --isl-hover: rgba(74,92,50,.06);\n  --isl-active: rgba(74,92,50,.1);\n}\nbody[data-islands-ui][data-islands-palette='mist']:not([data-ds-dark-theme]) [data-islands-part~='layout-frame'] {\n  background: linear-gradient(135deg, #eaf0dc 0%, #f5f1dd 48%, #e4ecdf 100%);\n}\nbody[data-islands-ui][data-islands-palette='mist'][data-ds-dark-theme] {\n  --isl-canvas: #191f17;\n\n  --isl-surface: #252c22;\n  --isl-surface-muted: #2e3629;\n  --isl-surface-sunken: #151a13;\n  --isl-border-soft: rgba(196,220,164,.08);\n  --isl-border: rgba(196,220,164,.12);\n  --isl-border-strong: rgba(196,220,164,.19);\n  --isl-hover: rgba(196,220,164,.07);\n  --isl-active: rgba(196,220,164,.12);\n}\nbody[data-islands-ui][data-islands-palette='mist'][data-ds-dark-theme] [data-islands-part~='layout-frame'] {\n  background: linear-gradient(135deg, #191f17 0%, #22241a 52%, #171d18 100%);\n}\n\n/* 2c. More gradient palettes. Each tints the whole canvas AND paints a soft\n      angled gradient on the main layout frame, in both light and dark modes.\n      Every palette above stays byte-for-byte unchanged. */\n/* aurora — blue / teal */\nbody[data-islands-ui][data-islands-palette='aurora'] { --isl-canvas: #e7f2f5; --isl-surface: #f7fbfd; --isl-surface-muted: #eaf4f8; --isl-surface-sunken: #d9ecf2; --isl-border-soft: rgba(30,110,135,.07); --isl-border: rgba(30,110,135,.11); --isl-border-strong: rgba(30,110,135,.16); --isl-hover: rgba(30,110,135,.06); --isl-active: rgba(30,110,135,.1); }\nbody[data-islands-ui][data-islands-palette='aurora']:not([data-ds-dark-theme]) [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #dff0f5 0%, #e8f4ea 48%, #dceaf5 100%); }\nbody[data-islands-ui][data-islands-palette='aurora'][data-ds-dark-theme] { --isl-canvas: #141f24; --isl-surface: #1e2b31; --isl-surface-muted: #27363d; --isl-surface-sunken: #10191d; --isl-border-soft: rgba(150,215,230,.08); --isl-border: rgba(150,215,230,.12); --isl-border-strong: rgba(150,215,230,.19); --isl-hover: rgba(150,215,230,.07); --isl-active: rgba(150,215,230,.12); }\nbody[data-islands-ui][data-islands-palette='aurora'][data-ds-dark-theme] [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #141f24 0%, #1a2b30 52%, #141d26 100%); }\n/* sunset — amber / pink */\nbody[data-islands-ui][data-islands-palette='sunset'] { --isl-canvas: #fbece4; --isl-surface: #fdf8f4; --isl-surface-muted: #faf0e8; --isl-surface-sunken: #f5e2d6; --isl-border-soft: rgba(180,90,50,.07); --isl-border: rgba(180,90,50,.11); --isl-border-strong: rgba(180,90,50,.16); --isl-hover: rgba(180,90,50,.06); --isl-active: rgba(180,90,50,.1); }\nbody[data-islands-ui][data-islands-palette='sunset']:not([data-ds-dark-theme]) [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #fbe6d9 0%, #f9e8e6 48%, #f6dfe9 100%); }\nbody[data-islands-ui][data-islands-palette='sunset'][data-ds-dark-theme] { --isl-canvas: #241814; --isl-surface: #31231d; --isl-surface-muted: #3c2c24; --isl-surface-sunken: #1c1210; --isl-border-soft: rgba(240,180,150,.08); --isl-border: rgba(240,180,150,.12); --isl-border-strong: rgba(240,180,150,.19); --isl-hover: rgba(240,180,150,.07); --isl-active: rgba(240,180,150,.12); }\nbody[data-islands-ui][data-islands-palette='sunset'][data-ds-dark-theme] [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #241814 0%, #30211c 52%, #25171d 100%); }\n/* lavender — violet / pink */\nbody[data-islands-ui][data-islands-palette='lavender'] { --isl-canvas: #f2ecfa; --isl-surface: #fbf8fe; --isl-surface-muted: #f5effc; --isl-surface-sunken: #eae0f7; --isl-border-soft: rgba(110,70,160,.07); --isl-border: rgba(110,70,160,.11); --isl-border-strong: rgba(110,70,160,.16); --isl-hover: rgba(110,70,160,.06); --isl-active: rgba(110,70,160,.1); }\nbody[data-islands-ui][data-islands-palette='lavender']:not([data-ds-dark-theme]) [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #efe6fa 0%, #f6eafa 48%, #eae6f8 100%); }\nbody[data-islands-ui][data-islands-palette='lavender'][data-ds-dark-theme] { --isl-canvas: #1d1726; --isl-surface: #292136; --isl-surface-muted: #342a44; --isl-surface-sunken: #16111e; --isl-border-soft: rgba(200,170,240,.08); --isl-border: rgba(200,170,240,.12); --isl-border-strong: rgba(200,170,240,.19); --isl-hover: rgba(200,170,240,.07); --isl-active: rgba(200,170,240,.12); }\nbody[data-islands-ui][data-islands-palette='lavender'][data-ds-dark-theme] [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #1d1726 0%, #291f33 52%, #1f1729 100%); }\n/* ocean — navy / cyan */\nbody[data-islands-ui][data-islands-palette='ocean'] { --isl-canvas: #e6eef8; --isl-surface: #f6f9fe; --isl-surface-muted: #eaf1fa; --isl-surface-sunken: #d9e5f4; --isl-border-soft: rgba(40,90,150,.07); --isl-border: rgba(40,90,150,.11); --isl-border-strong: rgba(40,90,150,.16); --isl-hover: rgba(40,90,150,.06); --isl-active: rgba(40,90,150,.1); }\nbody[data-islands-ui][data-islands-palette='ocean']:not([data-ds-dark-theme]) [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #dfeaf7 0%, #e4f0f6 48%, #dde6f5 100%); }\nbody[data-islands-ui][data-islands-palette='ocean'][data-ds-dark-theme] { --isl-canvas: #121c2a; --isl-surface: #1c2939; --isl-surface-muted: #253446; --isl-surface-sunken: #0e1622; --isl-border-soft: rgba(150,190,235,.08); --isl-border: rgba(150,190,235,.12); --isl-border-strong: rgba(150,190,235,.19); --isl-hover: rgba(150,190,235,.07); --isl-active: rgba(150,190,235,.12); }\nbody[data-islands-ui][data-islands-palette='ocean'][data-ds-dark-theme] [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #121c2a 0%, #182535 52%, #121b2a 100%); }\n/* peach — pink / orange */\nbody[data-islands-ui][data-islands-palette='peach'] { --isl-canvas: #fbeef0; --isl-surface: #fdf8f9; --isl-surface-muted: #faf0f2; --isl-surface-sunken: #f5e1e6; --isl-border-soft: rgba(170,70,95,.07); --isl-border: rgba(170,70,95,.11); --isl-border-strong: rgba(170,70,95,.16); --isl-hover: rgba(170,70,95,.06); --isl-active: rgba(170,70,95,.1); }\nbody[data-islands-ui][data-islands-palette='peach']:not([data-ds-dark-theme]) [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #fbe6e4 0%, #f8ecdf 48%, #f7e3ec 100%); }\nbody[data-islands-ui][data-islands-palette='peach'][data-ds-dark-theme] { --isl-canvas: #24181c; --isl-surface: #312226; --isl-surface-muted: #3c2b30; --isl-surface-sunken: #1c1115; --isl-border-soft: rgba(240,170,190,.08); --isl-border: rgba(240,170,190,.12); --isl-border-strong: rgba(240,170,190,.19); --isl-hover: rgba(240,170,190,.07); --isl-active: rgba(240,170,190,.12); }\nbody[data-islands-ui][data-islands-palette='peach'][data-ds-dark-theme] [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #24181c 0%, #30201f 52%, #251720 100%); }\n/* slate — cool gray / blue */\nbody[data-islands-ui][data-islands-palette='slate'] { --isl-canvas: #ecf0f3; --isl-surface: #f8fafb; --isl-surface-muted: #f0f3f5; --isl-surface-sunken: #e2e8ec; --isl-border-soft: rgba(70,90,110,.07); --isl-border: rgba(70,90,110,.11); --isl-border-strong: rgba(70,90,110,.16); --isl-hover: rgba(70,90,110,.06); --isl-active: rgba(70,90,110,.1); }\nbody[data-islands-ui][data-islands-palette='slate']:not([data-ds-dark-theme]) [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #e6ecf1 0%, #eef1f4 48%, #e3eaf0 100%); }\nbody[data-islands-ui][data-islands-palette='slate'][data-ds-dark-theme] { --isl-canvas: #181d22; --isl-surface: #232a31; --isl-surface-muted: #2c353d; --isl-surface-sunken: #12171b; --isl-border-soft: rgba(180,200,220,.08); --isl-border: rgba(180,200,220,.12); --isl-border-strong: rgba(180,200,220,.19); --isl-hover: rgba(180,200,220,.07); --isl-active: rgba(180,200,220,.12); }\nbody[data-islands-ui][data-islands-palette='slate'][data-ds-dark-theme] [data-islands-part~='layout-frame'] { background: linear-gradient(135deg, #181d22 0%, #1e252c 52%, #171d24 100%); }\n\n/* 3. Settings controls. */\n.isl-themeSegment { display: inline-flex; gap: 2px; padding: 2px; border-radius: 10px; background: var(--isl-surface-muted); border: 1px solid var(--isl-border-soft); }\n.isl-themeOption { min-width: 52px; padding: 5px 10px; border: 0; border-radius: 8px; background: transparent; color: inherit; font: inherit; font-size: 12px; cursor: pointer; }\n.isl-themeOption:hover { background: var(--isl-hover); }\n.isl-themeOption[aria-pressed='true'] { background: var(--isl-accent); color: #fff; }\n.isl-palettePicker { display: flex; gap: 7px; align-items: center; flex-wrap: wrap; }\n.isl-paletteChip { width: 24px; height: 24px; padding: 0; border-radius: 8px; border: 2px solid transparent; cursor: pointer; background: linear-gradient(135deg, var(--isl-canvas) 0 50%, var(--isl-surface-muted) 50% 100%); box-shadow: inset 0 0 0 1px var(--isl-border); }\n.isl-paletteChip[aria-pressed='true'] { border-color: var(--isl-accent); }\n\n/* 4. Park the workspace (home) rail button at the exact vertical middle of\n   the left rail. Pure CSS, no JS measurement: fixed to the viewport centre,\n   horizontally aligned with the rail column. */\nbody[data-islands-ui] .isl-railBtn[data-rail-id='workspace'] {\n  position: fixed;\n  top: 50%;\n  bottom: auto;\n  left: calc(var(--isl-gap) + (var(--isl-rail-width) - 36px) / 2);\n  right: auto;\n  z-index: 26;\n  overflow: visible;\n  transform: translateY(-50%);\n}\n/* Hide the orphan divider left at the rail top once home is centred. */\nbody[data-islands-ui] .isl-rail > .isl-railDivider {\n  display: none;\n}\n/* Hairlines framing the centred home button. */\nbody[data-islands-ui] .isl-railBtn[data-rail-id='workspace']::before,\nbody[data-islands-ui] .isl-railBtn[data-rail-id='workspace']::after {\n  content: '';\n  position: absolute;\n  left: 50%;\n  width: 24px;\n  height: 1px;\n  margin-left: -12px;\n  background: var(--isl-border-soft);\n  pointer-events: none;\n}\nbody[data-islands-ui] .isl-railBtn[data-rail-id='workspace']::before { top: -6px; }\nbody[data-islands-ui] .isl-railBtn[data-rail-id='workspace']::after { bottom: -6px; }\n\n/* Cluster the rail icons just above the centred home button. Anchor the rail\n   by its bottom edge a little above the viewport middle (leaving room for the\n   home button + its hairlines), and cap its height to the space between the\n   top bar and that anchor. A short list hugs the middle; a long list scrolls\n   inside the rail instead of overflowing into the top bar. */\nbody[data-islands-ui] .isl-rail {\n  top: auto;\n  bottom: calc(50% + 40px);\n  max-height: calc(\n    50vh - var(--isl-chrome-top) - var(--isl-topbar-height) - 10px - 40px\n  );\n  gap: 4px;\n  padding: 2px 6px;\n  overflow-x: hidden;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n}\n/* Pull the glass-card + gear buttons up to sit right below the centred home\n   button, so every rail tile clusters around the middle instead of scattering\n   between the top and the very bottom. */\nbody[data-islands-ui] .isl-railSettings {\n  top: calc(50% + 40px + var(--isl-lower-offset, 42px));\n  bottom: auto;\n}\n\n/* 5. Glass Cards UI launcher, parked directly above the settings gear.\n   Both lower icons take their slot from --isl-lower-offset so hiding one\n   reflows the other into the vacated spot and dragging swaps their slots. */\nbody[data-islands-ui] .isl-glasscardBtn {\n  position: fixed;\n  left: calc(var(--isl-gap) + (var(--isl-rail-width) - 36px) / 2);\n  top: calc(50% + 40px + var(--isl-lower-offset, 0px));\n  z-index: 26;\n}\n/* If an update disc is also present, stack one tile lower so they never overlap. */\nbody[data-islands-ui]:has(.isl-updateButton) .isl-railSettings,\nbody[data-islands-ui]:has(.isl-updateButton) .isl-glasscardBtn {\n  top: calc(50% + 40px + 36px + var(--isl-update-gap) + var(--isl-lower-offset, 0px));\n}\nbody[data-islands-ui] .isl-railBtn[data-lower-id] {\n  touch-action: none;\n  cursor: grab;\n}\nbody[data-islands-ui] .isl-glasscardBtn.is-open {\n  background: var(--isl-active);\n  color: var(--isl-accent);\n}\n\n/* 6. Glass Cards UI popover — compact card matching the sidebar column width. */\nbody[data-islands-ui] .isl-glassPop {\n  position: fixed;\n  z-index: 90;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  width: 200px;\n  padding: 14px 14px 16px;\n  border: 1px solid var(--isl-border);\n  border-radius: var(--isl-radius-lg);\n  background: var(--isl-surface);\n  box-shadow: var(--isl-shadow-float);\n}\nbody[data-islands-ui] .isl-glassPopTitle {\n  font-size: 13px;\n  font-weight: 600;\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--isl-border-soft);\n  color: var(--dsw-alias-label-primary, inherit);\n}\nbody[data-islands-ui] .isl-glassPopRow {\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  gap: 8px;\n}\nbody[data-islands-ui] .isl-glassPopLabel {\n  font-size: 11px;\n  font-weight: 600;\n  letter-spacing: .04em;\n  color: var(--dsw-alias-label-secondary, #8a92a0);\n}\nbody[data-islands-ui] .isl-glassPop .isl-themeSegment { width: 100%; }\nbody[data-islands-ui] .isl-glassPop .isl-themeOption { flex: 1; min-width: 0; padding: 6px 8px; font-size: 12px; border-radius: 8px; }\n/* The swatch grid spans the panel exactly like the segmented control above it\n   and the colour field below it. A plain wrapping flex row left the chips\n   hugging the left edge with a dead strip on the right and a single orphan\n   chip on the third line, so the row never lined up with its neighbours. A\n   fixed six-column grid stretches every chip and pins both edges. */\nbody[data-islands-ui] .isl-glassPop .isl-palettePicker {\n  display: grid;\n  grid-template-columns: repeat(6, minmax(0, 1fr));\n  gap: 7px;\n  width: 100%;\n}\nbody[data-islands-ui] .isl-glassPop .isl-paletteChip { width: 100%; height: 24px; border-radius: 8px; }\n/* Thirteen palettes over six columns leaves one swatch alone on the last line.\n   Centring it on that line reads as deliberate instead of a clipped grid. */\nbody[data-islands-ui] .isl-glassPop .isl-paletteChip:nth-child(13) {\n  grid-column: 1 / -1;\n  justify-self: center;\n  width: calc((100% - 35px) / 6);\n}\n/* Custom accent picker row. */\nbody[data-islands-ui] .isl-glassPopColor {\n  position: relative;\n  display: flex;\n  align-items: center;\n  gap: 9px;\n  height: 34px;\n  padding: 0 10px;\n  border: 1px solid var(--isl-border);\n  border-radius: var(--isl-radius-sm);\n  background: var(--isl-surface-muted);\n  cursor: pointer;\n  overflow: hidden;\n}\nbody[data-islands-ui] .isl-glassPopColorDot {\n  width: 14px;\n  height: 14px;\n  border-radius: 50%;\n  box-shadow: inset 0 0 0 1px rgba(0,0,0,.12);\n  flex: none;\n}\nbody[data-islands-ui] .isl-glassPopColorValue {\n  font-size: 12px;\n  font-variant-numeric: tabular-nums;\n  color: var(--dsw-alias-label-secondary, inherit);\n}\nbody[data-islands-ui] .isl-glassPopColor input[type='color'] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  opacity: 0;\n  cursor: pointer;\n}\n\n/* 7. Unify the corner radius of every island corner. The centre conversation\n   island, the left workspace island and the right workbench panel all get the\n   exact same radius, so all four framed corners match the arrowed corners. */\nbody[data-islands-ui] [data-islands-part~='center-column'],\n[data-platform='darwin'] body[data-islands-ui] [data-islands-part~='center-column'],\nbody[data-islands-ui] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  border-radius: var(--isl-radius-lg) !important;\n}\n\n/* 8. Model / reasoning-effort popover: glass finish, soft entrance animation\n   and a decorative slider track when the current model exposes no levels.\n   The menu is portalled to <body>; target it by its stable aria-label so we\n   never depend on hashed CSS-module class names. */\n@keyframes islModelMenuIn {\n  from { opacity: 0; transform: translateY(10px) scale(.97); }\n  to   { opacity: 1; transform: translateY(0) scale(1); }\n}\nbody[data-islands-ui] > [aria-label*='推理等级'],\nbody[data-islands-ui] > [aria-label*='reasoning effort'] {\n  animation: islModelMenuIn .2s cubic-bezier(.2,.8,.2,1) both !important;\n}\nbody[data-islands-ui] > [aria-label*='推理等级'],\nbody[data-islands-ui] > [aria-label*='reasoning effort'] {\n  background: linear-gradient(135deg,\n    color-mix(in srgb, var(--isl-surface) 88%, white) 0%,\n    var(--isl-surface) 55%,\n    color-mix(in srgb, var(--isl-surface) 92%, var(--isl-accent)) 100%) !important;\n  -webkit-backdrop-filter: blur(18px) saturate(1.3);\n  backdrop-filter: blur(18px) saturate(1.3);\n  border: 1px solid var(--isl-border) !important;\n  border-radius: var(--isl-radius-lg) !important;\n  box-shadow: var(--isl-shadow-float), 0 12px 40px -12px rgba(0,0,0,.28) !important;\n  padding: 6px !important;\n}\n/* Decorative rheostat: a soft inset groove with an accent fill and a glossy\n   knob, shown only in the empty effort pane (the sole child of .scrollable).\n   Kept as pure decoration — the model exposes no levels to switch between. */\n@keyframes islKnobIn {\n  from { opacity: 0; transform: translateX(-8px) scale(.86); }\n  to   { opacity: 1; transform: translateX(0) scale(1); }\n}\nbody[data-islands-ui] > [aria-label*='推理等级'] .scrollable > div:only-child:not(:has(button)),\nbody[data-islands-ui] > [aria-label*='reasoning effort'] .scrollable > div:only-child:not(:has(button)) {\n  position: relative;\n  min-width: 218px;\n  padding: 18px 20px 32px !important;\n  text-align: center;\n  font-size: 12.5px;\n  line-height: 1.55;\n  letter-spacing: .01em;\n  color: var(--dsw-alias-label-secondary);\n}\nbody[data-islands-ui] > [aria-label*='推理等级'] .scrollable > div:only-child:not(:has(button))::before,\nbody[data-islands-ui] > [aria-label*='reasoning effort'] .scrollable > div:only-child:not(:has(button))::before {\n  content: '';\n  position: absolute; left: 20px; right: 20px; bottom: 15px; height: 5px;\n  border-radius: 99px;\n  background: linear-gradient(90deg,\n    color-mix(in srgb, var(--isl-accent) 88%, transparent) 0%,\n    color-mix(in srgb, var(--isl-accent) 52%, transparent) 34%,\n    transparent 34%,\n    transparent 100%),\n    var(--isl-surface-sunken);\n  box-shadow:\n    inset 0 1px 2px rgba(0,0,0,.16),\n    0 0 0 1px var(--isl-border-soft);\n}\nbody[data-islands-ui] > [aria-label*='推理等级'] .scrollable > div:only-child:not(:has(button))::after,\nbody[data-islands-ui] > [aria-label*='reasoning effort'] .scrollable > div:only-child:not(:has(button))::after {\n  content: '';\n  position: absolute; bottom: 9px;\n  left: calc(20px + (100% - 40px) * .34 - 8px);\n  width: 16px; height: 16px; border-radius: 50%;\n  background: radial-gradient(circle at 34% 28%,\n    color-mix(in srgb, white 92%, var(--isl-surface)) 0%,\n    var(--isl-surface) 62%);\n  border: 2px solid var(--isl-accent);\n  box-shadow:\n    0 2px 6px rgba(0,0,0,.22),\n    0 0 0 4px color-mix(in srgb, var(--isl-accent) 14%, transparent);\n  animation: islKnobIn .28s cubic-bezier(.2,.8,.2,1) .06s both;\n}\n\n/* Rows inside the popover: island rounding and an accent tick on hover, so\n   the popover reads as part of the skin rather than a stock menu. */\nbody[data-islands-ui] > [aria-label*='推理等级'] button,\nbody[data-islands-ui] > [aria-label*='reasoning effort'] button {\n  border-radius: calc(var(--isl-radius-lg) - 6px) !important;\n  transition: background .12s ease, color .12s ease;\n}\n\nbody[data-islands-ui] > [aria-label*='推理等级'] button:hover:not(:disabled),\nbody[data-islands-ui] > [aria-label*='reasoning effort'] button:hover:not(:disabled) {\n  background: color-mix(in srgb, var(--isl-accent) 10%, transparent) !important;\n}\n\n/* 10. Accent-following rail glyphs. The house launcher always wears the\n      active palette accent; every other rail button adopts it while pressed\n      (its is-active state) or hovered. --isl-accent is set both by the accent\n      picker and by choosePalette, so colours track whichever palette is live. */\nbody[data-islands-ui] .isl-railBtn[data-rail-id='workspace'] {\n  color: var(--isl-accent) !important;\n}\nbody[data-islands-ui] .isl-railBtn.is-active {\n  color: var(--isl-accent) !important;\n}\nbody[data-islands-ui] .isl-railBtn:hover {\n  color: var(--isl-accent) !important;\n}\n\n/* 11. Hide the bottom-left account avatar — the user finds it useless. Purely\n      visual: the account DOM stays mounted, so nothing in the host breaks. */\nbody[data-islands-ui] [data-islands-part~='account-root'],\nbody[data-islands-ui] [data-islands-part~='account-anchor'],\nbody[data-islands-ui] [data-islands-part~='foot-area'] [data-signed-out] {\n  display: none !important;\n}\n\n/* 12. Grid-of-cards layout for the settings page. The page becomes a two\n      column grid; each preference row is one tile, while the heading, meta\n      line, compatibility banner and forced notice span the full width. */\nbody[data-islands-ui] .isl-settingsPage {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 12px;\n  align-content: start;\n}\nbody[data-islands-ui] .isl-settingsPage > :not(.isl-prefRow) {\n  grid-column: 1 / -1;\n}\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow {\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  align-items: stretch;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 132px;\n  margin: 0;\n  padding: 14px 16px;\n  border: 1px solid var(--isl-border);\n  border-radius: var(--isl-radius-md);\n  background: var(--isl-surface-muted);\n  box-shadow: var(--isl-shadow-float);\n  transition:\n    background-color 0.14s var(--ds-ease-in-out),\n    border-color 0.14s var(--ds-ease-in-out);\n}\n/* The copy block grows to absorb uneven card heights, which pins every\n   control row to the same bottom line across a grid row. The description\n   itself flexes so titles on the same row stay horizontally aligned. */\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow > :first-child {\n  flex: 1 1 auto;\n  min-height: 0;\n}\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow > .isl-prefText {\n  display: flex;\n  flex-direction: column;\n}\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow .isl-prefDesc {\n  flex: 1 1 auto;\n}\n/* Controls never compress; they rest at the card bottom. */\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow > :not(:first-child) {\n  flex: none;\n}\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow:hover {\n  background: var(--isl-surface);\n  border-color: var(--isl-accent);\n}\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow:last-child {\n  border-bottom: 1px solid var(--isl-border);\n}\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow:hover:last-child {\n  border-bottom-color: var(--isl-accent);\n}\n/* Narrow viewports fall back to a single column so tiles never crush. */\n@media (max-width: 560px) {\n  body[data-islands-ui] .isl-settingsPage {\n    grid-template-columns: 1fr;\n  }\n}\n\n/* 13. Make the accent card's swatches match the palette card exactly: same\n      rounded-square shape, same 2px transparent ring, same selected border.\n      Both cards now show the same 13 scheme colors in the same form. */\nbody[data-islands-ui] .isl-accentPicker .isl-accentSwatch,\nbody[data-islands-ui] .isl-accentPicker .isl-accentCustom {\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  border: 2px solid transparent;\n  box-shadow: inset 0 0 0 1px var(--isl-border);\n}\nbody[data-islands-ui] .isl-accentPicker .isl-accentSwatch.is-selected {\n  border-color: var(--isl-accent);\n  box-shadow: inset 0 0 0 1px var(--isl-border);\n}\n\n/* 14. Stretch the light/dark/auto segment across the full card width in the\n       settings grid, with the three options sharing it evenly. */\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow > .isl-themeSegment {\n  width: 100%;\n  box-sizing: border-box;\n}\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow > .isl-themeSegment .isl-themeOption {\n  flex: 1 1 0;\n  min-width: 0;\n}\n\n/* 15. Keep the two colour cards visually identical: the Global palette card\n       now carries the same custom-colour chip as the Accent card, and both\n       swatch grids align to the right edge so the rows wrap in lockstep. */\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow .isl-palettePicker {\n  justify-content: flex-end;\n}\nbody[data-islands-ui] .isl-settingsPage > .isl-prefRow .isl-palettePicker .isl-accentCustom {\n  width: 24px;\n  height: 24px;\n  border-radius: 8px;\n  border: 2px solid transparent;\n  box-shadow: inset 0 0 0 1px var(--isl-border);\n  flex: none;\n}\n\n/* 16. Glass panels — optional material, gated behind body[data-islands-glass]\n       so the settings page can switch between the original opaque cards and\n       frosted glass. When the attribute is absent this whole section is inert\n       and the skin renders exactly as it did before. For glass to read as\n       glass there must be colour behind the panel, so the canvas carries a\n       soft ambient wash built from the active accent; the seven gradient\n       palettes already paint their own colour there and take over by\n       specificity. */\nbody[data-islands-ui][data-islands-glass] {\n  --isl-glass-surface: rgba(255, 255, 255, 0.58);\n  --isl-glass-surface-strong: rgba(255, 255, 255, 0.74);\n  --isl-glass-blur: blur(26px) saturate(180%);\n  --isl-glass-rim: rgba(255, 255, 255, 0.62);\n  /* Islands get a much fainter edge than the sheets resting on them. Two of\n     them face each other across a 5px gap, so a rim bright enough to read as\n     a glass lip on a card reads as a hard grey line down the whole column\n     when it runs the full height of a panel. Volume comes from the sheen and\n     the accent wash instead; the edge only stops the fill from fraying. */\n  --isl-glass-edge: rgba(255, 255, 255, 0.22);\n  --isl-glass-sheen: inset 0 1px 0 rgba(255, 255, 255, 0.72);\n  /* Islands stand 5px apart, so a wide soft shadow bleeds into the gap from\n     both sides and reads as a grey line; under a bottom corner the two\n     penumbras meet and read as a dirty smudge on the rounded edge. The island\n     shadow is therefore shallow and short-throw. Sheets resting *on* an\n     island get their own, slightly tighter step. Only popovers that float\n     over arbitrary content keep the long --isl-shadow-float. */\n  --isl-glass-island-shadow:\n    0 1px 2px -1px rgba(17, 24, 39, 0.07), 0 6px 14px -11px rgba(17, 24, 39, 0.16);\n  --isl-glass-sheet-shadow:\n    0 1px 1px -1px rgba(17, 24, 39, 0.08), 0 4px 10px -8px rgba(17, 24, 39, 0.14);\n  /* The wash has to be uniform left-to-right. A corner-placed radial puts the\n     strongest accent tint directly behind whichever island happens to sit in\n     that corner, so the sidebar refracted a blue-white while the workbench,\n     forty percent of the width away, refracted a warm cream — three panels of\n     the same material reading as three different materials. Two full-width\n     vertical glows tint every column equally at the same height, so the only\n     thing that varies between islands is the canvas gradient underneath, which\n     is exactly the variation glass is supposed to reveal. */\n  --isl-glass-wash:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 15%, transparent) 0%, transparent 44%),\n    linear-gradient(0deg, color-mix(in srgb, var(--isl-accent) 9%, transparent) 0%, transparent 38%);\n  /* The reasoning rheostat is cut from the same material as the panels, so it\n     is described in tokens rather than fixed colours. Classic mode never\n     defines these, which is what lets every rule below fall back to the flat\n     fill; the dark block redefines them, so the switch is automatic in all\n     four combinations of material and theme. */\n  --isl-glass-rail: rgba(255, 255, 255, 0.34);\n\n  --isl-glass-rail-fill: color-mix(in srgb, var(--isl-accent) 42%, #ffffff);\n  --isl-glass-rail-fill-2: var(--isl-accent);\n  --isl-glass-rail-edge:\n    inset 0 0 0 1px rgba(17, 24, 39, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.34);\n\n  --isl-glass-rail-halo: rgba(17, 24, 39, 0.10);\n  --isl-glass-thumb: rgba(255, 255, 255, 0.97);\n  --isl-glass-thumb-shadow:\n    0 0 0 3px color-mix(in srgb, var(--isl-accent) 15%, transparent),\n    0 0 0 4px rgba(255, 255, 255, 0.70),\n    0 1px 4px rgba(17, 24, 39, 0.20);\n}\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme] {  --isl-glass-blur: blur(28px) saturate(160%);\n  --isl-glass-rim: rgba(255, 255, 255, 0.11);\n  --isl-glass-edge: rgba(255, 255, 255, 0.04);\n  --isl-glass-sheen: inset 0 1px 0 rgba(255, 255, 255, 0.09);\n  --isl-glass-island-shadow:\n    0 1px 2px -1px rgba(0, 0, 0, 0.4), 0 6px 14px -11px rgba(0, 0, 0, 0.55);\n  --isl-glass-sheet-shadow:\n    0 1px 1px -1px rgba(0, 0, 0, 0.45), 0 4px 10px -8px rgba(0, 0, 0, 0.5);\n  --isl-glass-wash:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 20%, transparent) 0%, transparent 44%),\n    linear-gradient(0deg, color-mix(in srgb, var(--isl-accent) 12%, transparent) 0%, transparent 38%);\n  --isl-glass-rail: rgba(255, 255, 255, 0.09);\n\n  --isl-glass-rail-fill: color-mix(in srgb, var(--isl-accent) 60%, #ffffff);\n  --isl-glass-rail-fill-2: var(--isl-accent);\n  --isl-glass-rail-edge:\n    inset 0 0 0 1px rgba(0, 0, 0, 0.30), inset 0 1px 0 rgba(255, 255, 255, 0.07);\n\n  --isl-glass-rail-halo: rgba(0, 0, 0, 0.35);\n  --isl-glass-thumb: rgba(255, 255, 255, 0.94);\n  --isl-glass-thumb-shadow:\n    0 0 0 3px color-mix(in srgb, var(--isl-accent) 20%, transparent),\n    0 0 0 4px rgba(255, 255, 255, 0.18),\n    0 1px 4px rgba(0, 0, 0, 0.45);\n}\n\n/* Nested surfaces inside the glass material. Search fields, inline cards, list\n   rows and settings cards paint themselves with the host's opaque layer\n   tokens, and those point straight at --isl-surface. Stacked on a translucent\n   island an opaque fill reads as a white slab dropped on the glass: it hides\n   the palette behind it and never blends. Re-pointing the tokens at a\n   translucent mix of the very same surface colour fixes every nested surface\n   at once and keeps the palette hue, because the mix is built from the\n   palette-tinted surface rather than from pure white.\n\n   Applied at the body level on purpose. Nesting depth varies (the market, the\n   settings page and the fullscreen views all mount at different depths), and\n   every portalled surface is already painted as its own sheet of glass by the\n   rules above, so a translucent child reads as more glass rather than as a\n   leak. Nothing here runs unless the glass material is the active one. */\nbody[data-islands-ui][data-islands-glass] {\n  --isl-fill-soft: color-mix(in srgb, var(--isl-surface) 42%, transparent);\n  --isl-fill-mid: color-mix(in srgb, var(--isl-surface) 58%, transparent);\n  --isl-fill-strong: color-mix(in srgb, var(--isl-surface) 72%, transparent);\n  --isl-fill-muted: color-mix(in srgb, var(--isl-surface-muted) 58%, transparent);\n  --dsw-alias-bg-layer-1: var(--isl-fill-soft);\n  --dsw-alias-bg-layer-2: var(--isl-fill-mid);\n  --dsw-alias-bg-layer-3: var(--isl-fill-muted);\n  --dsw-alias-bg-overlay: var(--isl-fill-strong);\n  --dsw-specific-input-major: var(--isl-fill-soft);\n  --dsw-specific-selector: var(--isl-fill-muted);\n  --dsw-specific-tip: var(--isl-fill-muted);\n  --dsw-specific-bubble: var(--isl-fill-mid);\n  --dsw-specific-sidebar-fill: var(--isl-fill-mid);\n  --dsw-specific-sidebar-nav-item-active: var(--isl-fill-muted);\n  --dsw-alias-bg-module-platform: var(--isl-fill-muted);\n  --dsw-alias-bg-multi-select: var(--isl-fill-muted);\n  --dsw-alias-button-elevated-fill: var(--isl-fill-mid);\n  --dsw-alias-button-floating-fill: var(--isl-fill-strong);\n  --dsw-alias-button-floating-hover: var(--isl-fill-mid);\n  --dsw-alias-settings-card-fill: var(--isl-fill-muted);\n  --dsw-alias-menu-group-header-fill: var(--isl-fill-muted);\n  --dsw-alias-markdown-code-block: var(--isl-fill-muted);\n  --dsw-alias-markdown-code-block-banner: var(--isl-fill-muted);\n  --dsw-alias-markdown-inline-code: var(--isl-fill-muted);\n  --dsw-alias-markdown-tag: var(--isl-fill-muted);\n}\n\n/* A bare textarea sits directly on the island and would otherwise keep the\n   opaque fill; the composer already rests on its own sheet of glass and keeps\n   the transparent one. */\nbody[data-islands-ui][data-islands-glass] textarea:not([data-composer-input]) {\n  background-color: var(--isl-fill-soft, transparent);\n}\n\n/* Portalled popovers float over arbitrary content, not over an island, so they\n   keep the solid surface. This only restores the token inside their own\n   subtree; a popover with its own glass background still wins. */\nbody[data-islands-ui][data-islands-glass] :is(\n  [data-menu-material],\n  [role='dialog'],\n  [role='alertdialog'],\n  [role='tooltip'],\n  [role='listbox']\n) {\n  --dsw-alias-bg-layer-1: var(--isl-surface);\n  --dsw-alias-bg-layer-2: var(--isl-surface);\n  --dsw-alias-bg-overlay: var(--isl-surface);\n}\n\n/* The slash-command panel is a host `MenuSurface`: its `.material` child is\n   painted by `--dsw-menu-surface-fill`, NOT by the alias tokens above — that\n   token ships translucent (0.7 light / 0.64 dark) and relies on a heavy\n   backdrop blur to hide page content. Once the glass skin lowers the blur,\n   the conversation text bleeds straight through the command panel. Paint the\n   material opaque and tie it to the island surface so it follows the palette. */\nbody[data-islands-ui][data-islands-glass] [data-menu-material] {\n  --dsw-menu-surface-fill: var(--isl-surface);\n}\n\n/* Ambient wash under the islands. `background-image` only, so the solid or\n   gradient canvas colour set earlier stays intact underneath. */\nbody[data-islands-ui][data-islands-glass] [data-islands-part~='layout-frame'] {\n  background-image: var(--isl-glass-wash);\n}\n\n/* The eye-comfort default paints a flat, single-colour canvas, so a\n   translucent island has nothing behind it to refract: the blur has no detail\n   to blur and the glass reads as an opaque white slab — the material looks\n   'gone' even though every glass rule is active. Every named palette already\n   paints its own angled gradient on the frame; the default should too. Lay a\n   soft warm gradient under the glass for the default palette in both themes,\n   with the accent wash on top. Named palettes carry [data-islands-palette] and\n   keep their own gradients untouched. */\nbody[data-islands-ui][data-islands-glass]:not([data-ds-dark-theme]):not([data-islands-palette]) [data-islands-part~='layout-frame'] {\n  background-image:\n    var(--isl-glass-wash),\n    linear-gradient(135deg, #e3e8f1 0%, #f3f6fb 47%, #e6ecf3 100%);\n}\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not([data-islands-palette]) [data-islands-part~='layout-frame'] {\n  background-image:\n    var(--isl-glass-wash),\n    linear-gradient(135deg, #12151b 0%, #1d222b 52%, #13171e 100%);\n}\n\n/* The expanded sidebar paints its island on `sidebar-root::after` with\n   z-index:-1, so that root must be a stacking context or the island would drop\n   behind the frame's own canvas background. The base sheet therefore sets\n   `isolation: isolate` there — and in Chromium an isolated group is a backdrop\n   root. The pseudo-element's backdrop-filter then samples that empty group\n   instead of the canvas: the blur silently has nothing to work on, and the\n   sidebar reads as painted paper while the centre column, which has no isolated\n   ancestor, reads as real glass. A positioned box with z-index 0 keeps the\n   stacking context (the island still paints above the frame background)\n   without turning the subtree into a backdrop root. */\nbody[data-islands-ui][data-islands-glass] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed']) {\n  isolation: auto;\n  z-index: 0;\n}\n\n/* Every host surface that paints its own opaque layer *inside* an island is a\n   slab dropped on glass. The dockkit tab host is the one that covers a whole\n   panel: `[class*='tabHost']` and `[data-dockkit-empty]` fill themselves with\n   `--dsw-alias-bg-base`, which this skin maps to `--isl-surface`. On the right\n   workbench that child is the entire pane, so the island underneath is\n   invisible and the panel reads as flat paint at --isl-surface. Re-point those\n   fills at transparent inside the islands and let the island's own glass show\n   through; content sits above it either way. */\n/* Only docked panes sit over an island that supplies their glass. A fullscreen\n   pane owns the window and has no island underneath: keep its native tabHost\n   fill opaque so the welcome screen cannot show through it. */\nbody[data-islands-ui][data-islands-glass] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']) [class*='tabHost'],\nbody[data-islands-ui][data-islands-glass] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']) [data-dockkit-empty],\nbody[data-islands-ui][data-islands-glass] [data-islands-part~='center-column'] [class*='tabHost'],\nbody[data-islands-ui][data-islands-glass] [data-islands-part~='center-column'] [data-dockkit-empty] {\n  background: transparent !important;\n}\n\n/* Dark glass needs a contrast step of its own: rgba(30,34,41,.62) over a\n   #181D22 canvas lands on #1C1E20, three levels off the canvas, so the panel\n   disappears into it and the material reads as absent. Lighten the fill and add\n   a hair of white so the panel sits visibly *above* the canvas, the way the\n   light theme's 58% white does. */\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme] {\n  --isl-glass-surface: rgba(52, 58, 67, 0.55);\n  --isl-glass-surface-strong: rgba(62, 69, 79, 0.72);\n}\n\n/* The islands themselves. */\nbody[data-islands-ui][data-islands-glass] [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  /* Flat alpha plus the canvas gradient is what makes the material read: the\n     frame carries the accent wash and the palette gradient, the panel blurs and\n     lightens it, and the seam between two islands stays a thin gap of pure\n     canvas. Keep the fill translucent — an opaque fill would hide the wash. */\n  background: var(--isl-glass-surface) !important;\n  border-color: var(--isl-glass-edge) !important;\n  box-shadow: var(--isl-glass-island-shadow), var(--isl-glass-sheen) !important;\n  backdrop-filter: var(--isl-glass-blur) !important;\n  -webkit-backdrop-filter: var(--isl-glass-blur) !important;\n}\n\n/* The docking kit separates its leftmost tab column from whatever sits beside it\n   with a 0.5px hairline: `[data-dockkit-host='dock'][data-dockkit-column='0'] >\n   [class*='tabHost'] { border-left: .5px solid var(--dsw-alias-border-l4) }`.\n   That is meant to mark a split between two panes of one panel. On the right\n   workbench column the panel *is* a single pane, so the hairline lands one pixel\n   inside the island's own rounded edge and runs the full height at full token\n   strength (a 0.5px border snaps to one device pixel at 1x) — which is what reads\n   as a hard grey line down the left side of the workbench, separate from the\n   island border and untouched by any shadow tuning. The island's own edge already\n   draws that boundary, so the redundant hairline goes. */\nbody[data-islands-ui] [data-dockkit-host='dock'][data-dockkit-column='0'] > [class*='tabHost'],\nbody[data-islands-ui] [data-dockkit-host='dock'][data-dockkit-column='0'] > [class*='tabHost']:not([class*='float']) {\n  border-left-color: transparent !important;\n}\n\n/* The composer reads as a second sheet of glass resting on the island. */\nbody[data-islands-ui][data-islands-glass] [data-composer-card] {\n  background: var(--isl-glass-surface-strong) !important;\n  border-color: var(--isl-glass-rim) !important;\n  box-shadow: var(--isl-glass-sheet-shadow), var(--isl-glass-sheen) !important;\n  backdrop-filter: var(--isl-glass-blur) !important;\n  -webkit-backdrop-filter: var(--isl-glass-blur) !important;\n}\n\n/* The plugin popover matches the new material. */\nbody[data-islands-ui][data-islands-glass] .isl-glassPop {\n  background: var(--isl-glass-surface-strong) !important;\n  border-color: var(--isl-glass-rim) !important;\n  backdrop-filter: var(--isl-glass-blur) !important;\n  -webkit-backdrop-filter: var(--isl-glass-blur) !important;\n}\n\n/* 17. Foreign surfaces rendered by other plugins.\n\n   Third-party panels are appended to the body and paint themselves with the\n   host's own --dsw-alias-* tokens. Those tokens are re-pointed at the island\n   scale, so such a panel inherits the right *colours* but never the island\n   *material*: no glass, no island rounding. The bottom workbench\n   (dsh-better-sidebar) is the one that shows up here, so it is mapped onto\n   the skin explicitly. Class names come from a CSS module and carry a build\n   hash, so only the stable attribute and the semantic name suffix are used. */\nbody[data-islands-ui] [data-dsh-bottom-panel] {\n  border-top-color: var(--isl-border-soft) !important;\n}\n\n/* The launcher cards on an empty pane read as islands instead of pills. */\nbody[data-islands-ui] [data-dsh-pane] [class*='paneCard'] {\n  border: 1px solid var(--isl-border-soft);\n  border-radius: var(--isl-radius-lg);\n  background: var(--isl-surface);\n  color: var(--dsw-alias-label-primary);\n}\n\nbody[data-islands-ui] [data-dsh-pane] [class*='paneCard']:hover:not(:disabled) {\n  background: var(--isl-hover);\n  border-color: var(--isl-border);\n}\n\n/* Glass material reaches the workbench and its cards too. */\nbody[data-islands-ui][data-islands-glass] [data-dsh-bottom-panel] {\n  background: var(--isl-glass-surface) !important;\n  border-top-color: var(--isl-glass-rim) !important;\n  backdrop-filter: var(--isl-glass-blur) !important;\n  -webkit-backdrop-filter: var(--isl-glass-blur) !important;\n}\n\nbody[data-islands-ui][data-islands-glass] [data-dsh-pane] [class*='paneCard'] {\n  background: var(--isl-glass-surface-strong);\n  border-color: var(--isl-glass-rim);\n  box-shadow: var(--isl-glass-sheet-shadow), var(--isl-glass-sheen);\n  backdrop-filter: var(--isl-glass-blur);\n  -webkit-backdrop-filter: var(--isl-glass-blur);\n}\n\nbody[data-islands-ui][data-islands-glass] [data-dsh-pane] [class*='paneCard']:hover:not(:disabled) {\n  background: var(--isl-glass-surface-strong);\n  border-color: var(--isl-accent);\n}\n\nbody[data-islands-ui][data-islands-glass] [data-dsh-bottom-panel] [class*='tabBar'] {\n  border-bottom-color: var(--isl-glass-rim);\n}\n\n/* The right start page draws its cards with a second component, so the\n   workbench rules above never reach it and the two grids drift apart in\n   radius, border and material. Both are pinned to the same island tokens\n   here so the two surfaces read as one skin. */\nbody[data-islands-ui] [data-sidebar-right-guide-entry] {\n  border: 1px solid var(--isl-border-soft);\n  border-radius: var(--isl-radius-lg);\n  background: var(--isl-surface);\n}\n\nbody[data-islands-ui] [data-sidebar-right-guide-entry]:hover {\n  background: var(--isl-hover);\n  border-color: var(--isl-border);\n}\n\n/* The More card keeps its dashed edge but takes the same fill. */\nbody[data-islands-ui] [data-guide-more] {\n  border-radius: var(--isl-radius-lg);\n  background: var(--isl-surface);\n}\n\nbody[data-islands-ui] [data-guide-more]:hover {\n  background: var(--isl-hover);\n  border-color: var(--isl-border);\n}\n\nbody[data-islands-ui][data-islands-glass] [data-sidebar-right-guide-entry],\nbody[data-islands-ui][data-islands-glass] [data-guide-more] {\n  background: var(--isl-glass-surface-strong);\n  border-color: var(--isl-glass-rim);\n  box-shadow: var(--isl-glass-sheet-shadow), var(--isl-glass-sheen);\n  backdrop-filter: var(--isl-glass-blur);\n  -webkit-backdrop-filter: var(--isl-glass-blur);\n}\n\nbody[data-islands-ui][data-islands-glass] [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui][data-islands-glass] [data-guide-more]:hover {\n  background: var(--isl-glass-surface-strong);\n  border-color: var(--isl-accent);\n}\n\n/* The height drag paints a full-width tinted band on the strip while the\n   pointer is down, which reads as a dark bar across the panel edge once the\n   panel is translucent. The hit area stays; the feedback becomes an accent\n   grabber instead. A glass pane also drops its blur during the drag, because\n   a backdrop-filtered element that is being resized samples outside its own\n   box and seams black along the moving edge. */\nbody[data-islands-ui] [data-dsh-bottom-panel] [class*='bottomResize'] {\n  background: transparent !important;\n}\n\nbody[data-islands-ui] [data-dsh-bottom-panel] [class*='bottomResize']::after {\n  content: '';\n  position: absolute;\n  top: 3px;\n  left: 50%;\n  width: 36px;\n  height: 2px;\n  margin-left: -18px;\n  border-radius: 1px;\n  background: var(--isl-border);\n  opacity: 0;\n  transition: opacity 0.12s ease, background 0.12s ease;\n  pointer-events: none;\n}\n\nbody[data-islands-ui] [data-dsh-bottom-panel] [class*='bottomResize']:hover::after,\nbody[data-islands-ui] [data-dsh-bottom-panel] [class*='bottomResizeActive']::after {\n  opacity: 1;\n  background: var(--isl-accent);\n}\n\nbody[data-islands-ui][data-islands-glass] [data-dsh-bottom-panel][data-dragging] {\n  background: var(--isl-glass-surface-strong) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n\nbody[data-islands-ui] .isl-effortSliderWrap { order: 3; margin: 2px 0 0; }\n/* The track is a rail: accent from the left edge to the thumb centre, the\n   punched track after it. --isl-ratio is written by the component, and with an\n   18px thumb the centre sits at 9px + (100% - 18px) * ratio.\n\n   In classic mode the rail is a neutral tint and the fill is the raw accent —\n   the original flat look. Glass mode only redefines the --isl-glass-rail*\n   tokens, so the same rule turns the rail into a translucent strip with a lit\n   top edge and softens the fill, without a second copy of the rule and with no\n   chance of the two drifting apart. Dark glass redefines them again. */\nbody[data-islands-ui] .isl-effortSlider::-webkit-slider-runnable-track {\n  height: 18px;\n  border-radius: 999px;\n  background-color: var(--isl-glass-rail, transparent);\n  box-shadow:\n    var(--isl-glass-rail-edge, none),\n    0 2px 7px -4px var(--isl-glass-rail-halo, transparent);\n  background-image: linear-gradient(90deg,\n    var(--isl-glass-rail-fill,\n      color-mix(in srgb, var(--isl-accent) 44%, #ffffff)) 0,\n    var(--isl-glass-rail-fill-2, var(--isl-accent)) 100%);\n}\n\nbody[data-islands-ui] .isl-effortSlider::-webkit-slider-thumb {\n  box-sizing: border-box;\n  width: 20px;\n  height: 20px;\n  margin-top: -1px;\n  border: 0;\n  border-radius: 50%;\n  background: var(--isl-glass-thumb, var(--isl-accent));\n  box-shadow: var(--isl-glass-thumb-shadow,\n    0 1px 4px rgba(17,24,39,.22),\n    0 0 0 3px color-mix(in srgb, var(--isl-accent) 20%, transparent));\n}\n/* ---- 18. The shipped model popup reads as the same card ----\n   Our own picker is opt-in, so the default menu is the native MenuSurface one.\n   It is not a second-class citizen: same card, same rhythm. Its inline style\n   carries --dsh-model-anchor, which scopes these rules to this popup only —\n   ordinary context menus keep their own compact shape. */\n\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] :is([role='menuitem'], [role='menuitemcheckbox'], [role='menuitemradio']) {\n  min-height: 30px;\n  margin-bottom: 3px;\n  padding-left: 11px;\n  padding-right: 11px;\n  border-radius: 999px !important;\n  background: var(--isl-surface-muted);\n  transition: background-color 120ms ease;\n}\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] :is([role='menuitem'], [role='menuitemcheckbox'], [role='menuitemradio']):last-child {\n  margin-bottom: 0;\n}\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] :is([role='menuitem'], [role='menuitemcheckbox'], [role='menuitemradio']):hover {\n  background: color-mix(in srgb, var(--isl-accent) 12%, var(--isl-surface-muted));\n}\n\n/* The two control rows are one sentence each: '模型 DeepSeek-V4.1-Flash'.\n   Left-aligning the value and letting it follow the label shortens the line and\n   removes the odd floating gap; the badge stops being squeezed into the\n   ellipsis box and the chevron alone takes the right edge. */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [class*='cellLabel'] {\n  color: var(--dsw-alias-label-tertiary);\n  font-weight: 400;\n}\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [class*='cellValue'] {\n  flex: 0 1 auto;\n  text-align: left;\n  color: var(--dsw-alias-label-secondary);\n  font-weight: 400;\n  font-variant-numeric: tabular-nums;\n  letter-spacing: -0.005em;\n}\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [class*='cellChevron'] {\n  flex: none;\n  margin-left: auto;\n  color: var(--dsw-alias-label-caption);\n}\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [class*='badgedName'] {\n  min-width: 0;\n  overflow: visible;\n}\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [class*='badge'] {\n  flex: none;\n  margin-left: 1px;\n}\n\n/* ---- 19. The shipped popup gets the same reasoning rheostat ----\n   Our own card is opt-in, but the reasoning gesture should not be: the slider\n   is injected into the popup's own options slot, so the styles below dress a\n   node that lives inside the host menu rather than inside our card. Sizes are\n   one notch under the card's so the popup keeps its 32px row rhythm. */\nbody[data-islands-ui] .isl-nativeEffort {\n  margin: 0 8px 6px;\n}\n\nbody[data-islands-ui] .isl-nativeEffort .isl-effortSliderWrap {\n  order: 0;\n  margin: 6px 0 2px;\n}\n\nbody[data-islands-ui] .isl-nativeEffort .isl-effortSlider {\n  height: 24px;\n}\n\n/* Same rail, one size down. It reads the same glass tokens as the card, so the\n   material and the theme switch together instead of being pinned here. */\nbody[data-islands-ui] .isl-nativeEffort .isl-effortSlider::-webkit-slider-runnable-track {\n  height: 15px;\n  border-radius: 999px;\n  background-color: var(--isl-glass-rail, transparent);\n  box-shadow:\n    var(--isl-glass-rail-edge, none),\n    0 2px 7px -4px var(--isl-glass-rail-halo, transparent);\n  background-image: linear-gradient(90deg,\n    var(--isl-glass-rail-fill,\n      color-mix(in srgb, var(--isl-accent) 44%, #ffffff)) 0,\n    var(--isl-glass-rail-fill-2, var(--isl-accent)) 100%);\n}\n\nbody[data-islands-ui] .isl-nativeEffort .isl-effortSlider::-webkit-slider-thumb {\n  box-sizing: border-box;\n  border: 0;\n  border-radius: 50%;\n  width: 18px;\n  height: 18px;\n  margin-top: -1.5px;\n  background: var(--isl-glass-thumb, var(--isl-accent));\n  box-shadow: var(--isl-glass-thumb-shadow,\n    0 1px 3px rgba(17,24,39,.2),\n    0 0 0 3px color-mix(in srgb, var(--isl-accent) 18%, transparent));\n}\n\nbody[data-islands-ui] .isl-nativeEffort .isl-effortSlider:disabled {\n  cursor: default;\n  opacity: 0.55;\n}\n\nbody[data-islands-ui] .isl-nativeEffortError {\n  margin: 4px 0 0;\n  color: var(--dsw-alias-state-error-primary);\n  font-size: 11px;\n  line-height: 16px;\n}\n\n/* ---- 20. The caret answers to the accent directly ----\n   The composer caret reached the accent only through the host's business\n   token, so any theme or palette rule that re-pointed that token took the\n   caret with it — and every other editable field had no rule of its own.\n   Read the accent variable itself, in every editable element, and keep the\n   transparent states last: they hide the native caret while the smooth\n   overlay paints one in its place. */\nbody[data-islands-ui] :is(\n  input:not([type='checkbox'], [type='radio'], [type='range'], [type='file'], [type='color'], [type='button'], [type='submit'], [type='reset']),\n  textarea,\n  [contenteditable='true'],\n  [contenteditable='plaintext-only'],\n  [contenteditable='']\n) {\n  caret-color: var(--isl-accent, #4176e6);\n}\n\nbody[data-islands-ui][data-islands-smooth-caret] [data-composer-input][data-islands-caret-active],\nbody[data-islands-ui] [data-composer-input][data-composer-chip-selected] {\n  caret-color: transparent;\n}\n\nbody[data-islands-ui][data-islands-smooth-caret] [data-composer-input][data-composer-composing]:not([data-composer-chip-selected]) {\n  caret-color: var(--isl-accent, #4176e6);\n}\n\n/* The smooth overlay paints its own bar; read the accent there too, so the\n   painted caret and every native caret above always agree. */\nbody[data-islands-ui] .isl-caret {\n  background: var(--isl-accent, #4176e6);\n}\n\n/* ---- 21. The shipped model popup becomes a floating card ----\n   原生弹窗本来是贴着输入框的一条紧凑列表。这里把它抬成一张独立的悬浮\n   卡片：更宽的版面、更大的圆角、明确的投影；模型行从单行变成\n   '名称 + 一行说明' 的两行结构。行内文字由 conversation.input.model.label\n   槽位渲染，规则只负责排版，不负责内容。 */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] {\n  width: 300px !important;\n  max-width: calc(100vw - 24px) !important;\n  padding: 7px !important;\n  border-radius: 16px !important;}\n\n/* 卡片底色由 MenuSurface 的 material 层绘制；给它玻璃材质，卡片才是真的\n   浮在页面之上，而不是画在页面上的一块色。 */\n\n/* 分组标题：「DeepSeek 账号」 */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [class*='heading'] {\n  padding: 7px 10px 3px !important;\n  font-size: 11px !important;\n  font-weight: 500 !important;\n  letter-spacing: 0.01em;\n  color: var(--dsw-alias-label-tertiary) !important;\n}\n\n/* 模型行：两行结构需要更高的行，行与行之间也要留出呼吸。 */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'] {\n  min-height: 46px;\n  padding: 7px 10px !important;\n  border-radius: 11px !important;\n  align-items: center !important;\n  background: transparent !important;\n}\n\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [class*='optionCopy'] {\n  gap: 1px;\n  justify-content: center;\n  align-self: center;\n}\n\n/* 选中标记跟着强调色走，和输入框里的光标、发送按钮是同一个颜色。 */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'] [class*='check'] {\n  align-self: center;\n  color: var(--isl-accent, #4176e6) !important;\n}\n\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'] [class*='check'] svg {\n  width: 15px;\n  height: 15px;\n}\n\n/* 两行文字的排版。名称一行，说明一行；说明永远单行省略，行高固定，\n   所以菜单高度可预测，不会因为某个模型的说明太长而抖。 */\n\n/* 宿主的 modelName 是单行省略容器（white-space:nowrap + overflow:hidden），\n   两行结构会被它裁掉；列表行里把它放开，省略交给 .isl-mdlName / .isl-mdlDesc\n   各自处理。 */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'] [class*='modelName'] {\n  display: block;\n  width: 100%;\n  overflow: visible;\n  white-space: normal;\n}\nbody[data-islands-ui] .isl-mdlRow {\n  display: flex;\n  flex-direction: column;\n  gap: 1px;\n  width: 100%;\n  min-width: 0;\n}\n\nbody[data-islands-ui] .isl-mdlTop {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  min-width: 0;\n}\n\nbody[data-islands-ui] .isl-mdlName {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 13.5px;\n  font-weight: 500;\n  line-height: 19px;\n  letter-spacing: -0.005em;\n  color: var(--dsw-alias-label-primary);\n}\n\nbody[data-islands-ui] .isl-mdlDesc {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n  font-size: 11.5px;\n  font-weight: 400;\n  line-height: 16px;\n  color: var(--dsw-alias-label-tertiary);\n}\n\nbody[data-islands-ui] .isl-mdlBadge {\n  flex: none;\n  padding: 0 5px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);\n  color: var(--dsw-alias-label-secondary);\n  font-size: 10.5px;\n  font-weight: 500;\n  line-height: 15px;\n  white-space: nowrap;\n}\n\nbody[data-islands-ui] .isl-mdlBadge[data-tone='info'] {\n  background: color-mix(in srgb, var(--isl-accent, #4176e6) 14%, transparent);\n  color: color-mix(in srgb, var(--isl-accent, #4176e6) 70%, var(--dsw-alias-label-primary));\n}\n\nbody[data-islands-ui] .isl-mdlBadge[data-tone='success'] {\n  background: color-mix(in srgb, #2f9e6e 15%, transparent);\n  color: color-mix(in srgb, #2f9e6e 75%, var(--dsw-alias-label-primary));\n}\n\nbody[data-islands-ui] .isl-mdlBadge[data-tone='warning'] {\n  background: color-mix(in srgb, #c98a1a 16%, transparent);\n  color: color-mix(in srgb, #c98a1a 78%, var(--dsw-alias-label-primary));\n}\n\n/* 输入框底部那颗按钮、根菜单里的当前值行都还是单行：描述只在列表里出现。 */\nbody[data-islands-ui] .isl-mdlInline {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  min-width: 0;\n}\n\nbody[data-islands-ui] .isl-mdlInlineName {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n/* ---- 22. The composer is a card that floats ----\n   The input box used to be a white rectangle painted onto the panel: same\n   plane as everything around it, no lift, and a fill hard-coded to pure\n   white so it ignored the palette entirely. It now reads as a card resting\n   above the canvas — fill mixed from the live surface token, a hairline\n   rim, a top sheen and a two-step shadow that grows with height. Every\n   colour comes from the theme, so switching palette or light/dark moves\n   the card with it. */\n\nbody[data-islands-ui] {\n  --isl-composer-surface: color-mix(in srgb, var(--isl-surface) 22%, #ffffff);\n  --isl-composer-edge: rgba(17, 24, 39, 0.025);\n  --isl-composer-sheen: inset 0 0 0 0 rgba(255, 255, 255, 0);\n  --isl-composer-shadow:\n    0 1px 2px -1px rgba(17, 24, 39, 0.10),\n    0 4px 10px -6px rgba(17, 24, 39, 0.13),\n    0 12px 26px -18px rgba(17, 24, 39, 0.16);\n  --isl-composer-radius: 10px;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] {\n  --isl-composer-surface: color-mix(in srgb, var(--isl-surface) 95%, #ffffff);\n  --isl-composer-edge: rgba(255, 255, 255, 0.06);\n  --isl-composer-sheen: inset 0 0 0 0 rgba(255, 255, 255, 0);\n  --isl-composer-shadow:\n    0 1px 2px -1px rgba(0, 0, 0, 0.45),\n    0 4px 11px -6px rgba(0, 0, 0, 0.48),\n    0 14px 28px -18px rgba(0, 0, 0, 0.54);\n}\n\nbody[data-islands-ui] [data-composer-card],\nbody[data-islands-ui][data-islands-glass] [data-composer-card] {\n  background: var(--isl-composer-surface) !important;\n  border: 1px solid var(--isl-composer-edge) !important;\n  border-radius: var(--isl-composer-radius) !important;\n  box-shadow: var(--isl-composer-sheen), var(--isl-composer-shadow) !important;\n  /* No backdrop-filter: the near-opaque fill needs none, and a filtered layer would seam against the conversation behind the card. */\n}\n\n/* The rows inside the card must not repaint an opaque slab over the glass,\n   or the card turns back into a white rectangle from the inside out. Only\n   the controls that carry their own meaning keep a fill. */\nbody[data-islands-ui] [data-composer-card] [data-islands-part~='composer-toolbar'],\nbody[data-islands-ui] [data-composer-card] [data-islands-part~='composer-toolbar-row'] {\n  background: transparent !important;\n}\n\n/* ---- 23. Composer bar buttons are pills, not bare text ----\n   Every control in the bar shipped with `background: 0 0`, so the row read as\n   loose words floating on the card. The reference sheet gives each one a\n   filled pill: the model picker takes the accent tint, the access preset a\n   barely-there neutral tint, and both sit on the same 999px radius the send\n   circle already uses. Both tints are derived from --isl-accent, so they\n   follow the accent picker and every palette instead of hard-coding blue. */\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Access mode'] {\n  height: 28px;\n  padding: 0 10px 0 9px;\n  border: 0;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--isl-accent) 7%, var(--isl-surface)) !important;\n  color: color-mix(in srgb, var(--isl-accent) 26%, var(--dsw-alias-label-primary)) !important;\n  transition: background-color .12s var(--ds-ease-in-out, ease);\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Access mode']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式'][aria-expanded='true'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Access mode'][aria-expanded='true'] {\n  background: color-mix(in srgb, var(--isl-accent) 13%, var(--isl-surface)) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式'] [class*='triggerIcon'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Access mode'] [class*='triggerIcon'] {\n  color: color-mix(in srgb, var(--isl-accent) 62%, var(--dsw-alias-label-primary));\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式'] [class*='chevron'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Access mode'] [class*='chevron'] {\n  color: color-mix(in srgb, var(--isl-accent) 40%, var(--dsw-alias-label-caption));\n}\n\n/* The model picker carries the accent harder than the presets: it is the\n   control the user changes most often, and the reference sheet tints it\n   blue enough to read as the primary choice of the row. */\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'],\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] {\n  height: 28px;\n  padding: 0 9px 0 8px;\n  border: 0;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--isl-accent) 13%, var(--isl-surface)) !important;\n  color: color-mix(in srgb, var(--isl-accent) 74%, var(--dsw-alias-label-primary)) !important;\n  transition: background-color .12s var(--ds-ease-in-out, ease);\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'][aria-expanded='true'],\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'][aria-expanded='true'] {\n  background: color-mix(in srgb, var(--isl-accent) 20%, var(--isl-surface)) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'] [class*='triggerLabel'],\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] [class*='triggerLabel'] {\n  color: inherit;\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'] [class*='triggerEffort'],\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] [class*='triggerEffort'] {\n  color: color-mix(in srgb, var(--isl-accent) 52%, var(--dsw-alias-label-caption));\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'] [class*='chevron'],\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] [class*='chevron'] {\n  color: color-mix(in srgb, var(--isl-accent) 58%, var(--dsw-alias-label-caption));\n}\n\n/* The credit counter next to the model picker is a third pill: same neutral\n   tint and radius so the trailing cluster stays one rhythmic row. */\nbody[data-islands-ui] [data-composer-card] button[class*='composer-credits-trigger'] {\n  height: 22px;\n  padding: 2px 8px;\n  border-radius: 999px;\n  background: color-mix(in srgb, var(--isl-accent) 5%, var(--isl-surface)) !important;\n  color: color-mix(in srgb, var(--isl-accent) 18%, var(--dsw-alias-label-secondary)) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] button[class*='composer-credits-trigger']:hover,\nbody[data-islands-ui] [data-composer-card] button[class*='composer-credits-trigger'][aria-expanded='true'] {\n  background: color-mix(in srgb, var(--isl-accent) 11%, var(--isl-surface)) !important;\n}\n\n/* Dark mode: the same mixes read as muddy slabs over a charcoal card, so the\n   tint is lifted and the label is pulled toward white. */\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'] [class*='triggerEffort'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] [class*='triggerEffort'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'] [class*='chevron'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] [class*='chevron'] {\n  color: color-mix(in srgb, var(--isl-accent) 64%, var(--dsw-alias-label-caption));\n}\n\n/* ---- 23b. The level leaves the model pill ----\n   The shipped button is one hit target for two ideas. Its effort segment is\n   hidden here so the button is model-only; the level is drawn by the skin's\n   own pill seated beside it (24, below). */\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'] [class*='triggerEffort'],\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] [class*='triggerEffort'] {\n  display: none !important;\n}\n\n/* ---- 24. The reasoning level is its own pill ----\n   Seated by EffortPill into conversation.input.right. The reference sheet draws the\n   two controls with different characters: the model pill carries the accent tint,\n   the level pill is a neutral chip with muted text, so the pair reads as two\n   separate buttons rather than one long one. order: 1 parks it right of the model\n   seat without touching the host's own ordering. */\nbody[data-islands-ui] [data-composer-card] .isl-effortPillWrap {\n  display: inline-flex;\n  align-items: center;\n  order: 1;\n}\n\nbody[data-islands-ui] .isl-effortPill {\n  box-sizing: border-box;\n  display: inline-flex;\n  align-items: center;\n  gap: 3px;\n  height: 28px;\n  padding: 0 6px 0 10px;\n  border: 0;\n  border-radius: 999px;\n  background: var(--isl-surface-muted);\n  color: color-mix(in srgb, var(--dsw-alias-label-secondary) 58%, var(--dsw-alias-label-caption));\n  font-size: 13px;\n  font-weight: 400;\n  line-height: 20px;\n  white-space: nowrap;\n  cursor: pointer;\n  transition: background-color .12s var(--ds-ease-in-out, ease);\n}\n\nbody[data-islands-ui] .isl-effortPill:hover,\nbody[data-islands-ui] .isl-effortPill[aria-expanded='true'] {\n  background: color-mix(in srgb, var(--isl-surface-muted) 88%, var(--isl-accent));\n}\n\nbody[data-islands-ui] .isl-effortPill:disabled {\n  cursor: default;\n  opacity: .6;\n}\n\nbody[data-islands-ui] .isl-effortPillLabel {\n  white-space: nowrap;\n}\n\nbody[data-islands-ui] .isl-effortPillChevron {\n  display: inline-flex;\n  flex: none;\n  opacity: .55;\n  transition: transform .12s var(--ds-ease-in-out, ease);\n}\n\nbody[data-islands-ui] .isl-effortPillChevron.is-open {\n  transform: rotate(180deg);\n}\nbody[data-islands-ui] .isl-effortCard {\n  position: fixed;\n  z-index: 60;\n  box-sizing: border-box;\n  width: 320px;\n  max-width: calc(100vw - 24px);\n  padding: 12px 13px 11px;\n  border: 1px solid var(--isl-border-soft);\n  border-radius: 16px;  color: var(--dsw-alias-label-primary);\n}\n\nbody[data-islands-ui] .isl-effortCardHead {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 10px;\n  min-width: 0;\n}\n\nbody[data-islands-ui] .isl-effortCardTitle {\n  flex: none;\n  color: var(--dsw-alias-label-primary);\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 18px;\n  letter-spacing: 0.2px;\n}\n\nbody[data-islands-ui] .isl-effortCardNote {\n  min-width: 0;\n  overflow: hidden;\n  color: var(--dsw-alias-label-caption);\n  font-size: 11px;\n  font-weight: 400;\n  line-height: 16px;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\nbody[data-islands-ui] .isl-effortSegments {\n  display: flex;\n  align-items: stretch;\n  gap: 0;\n  margin-top: 10px;}\n\nbody[data-islands-ui] .isl-effortSegment {\n  box-sizing: border-box;\n  flex: 1 1 0;\n  min-width: 0;\n  height: 30px;\n  padding: 0 5px;\n  border: 0;  background: transparent;  font-size: 12.5px;\n  font-weight: 400;\n  line-height: 20px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  cursor: pointer;}\n\nbody[data-islands-ui] .isl-effortSegment.is-selected {\n  background: color-mix(in srgb, var(--isl-accent) 15%, var(--isl-surface));}\n\nbody[data-islands-ui] .isl-effortSegmentName {\n  display: block;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\nbody[data-islands-ui] .isl-effortHint {\n  margin-top: 9px;\n  color: var(--dsw-alias-label-caption);\n  font-size: 11px;\n  line-height: 16px;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortCard {\n  border-color: rgba(255, 255, 255, 0.07);}\n\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortSegment.is-selected {\n  background: color-mix(in srgb, var(--isl-accent) 30%, transparent);}\n/* ---- 25. Model menu: land on the searchable list ---- */\n/* The plugin drills into the host's model pane as soon as the trigger is\n   pressed. Root-pane cells stay invisible during that hop so the two-row\n   summary never flashes before the list paints. */\n\n/* The selected row carries a neutral wash from the host; tint it with the skin\n   accent so the chosen model reads as chosen, not as a hover state. */\nbody[data-islands-ui] [data-menu-material] button[role='menuitemradio'][aria-checked='true'],\nbody[data-islands-ui] [data-menu-material] button[role='menuitemradio'][class*='_selected'] {\n  background: color-mix(in srgb, var(--isl-accent) 10%, transparent) !important;\n}\nbody[data-islands-ui] [data-menu-material] button[role='menuitemradio'][aria-checked='true']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 15%, transparent) !important;\n}\n/* Search row: a filled well reads better against a translucent menu than the\n   host's underline-free bare input. */\nbody[data-islands-ui] [data-menu-material] span:has(> input[role='searchbox']) {\n  background: color-mix(in srgb, var(--isl-surface-muted) 78%, transparent) !important;\n  border-radius: 999px !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material] span:has(> input[role='searchbox']) {\n  background: rgba(255, 255, 255, 0.07) !important;\n}\n\n/* ---- 26. Composer icon buttons: capsule silhouette ---- */\n/* The add and send buttons ship as 28/34 px discs, which reads as a different\n   shape family next to the pill row. Widening them into short stadiums keeps\n   the icon centred while the silhouette matches the neighbouring capsules. */\nbody[data-islands-ui] [data-composer-card] button[aria-label*='添加文件'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='调用指令'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Add file'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Commands'] {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  box-sizing: border-box !important;\n  width: auto !important;\n  min-width: 40px !important;\n  height: 28px !important;\n  padding: 0 12px !important;\n  border: 0 !important;\n  border-radius: 999px !important;\n  background: color-mix(in srgb, var(--isl-accent) 9%, var(--isl-surface)) !important;\n  color: color-mix(in srgb, var(--isl-accent) 34%, var(--dsw-alias-label-primary)) !important;\n  box-shadow: none !important;\n  outline: none !important;\n  transition: background-color .12s var(--ds-ease-in-out, ease) !important;\n}\nbody[data-islands-ui] [data-composer-card] button[aria-label*='添加文件']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='调用指令']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Add file']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Commands']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='添加文件'][aria-expanded='true'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='调用指令'][aria-expanded='true'] {\n  background: color-mix(in srgb, var(--isl-accent) 16%, var(--isl-surface)) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-islands-part~='composer-primary'] {\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  box-sizing: border-box !important;\n  width: auto !important;\n  min-width: 46px !important;\n  height: 28px !important;\n  padding: 0 14px !important;  border-radius: 999px !important;\n  background: var(--isl-accent) !important;\n  color: #ffffff !important;  outline: none !important;\n  /* The host lifts this button by 2px so a 34px disc optically centres against\n     a 28px row. It is a 28px capsule now, so the offset only breaks the baseline. */\n  transform: none !important;\n  transition: background-color .12s var(--ds-ease-in-out, ease) !important;\n}\nbody[data-islands-ui] [data-composer-card] [data-islands-part~='composer-primary']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 88%, #000000) !important;\n}\nbody[data-islands-ui] [data-composer-card] [data-islands-part~='composer-primary'][disabled],\nbody[data-islands-ui] [data-composer-card] [data-islands-part~='composer-primary'][aria-disabled='true'] {\n  background: color-mix(in srgb, var(--isl-accent) 34%, var(--isl-surface)) !important;\n  color: #ffffff !important;\n  box-shadow: none !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='添加文件'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='调用指令'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Add file'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Commands'] {\n  background: color-mix(in srgb, var(--isl-accent) 16%, transparent) !important;\n  color: color-mix(in srgb, var(--isl-accent) 52%, var(--dsw-alias-label-primary)) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='添加文件']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='调用指令']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Add file']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Commands']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 26%, transparent) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] [data-islands-part~='composer-primary'][disabled],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] [data-islands-part~='composer-primary'][aria-disabled='true'] {\n  background: color-mix(in srgb, var(--isl-accent) 28%, transparent) !important;\n}\n\n/* ---- 27. Dark mode reads, and the menu stops stuttering ---- */\n\n/* The dark mixes in 23 were tuned against a charcoal card but the accent is a\n   saturated blue: 26% of it over #212429 is a navy slab with navy label on it,\n   which is why the pills vanished at night. Lift the fill, pull the label most\n   of the way to white, and let the accent live in the tint only. */\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='访问模式'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Access mode'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[class*='composer-credits-trigger'] {\n  background: color-mix(in srgb, var(--isl-accent) 22%, var(--isl-surface)) !important;\n  color: color-mix(in srgb, var(--isl-accent) 26%, #ffffff) !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 26%, transparent) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='访问模式']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Access mode']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[class*='composer-credits-trigger']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 32%, var(--isl-surface)) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='访问模式'] [class*='triggerIcon'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Access mode'] [class*='triggerIcon'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='访问模式'] [class*='chevron'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Access mode'] [class*='chevron'] {\n  color: color-mix(in srgb, var(--isl-accent) 40%, #ffffff) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] {\n  background: color-mix(in srgb, var(--isl-accent) 34%, var(--isl-surface)) !important;\n  color: color-mix(in srgb, var(--isl-accent) 18%, #ffffff) !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 40%, transparent) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'][aria-expanded='true'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'][aria-expanded='true'] {\n  background: color-mix(in srgb, var(--isl-accent) 44%, var(--isl-surface)) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'] [class*='chevron'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] [class*='chevron'] {\n  color: color-mix(in srgb, var(--isl-accent) 28%, #ffffff) !important;\n}\n\n/* surface-muted (#292d33) is the same value as the dark card, so the level\n   pill had no fill at all. A white wash separates it from the card and keeps\n   the pair readable as two buttons. */\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortPill {\n  background: rgba(255, 255, 255, 0.09) !important;\n  color: color-mix(in srgb, var(--dsw-alias-label-primary) 82%, transparent) !important;\n  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.12) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortPill:hover,\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortPill[aria-expanded='true'] {\n  background: rgba(255, 255, 255, 0.16) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortCard {\n  box-shadow:\n    0 1px 2px -1px rgba(0, 0, 0, 0.40),\n    0 12px 30px -16px rgba(0, 0, 0, 0.62) !important;\n}\n\n/* The model menu stacked two backdrop blurs (surface 18px + material 26px)\n   over a 360px scrolling panel. On Windows that alone reads as a freeze while\n   the list paints; the fill is near-opaque anyway, so the blur earns nothing. */\nbody[data-islands-ui] [data-menu-material],\nbody[data-islands-ui] [data-menu-material] > div:first-child {\n  backdrop-filter: none !important;\n}\n\nbody[data-islands-ui] [data-menu-material] > div:first-child {\n  background: var(--isl-surface) !important;\n}\n\n/* Landing happens inside one frame: hide the two-summary pane while the\n   drill click is in flight so the menu never flashes its root state. */\nbody[data-islands-model-drill] [data-menu-material] > button[role='menuitem'] {\n  opacity: 0 !important;\n  pointer-events: none !important;\n}\n\n/* ---- 28. The model menu paints without a live backdrop ---- */\n/* The stutter came from the live blur re-sampling the page on every frame\n   behind a 34-row scroller. Opaque fill alone fixes it; paint containment was\n   tried as well and dropped, because it clipped the panel's own drop shadow. */\n\n/* The material layer set `backdrop-filter` from a custom property, so no\n   selector - not even an !important one - could outrank it: computed style kept\n   reporting blur(28px) while every matching rule said none. Overriding the\n   property itself is the only route that actually lands. */\nbody[data-islands-ui] {\n  --dsw-menu-backdrop-filter: none;\n  --dsw-menu-surface-fill: var(--isl-surface);\n}\n\nbody[data-islands-ui] [data-menu-material],\nbody[data-islands-ui] [data-menu-material] > div:first-child,\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material],\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material] > div:first-child {\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  background: var(--isl-surface) !important;\n}\n\n/* ---- 29. Composer pills get a glass body ---- */\n\n/* One shared recipe: a translucent accent wash over a blurred copy of the card\n   behind it, a lit top edge and a hairline rim. Each pill keeps its own text\n   colour from the sections above, so the silhouette changes but the contrast\n   that was tuned in dark mode survives. */\n\n/* Hover lifts the wash and brightens the rim instead of swapping the fill, so\n   the glass never flattens into a solid block. */\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Access mode']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model']:hover,\nbody[data-islands-ui] [data-composer-card] .isl-effortPill:hover,\nbody[data-islands-ui] [data-composer-card] button[class*='composer-credits-trigger']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='添加文件']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='调用指令']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Add file']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Commands']:hover,\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式'][aria-expanded='true'],\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'][aria-expanded='true'],\nbody[data-islands-ui] [data-composer-card] .isl-effortPill[aria-expanded='true'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 6%, rgba(255, 255, 255, 0.90)) 0%, color-mix(in srgb, var(--isl-accent) 20%, rgba(255, 255, 255, 0.56)) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.95),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 24%, rgba(255, 255, 255, 0.44)),\n    0 2px 5px -2px rgba(17, 24, 39, 0.16) !important;\n}\n\n/* Dark mode: the wash comes from the accent over a faint white scrim, because\n   a white-only glass reads as a grey slab on #212429. */\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='访问模式']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] .isl-effortPill:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[class*='composer-credits-trigger']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='添加文件']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] .isl-effortPill[aria-expanded='true'] {\n  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0.08) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.22),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 46%, rgba(255, 255, 255, 0.10)),\n    0 2px 6px -2px rgba(0, 0, 0, 0.58) !important;\n}\n\n/* The shared wash above makes every pill read as one material, which is right\n   for the silhouette but erases the hierarchy. Re-tint per role: the model seat\n   stays the loudest, credits the quietest, and the reasoning pill stays neutral\n   so its blue selected state inside the popover still reads as a selection. */\n\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Access mode'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 3%, rgb(241, 244, 250)) 0%, color-mix(in srgb, var(--isl-accent) 7%, rgb(226, 231, 240)) 100%) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'],\nbody[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 6%, rgb(239, 243, 251)) 0%, color-mix(in srgb, var(--isl-accent) 16%, rgb(216, 224, 241)) 100%) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] button[class*='composer-credits-trigger'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 2%, rgb(244, 246, 251)) 0%, color-mix(in srgb, var(--isl-accent) 5%, rgb(232, 236, 243)) 100%) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-label*='添加文件'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='调用指令'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Add file'],\nbody[data-islands-ui] [data-composer-card] button[aria-label*='Commands'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 5%, rgb(240, 243, 250)) 0%, color-mix(in srgb, var(--isl-accent) 12%, rgb(223, 229, 241)) 100%) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] .isl-effortPill {  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.20),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.13),\n    inset 0 -8px 12px -10px rgba(0, 0, 0, 0.60),\n    0 1px 2px -1px rgba(0, 0, 0, 0.55) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 16%, rgba(255, 255, 255, 0.22)) 0%, color-mix(in srgb, var(--isl-accent) 34%, rgba(255, 255, 255, 0.05)) 100%) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='添加文件'],\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='调用指令'] {\n  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.21) 0%, rgba(255, 255, 255, 0.06) 100%) !important;\n}\n\n/* The send button stays accent-solid - it is the one primary action - but takes\n   the same lit top edge so it sits in the same material family. */\nbody[data-islands-ui] [data-composer-card] [data-islands-part~='composer-primary'] {\n  border: 0 !important;  background-color: var(--isl-accent) !important;\n  -webkit-backdrop-filter: blur(6px) saturate(120%) !important;\n  backdrop-filter: blur(6px) saturate(120%) !important;}\n\n/* ---- 29b. Give the glass a bottom lip ---- */\n\n/* A flat top-to-bottom fade reads as tinted plastic. Glass has a lit top edge,\n   a translucent body and a slightly darker foot where the sheet curves away,\n   so each pill gets a foot shade on top of the rim from section 29. */\n\n/* Keepp the .isl-effortPill neutral in both modes - it must not compete with\n   the model seat, and its popover uses accent for the selected tier. */\nbody[data-islands-ui] [data-composer-card] .isl-effortPill {\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.86),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-border-soft) 220%, transparent),\n    inset 0 -7px 11px -10px rgba(17, 24, 39, 0.18),\n    0 1px 2px -1px rgba(17, 24, 39, 0.08) !important;\n}\n/* ---- 30. The drill never flashes the rooted pane ---- */\nbody[data-islands-model-drill] [data-menu-material] {\n  visibility: hidden !important;\n}\nbody[data-islands-model-drill] [data-menu-material]:has(button[role='menuitemradio']) {\n  visibility: visible !important;\n}\n/* ---- 31. One glass for every composer pill ---- */\n\n/* Sections 29 and 29b each hand-wrote a gradient per role, so the six controls\n   drifted into six materials - the credits pill had a 2% wash, the model pill a\n   16% one, and the reasoning pill lost its gradient entirely to a truncated\n   function name. This section replaces all of them with a single recipe. Only\n   the text colour changes by role; the glass itself is identical, which is what\n   makes the row read as one instrument panel. */\n\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式'],\n  body[data-islands-ui] [data-composer-card] button[aria-label*='Access mode'],\n  body[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'],\n  body[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'],\n  body[data-islands-ui] [data-composer-card] .isl-effortPill,\n  body[data-islands-ui] [data-composer-card] button[class*='composer-credits-trigger'],\n  body[data-islands-ui] [data-composer-card] button[aria-label*='添加文件'],\n  body[data-islands-ui] [data-composer-card] button[aria-label*='调用指令'],\n  body[data-islands-ui] [data-composer-card] button[aria-label*='Add file'],\n  body[data-islands-ui] [data-composer-card] button[aria-label*='Commands'] {\n  border: 0 !important;\n  background-color: transparent !important;\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 7%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 13%, #e9edf5) 100%) !important;\n  -webkit-backdrop-filter: blur(16px) saturate(150%) !important;\n  backdrop-filter: blur(16px) saturate(150%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.92),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.55),\n    inset 0 -7px 11px -10px rgba(17, 24, 39, 0.20),\n    0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n  transition: background-image 0.14s ease, box-shadow 0.14s ease !important;\n}\n\nbody[data-islands-ui] [data-composer-card] button[aria-label*='访问模式']:hover,\n  body[data-islands-ui] [data-composer-card] button[aria-label*='Access mode']:hover,\n  body[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型']:hover,\n  body[data-islands-ui] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model']:hover,\n  body[data-islands-ui] [data-composer-card] .isl-effortPill:hover,\n  body[data-islands-ui] [data-composer-card] button[class*='composer-credits-trigger']:hover,\n  body[data-islands-ui] [data-composer-card] button[aria-label*='添加文件']:hover,\n  body[data-islands-ui] [data-composer-card] button[aria-label*='调用指令']:hover,\n  body[data-islands-ui] [data-composer-card] button[aria-label*='Add file']:hover,\n  body[data-islands-ui] [data-composer-card] button[aria-label*='Commands']:hover {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 9%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 18%, #e4e9f4) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.96),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.62),\n    inset 0 -7px 11px -10px rgba(17, 24, 39, 0.24),\n    0 2px 5px -2px rgba(17, 24, 39, 0.16) !important;\n}\n\n/* Dark mode uses the same two stops on a charcoal base: a white-only scrim turned\n   every pill into a grey slab, and an accent-only wash lost the lit edge. */\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='访问模式'],\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Access mode'],\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'],\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'],\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] .isl-effortPill,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[class*='composer-credits-trigger'],\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='添加文件'],\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='调用指令'],\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Add file'],\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Commands'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 13%, rgba(255, 255, 255, 0.14)) 0%, color-mix(in srgb, var(--isl-accent) 24%, rgba(255, 255, 255, 0.03)) 100%) !important;\n  -webkit-backdrop-filter: blur(18px) saturate(140%) !important;\n  backdrop-filter: blur(18px) saturate(140%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.16),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.11),\n    inset 0 -8px 12px -10px rgba(0, 0, 0, 0.55),\n    0 1px 2px -1px rgba(0, 0, 0, 0.52) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='访问模式']:hover,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Access mode']:hover,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型']:hover,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model']:hover,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] .isl-effortPill:hover,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[class*='composer-credits-trigger']:hover,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='添加文件']:hover,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='调用指令']:hover,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Add file']:hover,\n  body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button[aria-label*='Commands']:hover {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 18%, rgba(255, 255, 255, 0.20)) 0%, color-mix(in srgb, var(--isl-accent) 32%, rgba(255, 255, 255, 0.05)) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.22),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.16),\n    inset 0 -8px 12px -10px rgba(0, 0, 0, 0.58),\n    0 2px 6px -2px rgba(0, 0, 0, 0.58) !important;\n}\n\n/* The primary action stays accent-solid, but it keeps the same lit top edge so\n   it still belongs to the row instead of floating above it as a flat disc. */\nbody[data-islands-ui] [data-composer-card] [data-islands-part~='composer-primary'] {\n  background-image: linear-gradient(180deg, rgba(255, 255, 255, 0.24) 0%, rgba(255, 255, 255, 0) 58%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.34),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.18),\n    0 1px 3px -1px color-mix(in srgb, var(--isl-accent) 62%, transparent) !important;\n}\n/* ---- 31b. Details that ride inside the glass ---- */\n\n/* The promo badge is drawn by the WorkBuddy plugin with a fixed green, which is\n   unreadable once the pill turns dark. Re-ink it against the glass instead of\n   leaving a dark blob in the middle of the model pill. */\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] [class*='dsm-workbuddy-model-promo'] {\n  background-color: color-mix(in srgb, #2ee6a8 22%, transparent) !important;\n  color: color-mix(in srgb, #2ee6a8 72%, #ffffff) !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, #2ee6a8 34%, transparent) !important;\n}\n\n/* The reasoning pill sits over a greyer stretch of the backdrop than the model\n   pill does, so the identical gradient lands a step lower. Nudge its wash up to\n   put both pills on the same value. */\nbody[data-islands-ui] [data-composer-card] .isl-effortPill {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 9%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 16%, #e9edf5) 100%) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] .isl-effortPill {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 17%, rgba(255, 255, 255, 0.16)) 0%, color-mix(in srgb, var(--isl-accent) 28%, rgba(255, 255, 255, 0.04)) 100%) !important;\n}\n/* ---- 32. Classic material keeps flat pills ---- */\n\n/* Section 31 keys the glass off the skin alone, which meant the composer stayed\n   frosted after the material switch dropped data-islands-glass from the body.\n   Restate the flat recipe for that case: a single accent tint over the island\n   surface, no blur and no lit edge, so the pills read as printed chips again. */\n\nbody[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='访问模式'],\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='Access mode'],\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'],\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'],\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] .isl-effortPill,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[class*='composer-credits-trigger'],\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='添加文件'],\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='调用指令'],\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='Add file'],\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='Commands'] {\n  background-image: none !important;\n  background-color: color-mix(in srgb, var(--isl-accent) 9%, var(--isl-surface)) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 8%, transparent) !important;\n}\n\nbody[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='访问模式']:hover,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='Access mode']:hover,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型']:hover,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model']:hover,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] .isl-effortPill:hover,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[class*='composer-credits-trigger']:hover,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='添加文件']:hover,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='调用指令']:hover,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='Add file']:hover,\n  body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[aria-label*='Commands']:hover {\n  background-color: color-mix(in srgb, var(--isl-accent) 15%, var(--isl-surface)) !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 16%, transparent) !important;\n}\n\n/* The credits pill is an eighth the height of the rest, so the same 9% wash\n   reads stronger on it. Trim it back a notch. */\nbody[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button[class*='composer-credits-trigger'] {\n  background-color: color-mix(in srgb, var(--isl-accent) 6%, var(--isl-surface)) !important;\n}\n\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='访问模式'],\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='Access mode'],\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型'],\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model'],\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] .isl-effortPill,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[class*='composer-credits-trigger'],\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='添加文件'],\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='调用指令'],\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='Add file'],\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='Commands'] {\n  background-image: none !important;\n  background-color: color-mix(in srgb, var(--isl-accent) 18%, var(--isl-surface)) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 22%, transparent) !important;\n}\n\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='访问模式']:hover,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='Access mode']:hover,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='选择模型']:hover,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-haspopup='menu'][aria-label*='Select model']:hover,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] .isl-effortPill:hover,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[class*='composer-credits-trigger']:hover,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='添加文件']:hover,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='调用指令']:hover,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='Add file']:hover,\n  body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button[aria-label*='Commands']:hover {\n  background-color: color-mix(in srgb, var(--isl-accent) 26%, var(--isl-surface)) !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 32%, transparent) !important;\n}\n\n/* The primary action is accent-solid in both materials; it only drops the lit\n   edge and the blur so it does not glow on a flat row. */\nbody[data-islands-ui]:not([data-islands-glass]) [data-composer-card] [data-islands-part~='composer-primary'] {\n  background-image: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  box-shadow: none !important;\n}\n/* ---- 33. The strength segments get a glass body ---- */\n\n/* The card was a solid sheet with a flat tinted track, so the three tiers read\n   as printed chips. Open the card to a translucent sheet first so the blur has\n   something to sample, sink the track into a well, then cut each tier from the\n   exact material the composer pills use. */\n\nbody[data-islands-ui] .isl-effortCard {\n  background: color-mix(in srgb, var(--isl-surface) 86%, transparent);\n  -webkit-backdrop-filter: blur(20px) saturate(150%);\n  backdrop-filter: blur(20px) saturate(150%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.86),\n    0 1px 2px -1px rgba(17, 24, 39, 0.10),\n    0 12px 30px -16px rgba(17, 24, 39, 0.30);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortCard {\n  background: color-mix(in srgb, var(--isl-surface) 80%, transparent);\n  -webkit-backdrop-filter: blur(22px) saturate(140%);\n  backdrop-filter: blur(22px) saturate(140%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.10),\n    0 1px 2px -1px rgba(0, 0, 0, 0.45),\n    0 14px 32px -18px rgba(0, 0, 0, 0.62);\n}\n\n/* The track is a well: darker than the card, with an inner shadow at the top so\n   every key reads as sitting above the surface rather than cut into it. */\nbody[data-islands-ui] .isl-effortSegments {\n  padding: 3px;\n  border-radius: 12px;\n  background: color-mix(in srgb, var(--isl-accent) 9%, rgba(255, 255, 255, 0.24));\n  box-shadow:\n    inset 0 1px 2px rgba(17, 24, 39, 0.09),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.44);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortSegments {\n  background: color-mix(in srgb, var(--isl-accent) 16%, rgba(255, 255, 255, 0.03));\n  box-shadow:\n    inset 0 1px 2px rgba(0, 0, 0, 0.32),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.05);\n}\n\n/* Every key carries the composer recipe: accent wash over a lit-to-shaded\n   gradient, a hairline rim inside, and a soft foot that keeps it from floating\n   flat. The old divider rule is gone - a glass key separates itself. */\nbody[data-islands-ui] .isl-effortSegment {\n  border-radius: 9px;\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 5%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 15%, #e4eaf6) 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.94),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.52),\n    inset 0 -6px 9px -9px rgba(17, 24, 39, 0.18),\n    0 1px 2px -1px rgba(17, 24, 39, 0.08);\n  color: var(--dsw-alias-label-secondary);\n  transition:\n    background-image .12s var(--ds-ease-in-out, ease),\n    box-shadow .12s var(--ds-ease-in-out, ease),\n    color .12s var(--ds-ease-in-out, ease);\n}\n\nbody[data-islands-ui] .isl-effortSegment:not(:first-child) {\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.94),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.52),\n    inset 0 -6px 9px -9px rgba(17, 24, 39, 0.18),\n    0 1px 2px -1px rgba(17, 24, 39, 0.08);\n}\n\nbody[data-islands-ui] .isl-effortSegment:hover {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 10%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 24%, #dde5f4) 100%);\n  color: var(--dsw-alias-label-primary);\n}\n\n/* Selected: the same glass, poured deeper. Keeping the recipe identical means\n   the three keys stay a family instead of one solid chip among two ghosts. */\nbody[data-islands-ui] .isl-effortSegment.is-selected {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 18%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 40%, #d5e0f4) 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.98),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 24%, rgba(255, 255, 255, 0.60)),\n    inset 0 -6px 10px -9px rgba(17, 24, 39, 0.22),\n    0 1px 3px -1px rgba(17, 24, 39, 0.16);\n  color: color-mix(in srgb, var(--isl-accent) 82%, var(--dsw-alias-label-primary));\n  font-weight: 600;\n}\n\n/* Dark: a white veil over charcoal turns grey, so the wash mixes accent into a\n   faint lift and the rim comes from white rather than accent. */\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortSegment {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 14%, rgba(255, 255, 255, 0.15)) 0%, color-mix(in srgb, var(--isl-accent) 5%, rgba(255, 255, 255, 0.03)) 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.15),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.07),\n    inset 0 -7px 10px -10px rgba(0, 0, 0, 0.50);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortSegment:not(:first-child) {\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.15),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.07),\n    inset 0 -7px 10px -10px rgba(0, 0, 0, 0.50);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortSegment:hover {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 16%, rgba(255, 255, 255, 0.19)) 0%, color-mix(in srgb, var(--isl-accent) 8%, rgba(255, 255, 255, 0.05)) 100%);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] .isl-effortSegment.is-selected {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 34%, rgba(255, 255, 255, 0.22)) 0%, color-mix(in srgb, var(--isl-accent) 52%, rgba(255, 255, 255, 0.06)) 100%);\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.26),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 46%, rgba(255, 255, 255, 0.16)),\n    inset 0 -7px 11px -10px rgba(0, 0, 0, 0.55),\n    0 1px 4px -1px rgba(0, 0, 0, 0.55);\n  color: color-mix(in srgb, var(--isl-accent) 18%, #ffffff);\n}\n/* ---- 34. The model menu becomes a glass sheet ---- */\n\n/* One blur, one layer, one popup. Section 28 removed every backdrop filter on\n   menu surfaces after the list froze while painting; this puts a single filter\n   back on the material child only, at a smaller radius than before, and scopes\n   it to the model popup so ordinary context menus stay cheap. */\n\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] {\n  --dsw-menu-backdrop-filter: none;\n  --dsw-menu-surface-fill: transparent;\n}\n\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 4%, rgba(255, 255, 255, 0.74)) 0%, color-mix(in srgb, var(--isl-accent) 2%, rgba(255, 255, 255, 0.62)) 100%) !important;\n  -webkit-backdrop-filter: blur(18px) saturate(155%) !important;\n  backdrop-filter: blur(18px) saturate(155%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.9),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.5),\n    inset 0 -10px 18px -16px rgba(17, 24, 39, 0.18);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 8%, rgba(48, 53, 62, 0.72)) 0%, color-mix(in srgb, var(--isl-accent) 4%, rgba(34, 38, 45, 0.66)) 100%) !important;\n  -webkit-backdrop-filter: blur(20px) saturate(145%) !important;\n  backdrop-filter: blur(20px) saturate(145%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.12),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.06),\n    inset 0 -10px 18px -16px rgba(0, 0, 0, 0.5);\n}\n\n/* The panel rim rides on the surface, not on the material, so it stays crisp\n   instead of being blurred along with whatever sits behind the panel. */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] {\n  box-shadow:\n    0 0 0 1px rgba(255, 255, 255, 0.55),\n    0 1px 2px -1px rgba(17, 24, 39, 0.10),\n    0 6px 18px -10px rgba(17, 24, 39, 0.22),\n    0 22px 44px -26px rgba(17, 24, 39, 0.26) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] {\n  box-shadow:\n    0 0 0 1px rgba(255, 255, 255, 0.08),\n    0 1px 2px -1px rgba(0, 0, 0, 0.45),\n    0 8px 20px -10px rgba(0, 0, 0, 0.5),\n    0 24px 48px -26px rgba(0, 0, 0, 0.6) !important;\n}\n\n/* Search well: a translucent trough sunk into the glass, so the panel reads as\n   one material rather than a glass frame around a painted input. */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] span:has(> input[role='searchbox']) {\n  background: rgba(255, 255, 255, 0.55) !important;\n  box-shadow:\n    inset 0 1px 2px rgba(17, 24, 39, 0.07),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.6) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] span:has(> input[role='searchbox']) {\n  background: rgba(255, 255, 255, 0.08) !important;\n  box-shadow:\n    inset 0 1px 2px rgba(0, 0, 0, 0.3),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.06) !important;\n}\n\n/* Rows: the same lit rim and soft foot as the composer pills, so a row and a\n   pill read as cut from one material. Resting rows stay unwashed - only the rim\n   is visible, which is what keeps a 34-row list calm. */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'] {\n  margin-bottom: 2px;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.45);\n}\n\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio']:hover,\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'][data-highlighted] {\n  background: rgba(255, 255, 255, 0.46) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.8),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.5);\n}\n\n/* Selected: a tinted glass key, not a flat accent wash. */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'][aria-checked='true'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 10%, rgba(255, 255, 255, 0.9)) 0%, color-mix(in srgb, var(--isl-accent) 20%, rgba(255, 255, 255, 0.62)) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.95),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 22%, rgba(255, 255, 255, 0.55)),\n    0 1px 2px -1px rgba(17, 24, 39, 0.12) !important;\n}\n\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'][aria-checked='true']:hover {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 14%, rgba(255, 255, 255, 0.92)) 0%, color-mix(in srgb, var(--isl-accent) 26%, rgba(255, 255, 255, 0.62)) 100%) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'] {\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'][data-highlighted] {\n  background: rgba(255, 255, 255, 0.08) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.12),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.06);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] [role='menuitemradio'][aria-checked='true'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 26%, rgba(255, 255, 255, 0.14)) 0%, color-mix(in srgb, var(--isl-accent) 38%, rgba(255, 255, 255, 0.04)) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.2),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 40%, transparent),\n    0 1px 3px -1px rgba(0, 0, 0, 0.5) !important;\n}\n/* ---- 35. The permission popup becomes a glass card ---- */\n\n/* Section 34 scoped its glass to the model popup, so every other MenuSurface -\n   the permission menu included - still painted the host's opaque sheet. This\n   section takes the complement: any menu surface that is NOT the model popup\n   gets the same material, and its rows become pills so the popup reads as a\n   card of keys rather than a stack of text. */\n\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) > [aria-hidden='true'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 4%, rgba(255, 255, 255, 0.76)) 0%, color-mix(in srgb, var(--isl-accent) 2%, rgba(255, 255, 255, 0.64)) 100%) !important;\n  -webkit-backdrop-filter: blur(18px) saturate(155%) !important;\n  backdrop-filter: blur(18px) saturate(155%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.9),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.5),\n    inset 0 -10px 18px -16px rgba(17, 24, 39, 0.18);\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) > [aria-hidden='true'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 8%, rgba(48, 53, 62, 0.74)) 0%, color-mix(in srgb, var(--isl-accent) 4%, rgba(34, 38, 45, 0.68)) 100%) !important;\n  -webkit-backdrop-filter: blur(20px) saturate(145%) !important;\n  backdrop-filter: blur(20px) saturate(145%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.12),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.06),\n    inset 0 -10px 18px -16px rgba(0, 0, 0, 0.5);\n}\n\n/* The card itself: a wider sheet with breathing room, and the rim and shadow\n   drawn on the surface so they stay crisp instead of being blurred with it. */\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) {\n  background: transparent !important;  box-shadow:\n    0 0 0 1px rgba(255, 255, 255, 0.55),\n    0 1px 2px -1px rgba(17, 24, 39, 0.10),\n    0 6px 18px -10px rgba(17, 24, 39, 0.22),\n    0 22px 44px -26px rgba(17, 24, 39, 0.26) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) {\n  box-shadow:\n    0 0 0 1px rgba(255, 255, 255, 0.08),\n    0 1px 2px -1px rgba(0, 0, 0, 0.45),\n    0 8px 20px -10px rgba(0, 0, 0, 0.5),\n    0 24px 48px -26px rgba(0, 0, 0, 0.6) !important;\n}\n\n/* Rows: each one a pill with a lit rim, so four lines of text read as four\n   selectable keys. The host's own 34px rhythm and 10px radius are replaced. */\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) [role='menuitem'] {  margin-bottom: 3px;}\n\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) [role='menuitem']:last-child {\n  margin-bottom: 0;\n}\n\n/* The host marks the active row with a hashed `_selected_` class rather than an\n   ARIA state, so the tint has to key on that class. */\n\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) [role='menuitem'][class*='_selected'] :is(svg, span) {\n  color: inherit;\n}\n\n/* ---- 36. The permission menu becomes a 2x2 grid ---- */\n\n/* The permission list, and only the permission list. These rules read 'any\n   menu that is not the model menu', which also caught the agent-preset seat\n   (standard / red team / unrestricted) and poured its long descriptions into\n   58px tiles, so every row overflowed onto its neighbours. The seat is the one\n   menu whose rows carry the host's yDjupa_ item classes, so it is excluded by\n   name. Everything else is excluded by count as well: a menu becomes a grid\n   only when it holds exactly four rows. That is the permission chooser. The\n   session actions menu holds nine, and reading a nine-row list left to right\n   across two columns scrambles the order and leaves a hole where the odd row\n   falls. */\n\n/* Four tiers stacked as text rows is a list; four tiers in a grid is a chooser.\n   The panel widens to two columns and each row turns upright so the icon can sit\n   above its label. The host renders rows as a flex column inside a scrollable\n   viewport, so the grid has to be built on that viewport and its item wrappers. */\n\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) {\n  width: 268px !important;\n  min-width: 268px !important;\n  max-width: none !important;\n  padding: 8px !important;\n  border-radius: 18px !important;\n}\n\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) > [role='presentation'] {\n  display: grid !important;\n  grid-template-columns: 1fr 1fr !important;\n  gap: 6px !important;\n  overflow: visible !important;\n}\n\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) > [role='presentation'] > div {\n  display: block !important;\n}\n\n/* Each tile: icon over label, both centred, with room to breathe. The host's\n   row gap and side padding are dropped because the axis changed. */\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem'] {\n  position: relative;\n  box-sizing: border-box;\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 4px !important;\n  width: 100% !important;\n  height: 58px !important;\n  min-height: 58px !important;\n  max-height: none !important;\n  margin: 0 !important;\n  padding: 0 6px !important;\n  border-radius: 13px !important;\n  background: rgba(255, 255, 255, 0.34) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.72),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.44) !important;\n  transition: background-color 0.12s ease, box-shadow 0.12s ease;\n}\n\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem']:hover {\n  background: rgba(255, 255, 255, 0.62) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.92),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.62) !important;\n}\n\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem'] > span:has(> svg) {\n  flex: 0 0 auto;\n  width: 16px;\n  height: 16px;\n  margin: 0 !important;\n}\n\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem'] > span:has(> svg) svg {\n  width: 16px;\n  height: 16px;\n}\n\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem'] > span:not(:has(> svg)) {\n  flex: 0 0 auto;\n  width: auto !important;\n  max-width: 100%;\n  overflow: hidden !important;\n  font-size: 11.5px !important;\n  line-height: 15px !important;\n  text-align: center !important;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}\n\n/* Active tile: the same glass, poured deeper, with the check moved out of the row\n   flow so it marks the corner instead of pushing the label off centre. */\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem'][class*='_selected'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 12%, rgba(255, 255, 255, 0.9)) 0%, color-mix(in srgb, var(--isl-accent) 24%, rgba(255, 255, 255, 0.6)) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.95),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 28%, rgba(255, 255, 255, 0.5)),\n    0 1px 3px -1px rgba(17, 24, 39, 0.14) !important;\n  color: color-mix(in srgb, var(--isl-accent) 76%, var(--dsw-alias-label-primary)) !important;\n}\n\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem'][class*='_selected'] > svg:last-child {\n  position: absolute;\n  top: 5px;\n  right: 5px;\n  width: 11px;\n  height: 11px;\n  opacity: 0.85;\n}\n\n/* Dark: a white veil over charcoal turns grey, so the wash mixes accent into a\n   faint lift and the rim comes from white rather than accent. */\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem'] {\n  box-sizing: border-box;\n  display: flex !important;\n  flex-direction: column !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 4px !important;\n  width: 100% !important;\n  height: 58px !important;\n  min-height: 58px !important;\n  max-height: none !important;\n  margin: 0 !important;\n  padding: 0 6px !important;\n  border-radius: 13px !important;\n  background: rgba(255, 255, 255, 0.06) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.10),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.05) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem']:hover {\n  background: rgba(255, 255, 255, 0.12) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.16),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.08) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) [role='menuitem'][class*='_selected'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 30%, rgba(255, 255, 255, 0.14)) 0%, color-mix(in srgb, var(--isl-accent) 44%, rgba(255, 255, 255, 0.04)) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.24),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 44%, transparent),\n    0 1px 4px -1px rgba(0, 0, 0, 0.5) !important;\n  color: color-mix(in srgb, var(--isl-accent) 18%, #ffffff) !important;\n}\n/* ---- 37. Slash-command palette: a grid of glass cards ---- */\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] > [role='listbox'] {\n  display: grid !important;  align-content: start !important;  width: 100% !important;\n  padding: 0 !important;\n  border-radius: 14px !important;\n  overflow-y: auto !important;\n  overflow-x: hidden !important;\n}\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] > [role='listbox'] > [role='presentation'] {\n  grid-column: 1 / -1 !important;\n  margin: 0 !important;  font-size: 11px !important;\n  font-weight: 500 !important;\n  line-height: 16px !important;\n  letter-spacing: 0.2px !important;\n  color: color-mix(in srgb, var(--dsw-alias-label-caption) 90%, transparent) !important;\n  background: none !important;\n}\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] {\n  box-sizing: border-box !important;\n  display: flex !important;\n  flex-direction: row !important;  text-align: left !important;\n  width: 100% !important;\n  height: auto !important;  margin: 0 !important;  border: 0 !important;  color: var(--dsw-alias-label-primary) !important;\n  text-align: left !important;\n  transition: background-image 0.12s ease, box-shadow 0.12s ease !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] > [class*='itemIcon'] {\n  flex: 0 0 auto !important;\n  width: 14px !important;\n  height: 14px !important;\n  margin: 0 2px 0 0 !important;\n  color: color-mix(in srgb, var(--isl-accent) 44%, var(--dsw-alias-label-secondary)) !important;\n}\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] > [class*='itemName'] {  font-size: 12.5px !important;\n  font-weight: 600 !important;\n  line-height: 17px !important;  color: color-mix(in srgb, var(--dsw-alias-label-primary) 94%, transparent) !important;\n}\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] > [class*='itemAlias'] {  font-size: 10.5px !important;\n  font-weight: 400 !important;\n  line-height: 15px !important;\n  color: color-mix(in srgb, var(--dsw-alias-label-caption) 88%, transparent) !important;\n}\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] > [class*='itemDescription'] {  font-size: 10.5px !important;\n  line-height: 14px !important;  justify-content: flex-start !important;  color: color-mix(in srgb, var(--dsw-alias-label-caption) 96%, transparent) !important;  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n}\n\n/* ---- 38. The permission grid keeps no checkmark ---- */\n\n/* Once the tiles became a grid the selected one already reads as selected: it\n   carries the accent gradient and the rim. The host's tick duplicated that, and\n   sitting in the corner it collided with the icon of the tile above it. Hiding\n   the tick only for the tile menu keeps the model list's own checkmark intact. */\n\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) [role='menuitem'] > svg:last-child {\n  display: none !important;\n}\n\n/* ---- 39. The command palette blurs the transcript, not the void ---- */\n\n/* A backdrop-filter only samples inside its nearest backdrop root. The composer\n   card carries one of its own, so it became that root for the palette nested\n   inside it - and the card paints nothing above its own top edge, which is\n   exactly where the palette unfolds. The palette's material layer therefore had\n   an empty backdrop: its blur had nothing to blur, and every percent of\n   transparency it kept was a percent of the transcript showing through. Text\n   read straight through the cards.\n\n   Two moves fix it. First the card stops filtering, so it no longer cuts the\n   palette off from the conversation behind it. Second the material keeps a\n   little more body, so the glass reads as glass instead of as a frosted window\n   with the lights on behind it. */\n\nbody[data-islands-ui][data-islands-glass] [data-composer-card],\nbody[data-islands-ui] [data-composer-card] {\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\nbody[data-islands-ui] [data-menu-material][data-trigger-menu] > [aria-hidden='true'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-surface) 88%, transparent) 0%, color-mix(in srgb, var(--isl-surface) 80%, transparent) 100%) !important;\n  -webkit-backdrop-filter: blur(26px) saturate(150%) !important;\n  backdrop-filter: blur(26px) saturate(150%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.92),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.55),\n    inset 0 -10px 18px -16px rgba(17, 24, 39, 0.16) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][data-trigger-menu] > [aria-hidden='true'] {\n  background:\n    linear-gradient(180deg, color-mix(in srgb, var(--isl-surface) 92%, transparent) 0%, color-mix(in srgb, var(--isl-surface) 84%, transparent) 100%) !important;\n  -webkit-backdrop-filter: blur(26px) saturate(140%) !important;\n  backdrop-filter: blur(26px) saturate(140%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.12),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.06) !important;\n}\n\n/* The cards ride on the material, so they only need a hint of their own body -\n   enough to sit proud of the sheet, not enough to hide the blur under them. */\n\n/* ---- 40. Every menu wears the reasoning card's surface ---- */\n\n/* The reasoning card is the yardstick: 86% of the surface colour over a 20px\n   blur, one highlight along the top edge, a hairline ring, and a shadow that\n   falls in three steps. The three host menus - model list, permission grid and\n   the slash palette - each grew their own recipe while we were repairing them\n   one at a time, so none of them matched the card they sit beside.\n\n   The panel keeps no fill of its own; only its masked child paints, which is\n   what lets the blur see the transcript instead of a flat sheet. The ring is\n   drawn as a zero-offset shadow rather than a border, so the panel does not\n   shift by a pixel when it appears. */\n\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'],\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']) {\n  background: transparent !important;\n  border-radius: 16px !important;\n  box-shadow:\n    0 0 0 1px var(--isl-border-soft),\n    0 1px 2px -1px rgba(17, 24, 39, 0.10),\n    0 12px 30px -16px rgba(17, 24, 39, 0.30) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'],\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']) {\n  box-shadow:\n    0 0 0 1px rgba(255, 255, 255, 0.07),\n    0 1px 2px -1px rgba(0, 0, 0, 0.45),\n    0 14px 32px -18px rgba(0, 0, 0, 0.62) !important;\n}\n\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']) > [aria-hidden='true'],\nbody[data-islands-ui] [data-menu-material][data-trigger-menu] > [aria-hidden='true'] {  -webkit-backdrop-filter: blur(20px) saturate(150%) !important;\n  backdrop-filter: blur(20px) saturate(150%) !important;}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']) > [aria-hidden='true'],\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][data-trigger-menu] > [aria-hidden='true'] {  -webkit-backdrop-filter: blur(26px) saturate(140%) !important;\n  backdrop-filter: blur(26px) saturate(140%) !important;}\n\n/* ---- 41. The menu material samples the page, not an empty group ---- */\nbody[data-islands-ui] [data-menu-material] {\n  isolation: auto !important;\n}\nbody[data-islands-ui] [data-menu-material] > [aria-hidden='true'] {\n  -webkit-backdrop-filter: blur(16px) saturate(150%) !important;\n  backdrop-filter: blur(16px) saturate(150%) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material] > [aria-hidden='true'] {\n  -webkit-backdrop-filter: blur(18px) saturate(140%) !important;\n  backdrop-filter: blur(18px) saturate(140%) !important;\n}\n\n/* ---- 42. The menus wear the reasoning card finish ---- */\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']) > [aria-hidden='true'],\nbody[data-islands-ui] [data-menu-material][data-trigger-menu] > [aria-hidden='true'] {\n  background: var(--isl-surface) !important;\n  background-image: none !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.86) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']) > [aria-hidden='true'],\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][data-trigger-menu] > [aria-hidden='true'] {\n  background: var(--isl-surface) !important;\n  background-image: none !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10) !important;\n}\n/* ---- 43. The palette follows the composer, four cards to a row ---- */\n\n/* The palette was pinned to a 424px sheet because it laid its commands out as a\n   two-column grid, and the composer it hangs from is roughly twice that wide, so\n   the sheet sat under a band of empty card. It now takes the composer's own\n   width - the overlay anchor is exactly that box - and lays four cards to a row,\n   which keeps the whole palette about as tall as the composer instead of\n   climbing the transcript. Past three rows the list scrolls. */\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] {\n  width: auto !important;\n  max-width: none !important;\n  max-height: none !important;\n  padding: 8px !important;\n  border-radius: 18px !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] > [role='listbox'] {\n  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;\n  gap: 5px !important;\n  /* The host lays each section heading inside this same grid as its own row, so a\n     card-row budget has to count them: three rows of 54px cards, the two 29px\n     headings that fall inside that span, and the four 5px gutters between them.\n     Sizing it as if the heading were a one-off margin sliced the third row in\n     half. A short window clamps it further. */\n  max-height: min(\n    calc(3 * 54px + 2 * 29px + 4 * 5px + 6px),\n    calc(100dvh - 220px)\n  ) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] > [role='listbox'] > [role='presentation'] {\n  padding: 5px 6px 1px !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] {\n  flex-wrap: wrap !important;\n  align-items: center !important;\n  align-content: center !important;\n  justify-content: flex-start !important;\n  gap: 2px 5px !important;\n  min-height: 54px !important;\n  padding: 8px 10px !important;\n  border-radius: 12px !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] > [class*='itemName'] {\n  flex: 0 1 auto !important;\n  max-width: 100% !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  white-space: nowrap !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] > [class*='itemAlias'] {\n  flex: 0 0 auto !important;\n  max-width: 55% !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] > [class*='itemDescription'] {\n  display: block !important;\n  flex: 1 1 100% !important;\n  min-width: 0 !important;\n  margin: 0 !important;\n  text-align: left !important;\n  white-space: nowrap !important;\n  overflow: hidden !important;\n  text-overflow: ellipsis !important;\n  align-self: stretch !important;\n}\n\n/* Restate the three states here. Section 39 wanted the cards to be a whisper so\n   the blur under them showed through, but the blur never fires (the panel is its\n   own backdrop root), so its near-white hover read as the card going blank while\n   the accent-tinted rest state looked like the highlight. Same selector, later\n   in the sheet, so these win. */\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'] {\n  background-color: transparent !important;\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 5%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 11%, #eaeef6) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.9),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.5),\n    inset 0 -6px 10px -9px rgba(17, 24, 39, 0.18),\n    0 1px 2px -1px rgba(17, 24, 39, 0.08) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option']:hover {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 10%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 20%, #e4eaf6) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.95),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.6),\n    inset 0 -6px 10px -9px rgba(17, 24, 39, 0.22),\n    0 2px 5px -2px rgba(17, 24, 39, 0.14) !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-trigger-menu] [role='option'][class*='active'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 12%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 24%, #e4eaf6) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.96),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 30%, transparent),\n    inset 0 -6px 10px -9px rgba(17, 24, 39, 0.2),\n    0 2px 6px -2px rgba(17, 24, 39, 0.16) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] [data-trigger-menu] [role='option'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 20%, rgba(255, 255, 255, 0.1)) 0%, color-mix(in srgb, var(--isl-accent) 9%, rgba(255, 255, 255, 0.03)) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.14),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.07),\n    0 1px 2px -1px rgba(0, 0, 0, 0.4) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] [data-trigger-menu] [role='option']:hover {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 30%, rgba(255, 255, 255, 0.12)) 0%, color-mix(in srgb, var(--isl-accent) 15%, rgba(255, 255, 255, 0.04)) 100%) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] [data-trigger-menu] [role='option'][class*='active'] {\n  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 34%, rgba(255, 255, 255, 0.13)) 0%, color-mix(in srgb, var(--isl-accent) 18%, rgba(255, 255, 255, 0.04)) 100%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.2),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 44%, transparent) !important;\n}\n\nbody[data-islands-ui]:not([data-islands-glass]) [data-composer-card] [data-trigger-menu] [role='option'] {\n  background-image: none !important;\n  background-color: color-mix(in srgb, var(--isl-accent) 8%, var(--isl-surface)) !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 7%, transparent) !important;\n}\n\nbody[data-islands-ui]:not([data-islands-glass]) [data-composer-card] [data-trigger-menu] [role='option']:hover {\n  background-color: color-mix(in srgb, var(--isl-accent) 14%, var(--isl-surface)) !important;\n}\n\nbody[data-islands-ui]:not([data-islands-glass]) [data-composer-card] [data-trigger-menu] [role='option'][class*='active'] {\n  background-color: color-mix(in srgb, var(--isl-accent) 20%, var(--isl-surface)) !important;\n  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 26%, transparent) !important;\n}\n\n/* ---- 44. Dialogs paint on one plate, never through one ---- */\n/* A host dialog is a floating card. Under the glass skin the alias tokens this\n   skin remaps feed the dialog shell, and several of them ship translucent: the\n   shell then paints at partial alpha over whatever the previous layer left on\n   screen, so the card text sits on top of ghosted text from the layer below.\n   The menus hit the same problem and now paint on one opaque plate (see\n   section 42); dialogs get the same treatment, plus no live backdrop, because\n   an animated transform on the shell already makes it a backdrop root and the\n   blur would sample an empty group anyway. */\nbody[data-islands-ui] [role='dialog'] {\n  background-color: var(--isl-surface) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\nbody[data-islands-ui] [role='alertdialog'] {\n  background-color: var(--isl-surface) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\n/* The scrim behind a dialog is a dim layer, not paint: keep it untinted so the\n   card's own edge stays readable. */\nbody[data-islands-ui] [role='presentation']:has(> [role='dialog']) {\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\n/* ---- 45. Dialog cards paint opaque, so nothing ghosts through ---- */\n/* Section 44 gave the dialog shell a solid plate, but the shell is only the\n   outer edge: the cards inside it still read the alias tokens this skin remaps\n   to 42-58% alpha, so each card paints at partial opacity over the shell and\n   its label sits on a ghost of the text underneath. Inside a dialog the stack\n   is already three layers deep (scrim, shell, card), which is one layer more\n   than a menu ever has, so the whole family is repinned to opaque values here.\n   Scope is the dialog itself, so menus and panels keep the lighter mix. */\nbody[data-islands-ui] [role='dialog'] {\n  --isl-fill-soft: var(--isl-surface);\n  --isl-fill-mid: var(--isl-surface);\n  --isl-fill-strong: var(--isl-surface);\n  --isl-fill-muted: var(--isl-surface-muted);\n  --dsw-alias-bg-layer-1: var(--isl-surface-muted);\n  --dsw-alias-bg-layer-2: var(--isl-surface-muted);\n  --dsw-alias-bg-layer-3: var(--isl-surface-muted);\n  --dsw-alias-bg-overlay: var(--isl-surface);\n  --dsw-alias-bg-module-platform: var(--isl-surface-muted);\n  --dsw-alias-settings-card-fill: var(--isl-surface);\n  --dsw-specific-tip: var(--isl-surface);\n  --dsw-specific-bubble: var(--isl-surface-muted);\n  --dsw-specific-selector: var(--isl-surface-muted);\n  --dsw-alias-button-elevated-fill: var(--isl-surface-muted);\n  --dsw-alias-button-floating-fill: var(--isl-surface);\n  --dsw-alias-markdown-code-block: var(--isl-surface-muted);\n  --dsw-alias-markdown-inline-code: var(--isl-surface-muted);\n  --dsw-alias-menu-group-header-fill: var(--isl-surface-muted);\n}\n\n/* A card that carries state paints a step darker, not a step more transparent:\n   the host signals selection with a tinted fill, so give it an opaque tint. */\nbody[data-islands-ui] [role='dialog'] [class*='_card'] {\n  background-color: var(--isl-surface) !important;\n}\nbody[data-islands-ui] [role='dialog'] [class*='_cardActive'],\nbody[data-islands-ui] [role='dialog'] [class*='_card'][aria-selected='true'],\nbody[data-islands-ui] [role='dialog'] [class*='_card'][aria-checked='true'] {\n  background-color: color-mix(in srgb, var(--isl-accent) 10%, var(--isl-surface)) !important;\n}\n\n/* Footers and section dividers inside a dialog are hairlines on the same plate,\n   so they must not introduce their own translucent band. */\nbody[data-islands-ui] [role='dialog'] [class*='_cardFoot'] {\n  background-color: transparent !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [role='dialog'] [class*='_card'] {\n  background-color: var(--isl-surface-muted) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [role='dialog'] [class*='_cardActive'],\nbody[data-islands-ui][data-ds-dark-theme] [role='dialog'] [class*='_card'][aria-selected='true'],\nbody[data-islands-ui][data-ds-dark-theme] [role='dialog'] [class*='_card'][aria-checked='true'] {\n  background-color: color-mix(in srgb, var(--isl-accent) 22%, var(--isl-surface-muted)) !important;\n}\n\n/* ---- 46. A menu paints its own plate, on every layer the host may use ---- */\n/* Section 42 put the opaque plate on `[data-menu-material] > [aria-hidden]`,\n   which weighs (0,2,0). The command palette's material layer is also hit by an\n   earlier `[data-menu-material][data-trigger-menu] > [aria-hidden]` rule at\n   (0,3,0) that paints an 88%-opaque gradient, so the plate lost on weight and\n   the blur ran over a transparent layer: the transcript read straight through\n   the palette cards. These rules carry the same (0,3,0) weight as the gradient\n   they replace and sit last in the sheet, so the plate always wins. */\nbody[data-islands-ui] [data-menu-material] {\n  --dsw-menu-surface-fill: var(--isl-surface) !important;\n  --dsw-menu-backdrop-filter: none !important;\n}\n\nbody[data-islands-ui] [data-menu-material][data-trigger-menu] > [aria-hidden='true'],\nbody[data-islands-ui] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) > [aria-hidden='true'],\nbody[data-islands-ui] [data-menu-material] > div:first-child {\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.86) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][data-trigger-menu] > [aria-hidden='true'],\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])) > [aria-hidden='true'],\nbody[data-islands-ui][data-ds-dark-theme] [data-menu-material] > div:first-child {\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.06) !important;\n}\n\n/* ---- 47. The palette takes the composer's own width ---- */\n/* The palette does not float on its own anchor: it hangs from the composer's\n   overlay anchor, a box that is already exactly as wide as the card above it.\n   A width of 100% therefore tracks every resize of the window for free, with\n   no observer and no measured pixel. The host pins the sheet to 268px and\n   section 37's width:auto loses to section 36's grid rule on specificity, so\n   the size is restated here where it wins. The column count follows the room\n   instead of being fixed at four, which keeps the cards readable when the\n   composer is narrow and stops them from stretching into slabs when it is\n   wide. */\nbody[data-islands-ui] [data-composer-card] [data-menu-material][data-trigger-menu] {\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: 100% !important;\n  box-sizing: border-box !important;\n}\n\nbody[data-islands-ui] [data-composer-card] [data-menu-material][data-trigger-menu] > [role='listbox'] {\n  grid-template-columns: repeat(auto-fill, minmax(148px, 1fr)) !important;\n}\n\n\n\n/* ---- 49. The transcript shares the composer's measure ---- */\n\n/* The host caps the transcript column at `--dsh-chat-content-width`, then gives\n   the composer card `--dsh-chat-content-width + 32px` (16px clearance a side),\n   so the card is always one clearance wider than the text above it: two edges\n   that almost line up read as a misalignment at every window size. The column\n   is centred by `margin: 0 auto` and sized by `width: 100%`, so raising only its\n   cap to the card's own measure lines the two up without pinning a pixel value,\n   and both keep tracking the window and the width handle together. */\n\nbody[data-islands-ui] [data-chat-flow]:not([data-step-process-content]) {\n  max-width: var(--dsh-composer-card-max-width, 920px) !important;\n}\n\n/* ---- 50. The card floats; the counter is a caption on the island ---- */\n\n/* Section 59 takes the seat's paint away entirely, so the counter row no\n   longer shows a bar or a seam. That leaves the card to define itself: it\n   paints its own fill, radius and lift here, which keeps the input a card and\n   the counter a caption underneath it instead of one fused slab. Section 52\n   overrides this block in glass mode; what survives here is the classic\n   material's card. */\n\nbody[data-islands-ui][data-islands-glass] [data-composer-card],\nbody[data-islands-ui] [data-composer-card] {\n  background: var(--isl-composer-surface) !important;\n  border-radius: var(--dsw-radius-panel, 18px) !important;\n  border-color: transparent !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.86), 0 1px 2px -1px rgba(17, 24, 39, 0.08), 0 6px 16px -12px rgba(17, 24, 39, 0.16) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-composer-card] {\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.09), 0 1px 2px -1px rgba(0, 0, 0, 0.38), 0 6px 18px -14px rgba(0, 0, 0, 0.46) !important;\n}\n\n\n\n/* ---- 52. The composer is a sheet of frosted glass ---- */\n\n/* Section 50 made the card paint itself so the input would stop fusing with\n   the counter row underneath, and switched the filter off while it was there -\n   the card fell back to a solid plate and the glass disappeared.\n\n   The first attempt at bringing it back drew the finish too literally: a light\n   source in one corner, an accent-tinted foot, a wash sweeping across the body.\n   On a pale island every one of those tints lands as a visible colour - a lilac\n   smudge across the lower half of the card, which is worse than no glass at\n   all. Glass here is not a painted highlight; it is what the pane does to what\n   is behind it. So the card keeps exactly two things: a translucent white fill\n   and the blur. No gradients, no accent tint, no sheen sweep - the only\n   gradients left are white-on-white edges that read as thickness. */\n\n/* The card's edge was drawn three times over - a 1px border, a 1px inset\n   ring, a 1px outer ring, and on the top edge an extra inset highlight on top\n   of the border. Stacked, those read as a 2-3px frame, which on a card this\n   size is a drawn line rather than a pane of glass. One hairline border and\n   the lift shadow are the whole edge; the fill and the blur do the rest. */\n\nbody[data-islands-ui][data-islands-glass] [data-composer-card] {\n  background-color: rgba(255, 255, 255, 0.84) !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.62) !important;\n  border-radius: var(--isl-composer-radius, 10px) !important;\n  box-shadow:\n    0 1px 2px -1px rgba(17, 24, 39, 0.07),\n    0 10px 22px -18px rgba(17, 24, 39, 0.16) !important;\n  -webkit-backdrop-filter: blur(26px) saturate(150%) !important;\n  backdrop-filter: blur(26px) saturate(150%) !important;\n}\n\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  background-color: color-mix(in srgb, var(--isl-surface) 90%, transparent) !important;\n  background-image: none !important;\n  border-color: rgba(255, 255, 255, 0.1) !important;\n  box-shadow:\n    0 1px 2px -1px rgba(0, 0, 0, 0.3),\n    0 10px 22px -18px rgba(0, 0, 0, 0.42) !important;\n  -webkit-backdrop-filter: blur(26px) saturate(140%) !important;\n  backdrop-filter: blur(26px) saturate(140%) !important;\n}\n\n\n\n/* ---- 59. The seat is nothing; the card floats on the island ---- */\n\n/* This strip has been through a colour, a wash, a canvas tint and a blur, and\n   every one of them was still a surface the eye could find - on the landing\n   page a grey band across empty space, in dark mode a plate under the card.\n   The user's answer was the right one: stop giving it a surface at all. The\n   seat keeps no background, no filter and no pseudo-element, so whatever is\n   behind it is simply what is there. The card's own shadow separates it from\n   the counter row; nothing else is needed. */\n\nbody[data-islands-ui] [class*='composerSeat'] {\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 0 !important;\n  box-shadow: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  -webkit-mask-image: none !important;\n  mask-image: none !important;\n  clip-path: none !important;\n}\n\nbody[data-islands-ui] [class*='composerSeat']::before,\nbody[data-islands-ui] [class*='composerSeat']::after {\n  content: none !important;\n  display: none !important;\n  background: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\n\n/* ---- 60. The start page cards lift off the page by light, not by grey ---- */\n\n/* Two attempts went wrong before this one, and both for the same reason: the\n   fill was a NEUTRAL wash painted over a warm page. Black at 3.5% turns\n   rgb(247,247,239) into rgb(239,239,230) - four levels darker and several\n   degrees colder, so the tile reads as dirty grey card stock instead of paper.\n   Any accent mix is worse: a colour cast over a large quiet panel reads as a\n   gradient even when there is no gradient in the CSS.\n\n   So the tile is built the other way round: it is LIGHTER than the page, pure\n   white at 70%, which keeps the page's warmth underneath and lifts the tile a\n   few levels the way a sheet of paper lifts off a desk. Separation comes from\n   the skin's own hairline (--isl-border-soft), not from a shadow. */\n\nbody[data-islands-ui] [data-sidebar-right-guide-entry],\nbody[data-islands-ui] [data-guide-more],\nbody[data-islands-ui][data-islands-glass] [data-sidebar-right-guide-entry],\nbody[data-islands-ui][data-islands-glass] [data-guide-more] {\n  background-color: rgba(255, 255, 255, 0.7) !important;\n  background-image: none !important;\n  border: 1px solid var(--isl-border-soft) !important;\n  box-shadow: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\nbody[data-islands-ui] [data-sidebar-right-guide-entry]::before,\nbody[data-islands-ui] [data-sidebar-right-guide-entry]::after,\nbody[data-islands-ui] [data-guide-more]::before,\nbody[data-islands-ui] [data-guide-more]::after {\n  background-image: none !important;\n  box-shadow: none !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-sidebar-right-guide-entry],\nbody[data-islands-ui][data-ds-dark-theme] [data-guide-more] {\n  background-color: rgba(255, 255, 255, 0.055) !important;\n  border-color: rgba(255, 255, 255, 0.08) !important;\n}\n\nbody[data-islands-ui] [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui] [data-guide-more]:hover,\nbody[data-islands-ui][data-islands-glass] [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui][data-islands-glass] [data-guide-more]:hover {\n  background-color: rgba(255, 255, 255, 0.92) !important;\n  border-color: var(--isl-border) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-guide-more]:hover {\n  background-color: rgba(255, 255, 255, 0.095) !important;\n  border-color: rgba(255, 255, 255, 0.13) !important;\n}\n\n/* ---- 61. Session rows are glass keys on the sidebar island ---- */\n/* The selected session was a 6%-alpha wash on painted paper: a tint with no\n   material behind it, so it read as a green sticker rather than a key cut from\n   the same glass as the composer. The sidebar island already opts out of\n   isolation, so a filter here samples the canvas wash instead of an empty\n   group. Give each row a translucent plate and a lit rim, and let the selected\n   one drink a shade deeper - the same recipe the composer pills use. */\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow'] {\n  border-radius: 10px !important;\n  background: color-mix(in srgb, var(--isl-accent) 5%, rgba(255, 255, 255, 0.55)) !important;\n  -webkit-backdrop-filter: blur(12px) saturate(140%) !important;\n  backdrop-filter: blur(12px) saturate(140%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.72),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.42),\n    0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n}\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 9%, rgba(255, 255, 255, 0.68)) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.86),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.54),\n    0 2px 5px -2px rgba(17, 24, 39, 0.14) !important;\n}\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  background: color-mix(in srgb, var(--isl-accent) 16%, rgba(255, 255, 255, 0.74)) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.92),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 22%, rgba(255, 255, 255, 0.52)),\n    0 1px 3px -1px rgba(17, 24, 39, 0.16) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'] {\n  background: color-mix(in srgb, var(--isl-accent) 8%, rgba(255, 255, 255, 0.07)) !important;\n  -webkit-backdrop-filter: blur(14px) saturate(130%) !important;\n  backdrop-filter: blur(14px) saturate(130%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.10),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.06),\n    0 1px 2px -1px rgba(0, 0, 0, 0.40) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 18%, rgba(255, 255, 255, 0.11)) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  background: color-mix(in srgb, var(--isl-accent) 26%, rgba(255, 255, 255, 0.14)) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.18),\n    inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 40%, rgba(255, 255, 255, 0.12)),\n    0 1px 3px -1px rgba(0, 0, 0, 0.50) !important;\n}\n\n/* ---- 62. Sidebar guide cards wear the session-row glass ---- */\n/* The right rail's guide cards (file tree, context, terminal, git... ) were\n   flat 70% white tiles - the same shape the session rows had before section 61\n   turned them into glass. Give them the identical recipe: a translucent plate\n   that samples the island's canvas wash, a lit top edge, a hairline rim and a\n   soft foot. Hover lifts one shade, the way a session row does. Section 60's\n   flat fill is restated here with equal weight and later order, so it loses. */\nbody[data-islands-ui] [data-sidebar-right-guide-entry],\nbody[data-islands-ui] [data-guide-more],\nbody[data-islands-ui][data-islands-glass] [data-sidebar-right-guide-entry],\nbody[data-islands-ui][data-islands-glass] [data-guide-more] {\n  border-radius: 14px !important;\n  border-color: transparent !important;\n  background-color: color-mix(in srgb, var(--isl-accent) 6%, rgba(255, 255, 255, 0.02)) !important;\n  background-image: none !important;\n  -webkit-backdrop-filter: blur(16px) saturate(150%) !important;\n  backdrop-filter: blur(16px) saturate(150%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.96),\n    inset 0 -1px 0 rgba(255, 255, 255, 0.50),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.62),\n    0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n}\nbody[data-islands-ui] [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui] [data-guide-more]:hover,\nbody[data-islands-ui][data-islands-glass] [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui][data-islands-glass] [data-guide-more]:hover {\n  background-color: color-mix(in srgb, var(--isl-accent) 12%, rgba(255, 255, 255, 0.02)) !important;\n  background-image: none !important;\n  border-color: transparent !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.86),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.54),\n    0 2px 5px -2px rgba(17, 24, 39, 0.14) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-sidebar-right-guide-entry],\nbody[data-islands-ui][data-ds-dark-theme] [data-guide-more],\nbody[data-islands-ui][data-ds-dark-theme][data-islands-glass] [data-sidebar-right-guide-entry],\nbody[data-islands-ui][data-ds-dark-theme][data-islands-glass] [data-guide-more] {\n  background-color: color-mix(in srgb, var(--isl-accent) 4%, rgba(255, 255, 255, 0.02)) !important;\n  background-image: none !important;\n  border-color: transparent !important;\n  -webkit-backdrop-filter: blur(16px) saturate(140%) !important;\n  backdrop-filter: blur(16px) saturate(140%) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.10),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.06),\n    0 1px 2px -1px rgba(0, 0, 0, 0.40) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-guide-more]:hover,\nbody[data-islands-ui][data-ds-dark-theme][data-islands-glass] [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui][data-ds-dark-theme][data-islands-glass] [data-guide-more]:hover {\n  background-color: color-mix(in srgb, var(--isl-accent) 12%, rgba(255, 255, 255, 0.08)) !important;\n  background-image: none !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.16),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.10),\n    0 2px 5px -2px rgba(0, 0, 0, 0.50) !important;\n}\n\n/* ---- 75. Classic material drops the glass, for real ---- */\n/* Sections 61 and 62 paint the session rows and the right-rail cards as glass\n   for every mode. Switching to Classic only removed the data-islands-glass\n   attribute - nothing in those rules watched it, so the blur and the lit rims\n   stayed on screen. Restate both surfaces for :not([data-islands-glass]):\n   an opaque sheet from the live surface token, no backdrop filter, one quiet\n   hairline. Higher specificity and later order win over 61/62. */\nbody[data-islands-ui]:not([data-islands-glass]) [data-sidebar-right-guide-entry],\nbody[data-islands-ui]:not([data-islands-glass]) [data-guide-more] {\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  border: 1px solid var(--isl-border-soft) !important;\n  border-radius: 14px !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  box-shadow: 0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n}\nbody[data-islands-ui]:not([data-islands-glass]) [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui]:not([data-islands-glass]) [data-guide-more]:hover {\n  background-color: color-mix(in srgb, var(--isl-surface) 90%, var(--isl-accent)) !important;\n  border-color: var(--isl-border) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nbody[data-islands-ui]:not([data-islands-glass]) [data-islands-part~='list'] [class*='sessionRow'] {\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  border-radius: 10px !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n  box-shadow: 0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n}\nbody[data-islands-ui]:not([data-islands-glass]) [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  background-color: color-mix(in srgb, var(--isl-surface) 88%, var(--isl-accent)) !important;\n  border: 1px solid color-mix(in srgb, var(--isl-accent) 30%, transparent) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n/* Dark classic: same opaque idea on the charcoal surface. */\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-sidebar-right-guide-entry],\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-guide-more] {\n  background-color: var(--isl-surface) !important;\n  border-color: rgba(255, 255, 255, 0.10) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-sidebar-right-guide-entry]:hover,\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-guide-more]:hover {\n  background-color: color-mix(in srgb, var(--isl-surface) 90%, var(--isl-accent)) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'] {\n  background-color: var(--isl-surface) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  background-color: color-mix(in srgb, var(--isl-surface) 82%, var(--isl-accent)) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\n\n/* ---- 76. Classic material drops every live blur ---- */\n/* Switching to Classic only removes data-islands-glass. Sections 21-59 key on\n   body[data-islands-ui] alone, so their backdrop filters survived the switch:\n   the panel still sampled the transcript and read as glass even though the\n   attribute was gone. Kill every backdrop filter under the skin in Classic.\n   The three impossible :not(#…) pseudo-classes just raise specificity above\n   those rules; they match nothing and change no scope. Glass mode is untouched\n   because the :not([data-islands-glass]) guard stops matching there. */\nbody[data-islands-ui]:not([data-islands-glass]):not(#islN1):not(#islN2):not(#islN3) *,\nbody[data-islands-ui]:not([data-islands-glass]):not(#islN1):not(#islN2):not(#islN3) *::before,\nbody[data-islands-ui]:not([data-islands-glass]):not(#islN1):not(#islN2):not(#islN3) *::after {\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\n\n/* ---- 77. Selected session row: clean plate + leading accent rail ---- */\n/* Section 61 tinted the selected row with a 16%/74% wash; under the slate\n   palette that read as a muddy blue-grey sticker against the white sidebar.\n   Re-cut it as a clean pale plate with a crisp accent rail on the leading\n   edge: unmistakably selected, still light and glass-native. The old\n   inset 1px ring made a second frame on top of the row border - dropped it;\n   the leading rail alone marks selection. No gradient. */\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  background: color-mix(in srgb, var(--isl-accent) 11%, rgba(255, 255, 255, 0.90)) !important;\n  color: color-mix(in srgb, var(--isl-accent) 55%, #111827) !important;\n  box-shadow:\n    inset 3px 0 0 var(--isl-accent),\n    inset 0 1px 0 rgba(255, 255, 255, 0.95),\n    0 1px 3px -1px rgba(17, 24, 39, 0.10) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  background: color-mix(in srgb, var(--isl-accent) 22%, rgba(255, 255, 255, 0.11)) !important;\n  color: color-mix(in srgb, var(--isl-accent) 55%, #f9fafb) !important;\n  box-shadow:\n    inset 3px 0 0 var(--isl-accent),\n    inset 0 1px 0 rgba(255, 255, 255, 0.16),\n    0 1px 3px -1px rgba(0, 0, 0, 0.42) !important;\n}\nbody[data-islands-ui]:not([data-islands-glass]) [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  background-color: color-mix(in srgb, var(--isl-surface) 90%, var(--isl-accent)) !important;\n  box-shadow: inset 3px 0 0 var(--isl-accent), 0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n}\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  background-color: color-mix(in srgb, var(--isl-surface) 82%, var(--isl-accent)) !important;\n  box-shadow: inset 3px 0 0 var(--isl-accent), 0 1px 2px -1px rgba(0, 0, 0, 0.40) !important;\n}\n\n\n/* ---- 79. New-session button: a real glass plate for the primary action ---- */\n/* The new-session control was a bare transparent button (no bg, no border,\n   no shadow) sitting next to fully styled toolbar controls, so it read as\n   unstyled. Give it the same accent-tinted glass recipe as the other keys:\n   translucent plate, lit rim, quiet shadow, accent-weighted label. No gradient. */\nbody[data-islands-ui] button[class*='newSession'] {\n  background: color-mix(in srgb, var(--isl-accent) 16%, rgba(255, 255, 255, 0.88)) !important;\n  border: 1px solid color-mix(in srgb, var(--isl-accent) 28%, rgba(255, 255, 255, 0.72)) !important;\n  border-radius: 12px !important;\n  padding: 0 12px !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.94),\n    0 1px 3px -1px rgba(17, 24, 39, 0.14) !important;\n  color: color-mix(in srgb, var(--isl-accent) 62%, #111827) !important;\n  font-weight: 600 !important;\n  -webkit-backdrop-filter: blur(12px) saturate(140%) !important;\n  backdrop-filter: blur(12px) saturate(140%) !important;\n}\nbody[data-islands-ui] button[class*='newSession'] span,\nbody[data-islands-ui] button[class*='newSession'] svg {\n  color: inherit !important;\n}\nbody[data-islands-ui] button[class*='newSession']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 24%, rgba(255, 255, 255, 0.92)) !important;\n  border-color: color-mix(in srgb, var(--isl-accent) 40%, rgba(255, 255, 255, 0.78)) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.98),\n    0 2px 6px -2px rgba(17, 24, 39, 0.20) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] button[class*='newSession'] {\n  background: color-mix(in srgb, var(--isl-accent) 24%, rgba(255, 255, 255, 0.08)) !important;\n  border-color: color-mix(in srgb, var(--isl-accent) 42%, rgba(255, 255, 255, 0.14)) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.14),\n    0 1px 3px -1px rgba(0, 0, 0, 0.45) !important;\n  color: color-mix(in srgb, var(--isl-accent) 60%, #f9fafb) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] button[class*='newSession']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 34%, rgba(255, 255, 255, 0.11)) !important;\n}\n\n\n/* ---- 80. New-session button goes opaque in Classic ---- */\n/* Section 79 painted the new-session button as translucent accent glass\n   (alpha 0.90 + inset highlight + backdrop blur). Section 76 kills the blur in\n   Classic, but the translucent wash and the lit rim stayed, so the button kept\n   reading as glass in Classic while its neighbours were flat paper. Restate\n   it for :not([data-islands-glass]) with an opaque surface-derived plate and a\n   plain hairline - same shape, no glass. Higher specificity + later order win. */\nbody[data-islands-ui]:not([data-islands-glass]) button[class*='newSession'] {\n  background: color-mix(in srgb, var(--isl-surface) 86%, var(--isl-accent)) !important;\n  border: 1px solid var(--isl-border) !important;\n  box-shadow: 0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nbody[data-islands-ui]:not([data-islands-glass]) button[class*='newSession'] span,\nbody[data-islands-ui]:not([data-islands-glass]) button[class*='newSession'] svg {\n  color: inherit !important;\n}\nbody[data-islands-ui]:not([data-islands-glass]) button[class*='newSession']:hover {\n  background: color-mix(in srgb, var(--isl-surface) 76%, var(--isl-accent)) !important;\n  box-shadow: 0 2px 5px -2px rgba(17, 24, 39, 0.16) !important;\n}\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] button[class*='newSession'] {\n  background: color-mix(in srgb, var(--isl-surface) 80%, var(--isl-accent)) !important;\n  border-color: var(--isl-border) !important;\n  box-shadow: 0 1px 2px -1px rgba(0, 0, 0, 0.40) !important;\n}\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] button[class*='newSession']:hover {\n  background: color-mix(in srgb, var(--isl-surface) 70%, var(--isl-accent)) !important;\n}\n\n\n/* ---- 81. Accent tints sit on the warm paper, not on pure white ---- */\n/* The light palette is a warm off-white (#f8f6f0), but sections 61/77/79 mixed\n   the accent into pure #ffffff. A cool accent (classic blue, violet, aurora)\n   against pure white produced a cold, chalky tint that visibly separated from\n   the warm canvas - the \"the blue palette looks wrong\" report. Mix the accent\n   into the surface tone instead, and shave the accent weight so the hue stays\n   a hint rather than a wash. Same shape, no gradient. */\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-islands-part~='list'] [class*='sessionRow'] {\n  background: color-mix(in srgb, var(--isl-accent) 4%, var(--isl-surface)) !important;\n}\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-islands-part~='list'] [class*='sessionRow']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 7%, var(--isl-surface)) !important;\n}\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  background: color-mix(in srgb, var(--isl-accent) 9%, var(--isl-surface)) !important;\n}\nbody[data-islands-ui]:not([data-ds-dark-theme]) button[class*='newSession'] {\n  background: color-mix(in srgb, var(--isl-accent) 13%, var(--isl-surface)) !important;\n  border-color: color-mix(in srgb, var(--isl-accent) 24%, var(--isl-surface)) !important;\n}\nbody[data-islands-ui]:not([data-ds-dark-theme]) button[class*='newSession']:hover {\n  background: color-mix(in srgb, var(--isl-accent) 19%, var(--isl-surface)) !important;\n}\nbody[data-islands-ui]:not([data-ds-dark-theme]) [data-sidebar-right-guide-entry] {\n  background-color: color-mix(in srgb, var(--isl-accent) 3%, var(--isl-surface)) !important;\n}\n\n\n/* ---- 83. 经典蓝 owns its neutrals, like every other palette ---- */\n/* Section 2 defines canvas/surface/border neutrals for violet, emerald, amber,\n   rose, crimson, mist and aurora - but not for classic. applyPalette('classic')\n   removes data-islands-palette, so 经典蓝 alone fell through to the 1b eye-\n   comfort base: warm paper #edeae3/#f8f6f0 under a cool #4176e6 accent. Blue\n   islands on beige paper is exactly the mismatch that was reported. Give the\n   classic slot a cool neutral ramp at the same luminance, so all nine palettes\n   are structurally identical: the accent and the paper always belong together.\n   Higher specificity than 1b (extra :not) and later order, so it wins. */\nbody[data-islands-ui]:not([data-islands-palette]):not([data-ds-dark-theme]) {\n  --isl-canvas: #eceff4;\n  --isl-surface: #fbfcfe;\n  --isl-surface-muted: #f1f4f9;\n  --isl-surface-sunken: #e4e9f1;\n  --isl-border-soft: rgba(30, 45, 75, 0.07);\n  --isl-border: rgba(30, 45, 75, 0.11);\n  --isl-border-strong: rgba(30, 45, 75, 0.17);\n  --isl-hover: rgba(30, 45, 75, 0.055);\n  --isl-active: rgba(30, 45, 75, 0.09);\n}\nbody[data-islands-ui]:not([data-islands-palette])[data-ds-dark-theme] {\n  --isl-canvas: #14171d;\n  --isl-surface: #1e222a;\n  --isl-surface-muted: #262b34;\n  --isl-surface-sunken: #171a20;\n  --isl-border-soft: rgba(200, 212, 232, 0.07);\n  --isl-border: rgba(200, 212, 232, 0.11);\n  --isl-border-strong: rgba(200, 212, 232, 0.18);\n  --isl-hover: rgba(200, 212, 232, 0.06);\n  --isl-active: rgba(200, 212, 232, 0.10);\n}\n\n\n/* ---- 84. The default canvas gradient follows the classic neutrals ---- */\n/* The default-palette frame carried a hard-coded warm beige gradient\n   (#e6e0d1 -> #f5f1e6 -> #e2e7d7). Section 83 recoloured the classic neutrals\n   to a cool ramp, but background-image beats background-color, so the canvas\n   stayed beige and the blue accent still sat on warm paper. The gradient above\n   is now cool; this restates it for Classic material too, where section 76\n   strips the glass wash and would otherwise leave the image alone. */\nbody[data-islands-ui]:not([data-ds-dark-theme]):not([data-islands-palette]) [data-islands-part~='layout-frame'] {\n  background-color: var(--isl-canvas) !important;\n}\n\n\n/* ---- 85. Session rows own their focus state ---- */\n/* The host still paints a focus ring on the session row its router last\n   touched, and the ring lands OUTSIDE the row's own rounded plate - in dark\n   mode it reads as a stray empty box floating at the bottom of the list. The\n   skin already signals selection with the accent plate and the leading rail,\n   so the host ring is pure noise: drop every outline inside the list and let\n   the plate do the talking. */\nbody[data-islands-ui] [data-islands-part~='list'] a:focus,\nbody[data-islands-ui] [data-islands-part~='list'] a:focus-visible,\nbody[data-islands-ui] [data-islands-part~='list'] button:focus,\nbody[data-islands-ui] [data-islands-part~='list'] button:focus-visible,\nbody[data-islands-ui] [data-islands-part~='list'] [tabindex]:focus,\nbody[data-islands-ui] [data-islands-part~='list'] [tabindex]:focus-visible,\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow']:focus,\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow']:focus-visible,\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow'] *:focus,\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow'] *:focus-visible {\n  outline: none !important;\n  outline-offset: 0 !important;\n}\n\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow']:focus-visible,\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow'][class*='selected']:focus-visible {\n  box-shadow:\n    inset 3px 0 0 var(--isl-accent),\n    0 1px 3px -1px rgba(17, 24, 39, 0.14) !important;\n}\n\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow']:focus-visible,\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'][class*='selected']:focus-visible {\n  box-shadow:\n    inset 3px 0 0 var(--isl-accent),\n    0 1px 3px -1px rgba(0, 0, 0, 0.45) !important;\n}\n/* ---- 86. Three panels wear the session-list skin ---- */\n/* The centre conversation panel, the right guide panel and the left\n   sidebar plate kept a different radius and fill from the session rows,\n   so the three frames read as unrelated cards. Pin all three to the same\n   tokens the session rows use: surface colour, hairline border, soft\n   shadow and the 10px radius. Glass mode keeps its own recipe higher up;\n   this only restates the classic (non-glass) plates. */\nbody[data-islands-ui] [data-islands-part~='center-column'],\nbody[data-islands-ui] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  border-radius: 10px !important;\n}\nbody[data-islands-ui]:not([data-islands-glass]) [data-islands-part~='center-column'],\nbody[data-islands-ui]:not([data-islands-glass]) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui]:not([data-islands-glass]) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui]:not([data-islands-glass]) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background: var(--isl-surface) !important;\n  background-image: none !important;\n  border: 1px solid var(--isl-border-soft) !important;\n  box-shadow: 0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n}\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-islands-part~='center-column'],\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background: var(--isl-surface) !important;\n  background-image: none !important;\n  border-color: rgba(255, 255, 255, 0.08) !important;\n  box-shadow: 0 1px 2px -1px rgba(0, 0, 0, 0.40) !important;\n}\n/* ---- 87. Session rows drop every decorative frame ---- */\n/* In dark mode the 1px inset ring on each session row reads as a stack of\n   empty boxes - ten outlined plates down the sidebar. The rows already carry\n   their state in the background wash, and the selected row keeps its leading\n   accent rail, so every border/highlight ring is noise. Strip borders and\n   shadows from all rows; selected and focused rows keep only the rail. */\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow'],\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow']:hover,\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'],\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow']:hover,\nbody[data-islands-ui]:not([data-islands-glass]) [data-islands-part~='list'] [class*='sessionRow'],\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'] {\n  border: none !important;\n  box-shadow: none !important;\n}\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow'][class*='selected'],\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'][class*='selected'],\nbody[data-islands-ui]:not([data-islands-glass]) [data-islands-part~='list'] [class*='sessionRow'][class*='selected'],\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow'][class*='selected'] {\n  border: none !important;\n  box-shadow: inset 3px 0 0 var(--isl-accent) !important;\n}\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow']:focus-visible,\nbody[data-islands-ui][data-ds-dark-theme] [data-islands-part~='list'] [class*='sessionRow']:focus-visible {\n  box-shadow: inset 3px 0 0 var(--isl-accent) !important;\n}\n/* ---- 88. Only the selected session row owns a background ---- */\n/* Every row was tinted with an accent wash, so the sidebar read as a stack of\n   little coloured plates even in dark mode. Now only the selected row keeps its\n   background; the rest sit directly on the surface, including on hover. Two\n   impossible :not(#islN) pseudo-classes lift specificity above every earlier\n   row rule (glass/classic/light/dark/hover) without changing what matches. */\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow']:not([class*='selected']):not(#islN1):not(#islN2),\nbody[data-islands-ui] [data-islands-part~='list'] [class*='sessionRow']:not([class*='selected']):hover:not(#islN1):not(#islN2) {\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n/* ---- 89. New-session button: no frame, no ring ---- */\n/* Sections 79/80 drew a 1px border plus inset highlight rings around the\n   new-session control. With the session rows now frameless, that outlined pill\n   is the only box left in the sidebar and it reads as a stray frame. Drop the\n   border and every shadow ring in glass, classic, light and dark; keep only a\n   quiet tinted background so the primary action still reads as a button. Two\n   impossible :not(#islN) pseudo-classes lift specificity above 79/80. */\nbody[data-islands-ui] button[class*='newSession']:not(#islN1):not(#islN2),\nbody[data-islands-ui] button[class*='newSession']:hover:not(#islN1):not(#islN2),\nbody[data-islands-ui][data-ds-dark-theme] button[class*='newSession']:not(#islN1):not(#islN2),\nbody[data-islands-ui][data-ds-dark-theme] button[class*='newSession']:hover:not(#islN1):not(#islN2),\nbody[data-islands-ui]:not([data-islands-glass]) button[class*='newSession']:not(#islN1):not(#islN2),\nbody[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] button[class*='newSession']:not(#islN1):not(#islN2) {\n  border: none !important;\n  box-shadow: none !important;\n  outline: none !important;\n}\n\n/* ---- 90. The composer merges into the global surface ----\n   The composer kept painting itself pale (glass rgba(255,255,255,.84),\n   classic color-mix toward white) on top of a cool global surface, so it\n   read as a stray card. Let it wear the panel's own surface token; drop the\n   rim, lift and blur that only existed to separate two mismatched colours. */\nbody[data-islands-ui]:not(#islN1):not(#islN2) [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  border-color: transparent !important;\n  box-shadow: none !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\n/* ---- 91. Composer keeps a readable edge, no blur ----\n   Section 90 merged the fill into the surface but also removed every edge,\n   which left the input unreadable; the old glass blur (26px) made the rim\n   look smeared. Give the card back one hairline border and a quiet lift so\n   its outline is crisp, keep the fill on the global surface, and drop the\n   backdrop filter entirely. */\nbody[data-islands-ui]:not(#islN1):not(#islN2) [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  border: 1px solid var(--isl-border, rgba(17, 24, 39, 0.12)) !important;\n  border-radius: var(--isl-composer-radius, 10px) !important;\n  box-shadow: 0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  border-color: var(--isl-border, rgba(255, 255, 255, 0.14)) !important;\n  box-shadow: 0 1px 2px -1px rgba(0, 0, 0, 0.45) !important;\n}\n\n/* ---- 92. Composer card turns glass again ----\n   Sections 90/91 flattened the input into an opaque surface with a hard\n   rim.  Bring the glass back: a translucent fill plus a real backdrop blur,\n   but keep the hairline border and a soft inner highlight so the edge stays\n   crisp (the lesson from section 91).  Covers all four material/theme states\n   at equal specificity and relies on source order to win over 90/91. */\nbody[data-islands-ui]:not(#islN1):not(#islN2) [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  background-color: color-mix(in srgb, var(--isl-surface) 80%, transparent) !important;\n  background-image: var(--isl-glass-wash, none) !important;\n  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, 0.10)) !important;\n  border-radius: var(--isl-composer-radius, 10px) !important;\n  box-shadow: 0 4px 18px -6px rgba(17, 24, 39, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.55) !important;\n  -webkit-backdrop-filter: blur(20px) saturate(170%) !important;\n  backdrop-filter: blur(20px) saturate(170%) !important;\n}\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  background-color: color-mix(in srgb, var(--isl-surface) 74%, transparent) !important;\n  border-color: rgba(255, 255, 255, 0.14) !important;\n  box-shadow: 0 4px 20px -6px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;\n}\n\n/* ---- 93. Composer glass, no gradient ----\n   Section 92 layered --isl-glass-wash (a linear-gradient) into the card;\n   the user wants flat glass.  Keep the translucent fill and the real\n   backdrop blur, but drop every background image so the tone is a single\n   even wash.  Same selectors/specificity as 92, later source order wins. */\nbody[data-islands-ui]:not(#islN1):not(#islN2) [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  background-color: color-mix(in srgb, var(--isl-surface) 80%, transparent) !important;\n  background-image: none !important;\n  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, 0.10)) !important;\n  border-radius: var(--isl-composer-radius, 10px) !important;\n  box-shadow: 0 4px 18px -6px rgba(17, 24, 39, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.55) !important;\n  -webkit-backdrop-filter: blur(20px) saturate(170%) !important;\n  backdrop-filter: blur(20px) saturate(170%) !important;\n}\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  background-color: color-mix(in srgb, var(--isl-surface) 74%, transparent) !important;\n  border-color: rgba(255, 255, 255, 0.14) !important;\n  box-shadow: 0 4px 20px -6px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;\n}\n\n/* ---- 94. Dark composer drops its border ----\n   Section 93 gave the dark composer card a light hairline (rgba white .14);\n   the user wants it gone in dark mode.  Keep the border width so the box\n   does not shift, but make the colour transparent; keep the glass fill,\n   backdrop blur and inner highlight.  Same selectors as 93, later wins. */\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  border-color: transparent !important;\n}\n\n/* ---- 95. Composer flat, fused with background ----\n   Sections 92/93 turned the composer into translucent glass; the user now\n   wants its colour to sit flush with the global surface with no gradient at\n   all.  Use the same solid --isl-surface as the panels, kill every background\n   image and the backdrop blur (blur is what let underlying colours bleed\n   through as a pseudo-gradient).  Keep the light-mode hairline so the edge\n   stays readable, but leave the dark-mode border transparent (section 94). */\nbody[data-islands-ui]:not(#islN1):not(#islN2) [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, 0.10)) !important;\n  border-radius: var(--isl-composer-radius, 10px) !important;\n  box-shadow: 0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-composer-card],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-islands-glass][data-ds-dark-theme] [data-composer-card] {\n  border-color: transparent !important;\n  box-shadow: 0 1px 2px -1px rgba(0, 0, 0, 0.35) !important;\n}\n\n/* ---- 96. Three main panels fuse with the background ----\n   The composer card was just flattened to a single solid --isl-surface with\n   no gradient and no blur (section 95), and the user wants the three big\n   frames - left session list, centre conversation, right guide rail - to wear\n   that same material. Recut all three with the composer's exact recipe: solid\n   surface, no background image, no backdrop blur, only a whisper of a hairline\n   in light mode and none in dark. Two impossible :not(#…) pseudo-classes lift\n   specificity above section 86 and everything earlier; both material and\n   theme states are covered. */\nbody[data-islands-ui]:not(#islN1):not(#islN2) [data-islands-part~='center-column'],\nbody[data-islands-ui]:not(#islN1):not(#islN2) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui]:not(#islN1):not(#islN2) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui]:not(#islN1):not(#islN2) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background: var(--isl-surface) !important;\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  border-color: var(--isl-border-soft) !important;\n  border-radius: 10px !important;\n  box-shadow: 0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-islands-part~='center-column'],\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui]:not(#islN1):not(#islN2)[data-ds-dark-theme] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background: var(--isl-surface) !important;\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  border-color: transparent !important;\n  box-shadow: 0 1px 2px -1px rgba(0, 0, 0, 0.35) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n\n/* ---- 97. Glass returns, no gradient ----\n   Sections 95/96 flattened the composer and the three main panels to a solid\n   fill with backdrop-filter:none, which killed the glass. The user wants the\n   frosted look back, but still no gradient and no colour cast. Restore it with\n   a NEUTRAL translucent surface plus a real backdrop blur - the two things\n   that actually make glass. background-image stays none (no gradient), the\n   fill is the skin surface at partial alpha (no hue cast). One soft top\n   highlight + hairline keep the edge crisp. Three impossible :not(#…) lift\n   specificity above 95/96; all four material/theme states are covered. */\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3) [data-composer-card] {\n  background-color: color-mix(in srgb, var(--isl-surface) 82%, transparent) !important;\n  background-image: none !important;\n  border: 1px solid var(--isl-border-soft) !important;\n  border-radius: 16px !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.60), 0 6px 20px -10px rgba(17, 24, 39, 0.18) !important;\n  -webkit-backdrop-filter: blur(22px) saturate(160%) !important;\n  backdrop-filter: blur(22px) saturate(160%) !important;\n}\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3)[data-ds-dark-theme] [data-composer-card] {\n  background-color: color-mix(in srgb, var(--isl-surface) 76%, transparent) !important;\n  border-color: rgba(255, 255, 255, 0.08) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10), 0 6px 22px -10px rgba(0, 0, 0, 0.55) !important;\n  -webkit-backdrop-filter: blur(22px) saturate(150%) !important;\n  backdrop-filter: blur(22px) saturate(150%) !important;\n}\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='center-column'],\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background-color: color-mix(in srgb, var(--isl-surface) 84%, transparent) !important;\n  background-image: none !important;\n  border: 1px solid var(--isl-border-soft) !important;\n  border-radius: 10px !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.50), 0 4px 18px -10px rgba(17, 24, 39, 0.14) !important;\n  -webkit-backdrop-filter: blur(22px) saturate(160%) !important;\n  backdrop-filter: blur(22px) saturate(160%) !important;\n}\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3)[data-ds-dark-theme] [data-islands-part~='center-column'],\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3)[data-ds-dark-theme] [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3)[data-ds-dark-theme] [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui]:not(#islN1):not(#islN2):not(#islN3)[data-ds-dark-theme] [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background-color: color-mix(in srgb, var(--isl-surface) 78%, transparent) !important;\n  border-color: rgba(255, 255, 255, 0.07) !important;\n  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08), 0 4px 20px -10px rgba(0, 0, 0, 0.50) !important;\n  -webkit-backdrop-filter: blur(22px) saturate(150%) !important;\n  backdrop-filter: blur(22px) saturate(150%) !important;\n}\n/* ---- 98. Liquid glass for composer and three panels ----\n   Liquid glass = a deep translucent sheet, a real background blur, and a\n   stacked specular rim built from inset shadows (top gleam, bottom gleam,\n   hairline ring) plus a soft ambient shadow. No colour gradient anywhere:\n   the fill is the neutral skin surface at partial alpha, the highlights are\n   pure white at low alpha. Covers the composer card and all three main\n   frames. Classic material is restated opaque at the end so it stays flat. */\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-composer-card],\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background-color: color-mix(in srgb, var(--isl-surface) 72%, transparent) !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.58) !important;\n  box-shadow:\n    inset 0 1px 1px rgba(255, 255, 255, 0.92),\n    inset 0 -1px 1px rgba(255, 255, 255, 0.38),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.22),\n    0 8px 30px -10px rgba(17, 24, 39, 0.26) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(185%) brightness(1.04) !important;\n  backdrop-filter: blur(30px) saturate(185%) brightness(1.04) !important;\n}\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-composer-card],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background-color: color-mix(in srgb, var(--isl-surface) 64%, transparent) !important;\n  border-color: rgba(255, 255, 255, 0.16) !important;\n  box-shadow:\n    inset 0 1px 1px rgba(255, 255, 255, 0.16),\n    inset 0 -1px 1px rgba(255, 255, 255, 0.06),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.08),\n    0 10px 34px -10px rgba(0, 0, 0, 0.60) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(170%) brightness(1.06) !important;\n  backdrop-filter: blur(30px) saturate(170%) brightness(1.06) !important;\n}\nbody[data-islands-ui]:not([data-islands-glass]):not(#islN1):not(#islN2):not(#islN3) [data-composer-card],\nbody[data-islands-ui]:not([data-islands-glass]):not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='center-column'],\nbody[data-islands-ui]:not([data-islands-glass]):not(#islN1):not(#islN2):not(#islN3) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui]:not([data-islands-glass]):not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui]:not([data-islands-glass]):not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background-color: var(--isl-surface) !important;\n  background-image: none !important;\n  border-color: var(--isl-border-soft) !important;\n  box-shadow: 0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;\n  -webkit-backdrop-filter: none !important;\n  backdrop-filter: none !important;\n}\n/* ---- 99. Liquid glass rim thinned to a hairline ----\n   Section 98 stacked a 1px border plus three inset shadows (one of them a\n   1px ring), which read as a thick double/triple frame in the dark theme.\n   Keep the liquid fill and the 30px blur, but cut the rim down to ONE faint\n   hairline: a 1px semi-transparent border, and inset shadows reduced to a\n   soft top gleam and a soft foot - no inset 0 0 0 1px ring. */\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-composer-card],\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  border: 1px solid rgba(255, 255, 255, 0.22) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.62),\n    0 8px 24px -10px rgba(17, 24, 39, 0.22) !important;\n  -webkit-backdrop-filter: blur(30px) saturate(185%) brightness(1.04) !important;\n  backdrop-filter: blur(30px) saturate(185%) brightness(1.04) !important;\n}\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-composer-card],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  border-color: rgba(255, 255, 255, 0.10) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.09),\n    0 8px 26px -10px rgba(0, 0, 0, 0.50) !important;\n}\n\n\n/* ---- 100. Dark guide cards shed the bright rim (thin-frame pass) ---- */\nbody[data-islands-ui][data-ds-dark-theme] [data-sidebar-right-guide-entry]:not(#islN1):not(#islN2):not(#islN3),\nbody[data-islands-ui][data-ds-dark-theme] [data-guide-more]:not(#islN1):not(#islN2):not(#islN3) {\n  border-color: transparent !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.05),\n    0 1px 2px -1px rgba(0, 0, 0, 0.30) !important;\n}\nbody[data-islands-ui][data-ds-dark-theme] [data-sidebar-right-guide-entry]:hover:not(#islN1):not(#islN2):not(#islN3),\nbody[data-islands-ui][data-ds-dark-theme] [data-guide-more]:hover:not(#islN1):not(#islN2):not(#islN3) {\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.07),\n    0 2px 4px -2px rgba(0, 0, 0, 0.35) !important;\n}\n\n\n/* ---- 101. Composer reads as liquid glass in the light theme ----\n   Sections 98/99 gave the composer the same liquid recipe as the three main\n   frames, but at 72% (64% dark) alpha over a pale wallpaper the frost has\n   almost nothing to sample and the sheet reads as a flat panel. Drop the\n   fill further so the wallpaper actually shows through the blur, widen the\n   blur, and keep the SAME hairline rim from section 99 - no thick ring, no\n   gradient. The rim stays crisp while the body turns genuinely glassy. */\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3) [data-composer-card] {\n  background-color: color-mix(in srgb, var(--isl-surface) 52%, transparent) !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.22) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.62),\n    0 8px 24px -10px rgba(17, 24, 39, 0.22) !important;\n  -webkit-backdrop-filter: blur(36px) saturate(195%) brightness(1.05) !important;\n  backdrop-filter: blur(36px) saturate(195%) brightness(1.05) !important;\n}\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3) [data-composer-card] {\n  background-color: color-mix(in srgb, var(--isl-surface) 44%, transparent) !important;\n  border-color: rgba(255, 255, 255, 0.10) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.09),\n    0 8px 26px -10px rgba(0, 0, 0, 0.50) !important;\n  -webkit-backdrop-filter: blur(36px) saturate(180%) brightness(1.08) !important;\n  backdrop-filter: blur(36px) saturate(180%) brightness(1.08) !important;\n}\n\n\n/* ---- 102. Liquid glass for the three floating panels ---- */\n\n/* Sections 42/33 pinned the menus and the reasoning card back to an opaque\n   surface while the rest of the skin went liquid. Re-pour the glass-mode\n   versions: translucent fill so the wallpaper reads through the frost, a 36px\n   blur, a hairline rim and a single top gleam - the composer's recipe. Classic\n   mode keeps the opaque surface from 42/33 untouched. */\n\nbody[data-islands-ui][data-islands-glass] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui][data-islands-glass] [data-menu-material]:not([style*='--dsh-model-anchor']) > [aria-hidden='true'],\nbody[data-islands-ui][data-islands-glass] .isl-effortCard {\n  background: linear-gradient(160deg,\n    color-mix(in srgb, var(--isl-surface) 58%, transparent) 0%,\n    color-mix(in srgb, var(--isl-surface) 48%, transparent) 58%,\n    color-mix(in srgb, var(--isl-surface) 66%, var(--isl-accent)) 100%) !important;\n  -webkit-backdrop-filter: blur(36px) saturate(195%) brightness(1.05) !important;\n  backdrop-filter: blur(36px) saturate(195%) brightness(1.05) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.62),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.22),\n    0 14px 42px -14px rgba(17, 24, 39, 0.24) !important;\n}\n\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']) > [aria-hidden='true'],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme] .isl-effortCard {\n  background: linear-gradient(160deg,\n    color-mix(in srgb, var(--isl-surface) 50%, transparent) 0%,\n    color-mix(in srgb, var(--isl-surface) 40%, transparent) 58%,\n    color-mix(in srgb, var(--isl-surface) 58%, var(--isl-accent)) 100%) !important;\n  -webkit-backdrop-filter: blur(36px) saturate(180%) brightness(1.08) !important;\n  backdrop-filter: blur(36px) saturate(180%) brightness(1.08) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.14),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.08),\n    0 16px 46px -14px rgba(0, 0, 0, 0.58) !important;\n}\n\n\n/* ---- 103. Flat liquid glass for the floating panels ---- */\n\n/* 102 read as a gradient and let the transcript show through. Pour a single\n   flat tint instead - no gradient - at an opacity high enough that the blurred\n   text stays a soft wash instead of readable glyphs. The 36px frost stays. */\n\nbody[data-islands-ui][data-islands-glass] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui][data-islands-glass] [data-menu-material]:not([style*='--dsh-model-anchor']) > [aria-hidden='true'],\nbody[data-islands-ui][data-islands-glass] .isl-effortCard {\n  background: color-mix(in srgb, var(--isl-surface) 86%, transparent) !important;\n  background-image: none !important;\n  -webkit-backdrop-filter: blur(36px) saturate(195%) brightness(1.05) !important;\n  backdrop-filter: blur(36px) saturate(195%) brightness(1.05) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.62),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.22),\n    0 14px 42px -14px rgba(17, 24, 39, 0.24) !important;\n}\n\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-menu-material][style*='--dsh-model-anchor'] > [aria-hidden='true'],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-menu-material]:not([style*='--dsh-model-anchor']) > [aria-hidden='true'],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme] .isl-effortCard {\n  background: color-mix(in srgb, var(--isl-surface) 84%, transparent) !important;\n  background-image: none !important;\n  -webkit-backdrop-filter: blur(36px) saturate(180%) brightness(1.08) !important;\n  backdrop-filter: blur(36px) saturate(180%) brightness(1.08) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255, 255, 255, 0.14),\n    inset 0 0 0 1px rgba(255, 255, 255, 0.08),\n    0 16px 46px -14px rgba(0, 0, 0, 0.58) !important;\n}\n\n\n/* ---- 104. Thin the three panels top edge ---- */\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  border-color: rgba(255, 255, 255, 0.14) !important;\n  box-shadow: 0 6px 20px -10px rgba(17, 24, 39, 0.18) !important;\n}\n\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  border-color: rgba(255, 255, 255, 0.05) !important;\n  box-shadow: 0 6px 22px -10px rgba(0, 0, 0, 0.45) !important;\n}\n\n\n/* ---- 105. Make the glass read as glass ----\n   Section 104 flattened the panels to a bare hairline: no reflection plus a\n   near-solid backdrop meant the 30px blur looked like flat paint. Restore a\n   soft diagonal white reflection (NOT a colour gradient - the fill stays\n   neutral), one fine top gleam, and lower the fill alpha so the wallpaper\n   samples through and the blur becomes visible. Border stays a hairline. */\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background-color: color-mix(in srgb, var(--isl-surface) 56%, transparent) !important;\n  background-image: linear-gradient(135deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.05) 22%, rgba(255,255,255,0) 50%) !important;\n  border-color: rgba(255,255,255,0.18) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255,255,255,0.32),\n    0 8px 26px -10px rgba(17,24,39,0.22) !important;\n}\n\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background-color: color-mix(in srgb, var(--isl-surface) 48%, transparent) !important;\n  background-image: linear-gradient(135deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.025) 22%, rgba(255,255,255,0) 50%) !important;\n  border-color: rgba(255,255,255,0.11) !important;\n  box-shadow:\n    inset 0 1px 0 rgba(255,255,255,0.14),\n    0 8px 26px -10px rgba(0,0,0,0.50) !important;\n}\n\n/* ---- 106. No gradient on the glass panels ----\n   Section 105 laid a 135deg white sheen over the three panels to sell the\n   glass, but the user rejects the gradient. Drop it completely: a flat\n   translucent tint plus the existing 36px frost, hairline rim, top gleam and\n   shadow already read as glass, and now no colour or light gradient remains. */\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5):not(#islN6) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5):not(#islN6) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5):not(#islN6) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5):not(#islN6) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background-image: none !important;\n}\n\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5):not(#islN6) [data-islands-part~='center-column'],\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5):not(#islN6) [data-sidebar-right-panel][data-sidebar-right-open]:not([data-sidebar-right-panel='fullscreen']),\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5):not(#islN6) [data-islands-part~='sidebar-root']:not([data-islands-part~='sidebar-collapsed'])::after,\nbody[data-islands-ui][data-islands-glass][data-ds-dark-theme]:not(#islN1):not(#islN2):not(#islN3):not(#islN4):not(#islN5):not(#islN6) [data-islands-part~='layout-frame'][data-sidebar-drawer] [data-islands-part~='sidebar-root']::after {\n  background-image: none !important;\n}\n\n";

    /* ---- Islands Dock: composer dock status bar + chime panel ---- */
    const ISL_DOCK_CSS = `
    /* ------------------------------------------------------------------
     * 07-dock.css — status dock beneath the composer (context · account ·
     * release · online · chime · token saver) and the chime panel it opens.
     * Every rule is scoped to a mounted skin; nothing renders while off.
     * ------------------------------------------------------------------ */
    /* Slot entries are wrapped in a display:contents anchor, so the native
       ContextMeter is still a direct child of the dock — match it by the
       skin's presence anywhere inside the dock rather than as a sibling. */
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) > span[style*="anchor-name"]:not([data-composer-stat]),
    [data-composer-dock]:has([data-isl-dock-dom]) > span[style*="anchor-name"]:not([data-composer-stat]) {
      display: none !important;
    }

    /* The shell dock under the composer is a centred flex row whose width is
       only its content's width. With our status bar mounted it should span
       exactly the composer card: 100% of the InputBar root's content box
       (already inset by --dsh-composer-side-clearance) but never wider than
       --dsh-composer-card-max-width, the same cap the card itself uses. Both
       boxes are border-box, so the capsule's two ends line up with the dialog
       on every window width and never stick out past it. */
    /* The host dock row itself is the capsule. Its native stats (the token
       counter, and activity when the host reports one) are siblings of our
       slot entry, so painting the capsule on the row is what puts every
       status item in one shell instead of leaving the native readouts outside.
       Its width tracks the composer card and its content box drives the
       container queries below. */
    /* Classic material: a quiet solid companion to the input card. No blur,
       no sheen and no translucency — switching the skin to 经典 must also
       switch this bar back to the original opaque surface. --isl-dock-frame-
       width is measured from the real [data-composer-card] by installDockDom;
       the percentage + cap below are the no-JS/first-paint fallback. */
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]),
    [data-composer-dock]:has([data-isl-dock-dom]) {
      box-sizing: border-box;
      width: var(--isl-dock-frame-width, 100%);
      max-width: var(--dsh-composer-card-max-width, 100%);
      min-height: 0;
      height: 30px;
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      margin: 4px auto 4px;
      padding: 0 10px;
      border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, 0.08));
      border-radius: 10px;
      background: var(--isl-surface, #ffffff);
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
      box-shadow: 0 1px 2px rgba(17, 24, 39, 0.04);
      overflow: hidden;
      font-size: 10px;
      line-height: 16px;
      letter-spacing: 0.01em;
      color: var(--dsw-alias-label-tertiary, #8a8f98);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      user-select: none;
      container-type: inline-size;
      container-name: isl-dock;
    }

    /* Dark classic stays fully solid; only a hairline separates it from the
       canvas. No white inset highlight that would read as a glass rim. */
    body[data-islands-ui][data-ds-dark-theme] [data-composer-dock]:has([data-isl-dock-status]),
    body[data-islands-ui][data-ds-dark-theme] [data-composer-dock]:has([data-isl-dock-dom]) {
      border-color: var(--isl-border-soft, rgba(255, 255, 255, 0.08));
      background: var(--isl-surface, #1c222b);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.22);
    }

    /* Glass material (light): the small frosted companion, unchanged from the
       light look that already sat comfortably under the card. */
    body[data-islands-ui][data-islands-glass] [data-composer-dock]:has([data-isl-dock-status]),
    body[data-islands-ui][data-islands-glass] [data-composer-dock]:has([data-isl-dock-dom]) {
      border-color: color-mix(in srgb, var(--isl-border-strong, rgba(128, 138, 152, 0.28)) 70%, transparent);
      background: color-mix(in srgb, var(--isl-surface, #ffffff) 78%, transparent);
      -webkit-backdrop-filter: blur(22px) saturate(160%);
      backdrop-filter: blur(22px) saturate(160%);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.55),
        0 1px 2px rgba(17, 24, 39, 0.05),
        0 4px 14px -8px rgba(17, 24, 39, 0.18);
    }

    /* Glass material (dark): restrained frosted finish. Near-opaque fill,
       gentler blur without the high saturation that coloured the strip, a
       softer rim and only a trace of top light. It still matches the palette
       and theme through --isl-surface / --isl-border-*, but no longer glows
       or reads as a separate glass object under the composer. */
    body[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-composer-dock]:has([data-isl-dock-status]),
    body[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-composer-dock]:has([data-isl-dock-dom]) {
      border-color: color-mix(in srgb, var(--isl-border-strong, rgba(205, 214, 228, 0.17)) 42%, transparent);
      background: color-mix(in srgb, var(--isl-surface, #1c222b) 90%, transparent);
      -webkit-backdrop-filter: blur(12px) saturate(112%);
      backdrop-filter: blur(12px) saturate(112%);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.03),
        0 1px 2px rgba(0, 0, 0, 0.18);
    }

    /* Layout-transparent wrappers: our controls and the host's native stat
       pills become direct flex items of the capsule. The old nested Left /
       Right boxes used to absorb all spare width between themselves, which
       opened one growing hole between 充值 and 在线 on wide windows. */
    .isl-dock,
    .isl-dockLeft,
    .isl-dockRight {
      display: contents;
    }

    /* Native stat pills keep their real buttons, tooltips and dialogs; only
       their skin is aligned with our items so they read as part of the bar. */
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat],
    [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat] {
      flex: none;
      min-width: 0;
      display: inline-flex !important;
      align-items: center;
      font-size: inherit;
      line-height: inherit;
      letter-spacing: inherit;
      color: inherit;
      font-variant-numeric: inherit;
      white-space: nowrap;
    }
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat] button,
    [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat] button,
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat] [class*="_pill"],
    [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat] [class*="_pill"] {
      box-sizing: border-box;
      height: 22px;
      max-width: 100%;
      padding: 0 4px;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: inherit;
      font: inherit;
      font-variant-numeric: inherit;
      line-height: inherit;
      letter-spacing: inherit;
      white-space: nowrap;
      align-items: center;
      gap: 5px;
      display: inline-flex;
    }
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat] button,
    [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat] button {
      cursor: pointer;
      transition: background 0.16s ease, color 0.16s ease;
    }
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat] button:hover,
    [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat] button:hover,
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat] button[aria-expanded="true"],
    [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat] button[aria-expanded="true"] {
      background: var(--isl-hover);
      color: var(--dsw-alias-label-secondary, #555b66);
    }
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat] svg,
    [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat] svg {
      flex: none;
      width: 15px;
      height: 15px;
    }
    .isl-dockCtx {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      padding: 2px 6px 2px 5px;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: inherit;
      font: inherit;
      cursor: pointer;
      transition: background 0.16s ease, color 0.16s ease;
    }
    .isl-dockCtx:hover,
    .isl-dockCtx.is-open {
      background: var(--isl-hover);
      color: var(--dsw-alias-label-secondary, #555b66);
    }
    .isl-dockRing { flex: none; display: block; }
    .isl-dockRingTrack { fill: none; stroke: var(--isl-border-strong); stroke-width: 1.6; opacity: 0.9; }
    .isl-dockRingFill { fill: none; stroke: var(--isl-accent); stroke-width: 1.8; stroke-linecap: round; transition: stroke-dasharray 0.3s ease; }
    .isl-dockCtxPercent { font-weight: 600; color: var(--dsw-alias-label-secondary, #555b66); }
    .isl-dockCtxWord { color: var(--dsw-alias-label-tertiary, #8a8f98); }
    .isl-dockSep { display: none; }
    .isl-dockBalance { display: inline-flex; align-items: center; gap: 4px; }
    .isl-dockMuted { color: var(--dsw-alias-label-tertiary, #8a8f98); }
    .isl-dockAmount { font-weight: 600; color: var(--dsw-alias-label-secondary, #555b66); }
    .isl-dockLink {
      padding: 0 3px;
      border: 0;
      border-radius: 5px;
      background: none;
      color: var(--isl-accent);
      font: inherit;
      cursor: pointer;
    }
    .isl-dockLink:hover { text-decoration: underline; }
    .isl-dockVersion { flex: none; color: var(--dsw-alias-label-tertiary, #8a8f98); }
    .isl-dockOnline { flex: none; display: inline-flex; align-items: center; gap: 4px; }
    .isl-dockDot {
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: #33b469;
      box-shadow: 0 0 0 3px color-mix(in srgb, #33b469 18%, transparent);
    }
    .isl-dockOnline.is-offline .isl-dockDot { background: #b9bec8; box-shadow: none; }
    .isl-dockIconBtn {
      flex: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 22px;
      height: 22px;
      padding: 0;
      border: 0;
      border-radius: 999px;
      background: transparent;
      color: var(--dsw-alias-label-secondary, #555b66);
      cursor: pointer;
      transition: background 0.16s ease, color 0.16s ease, transform 0.16s ease;
    }
    .isl-dockIconBtn:hover { background: var(--isl-hover); color: var(--isl-accent); }
    .isl-dockIconBtn.is-open { background: color-mix(in srgb, var(--isl-accent) 13%, transparent); color: var(--isl-accent); }
    .isl-dockIconBtn.is-ringing svg { animation: isl-dock-ring 0.5s ease; transform-origin: 50% 12%; }
    @keyframes isl-dock-ring {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(-14deg); }
      55% { transform: rotate(11deg); }
      80% { transform: rotate(-5deg); }
    }
    .isl-dockSaver {
      display: inline-flex;
      align-items: center;
      flex: none;
      color: var(--dsw-alias-label-tertiary, #8a8f98);
    }
    .isl-dockSaverTag {
      flex: none;
      padding: 1px 5px;
      border-radius: 5px;
      background: var(--isl-hover);
      color: var(--dsw-alias-label-secondary, #6b7280);
      font-size: 9px;
      line-height: 14px;
      font-weight: 700;
      letter-spacing: 0.05em;
    }
    .isl-dockSaverText { display: none; }
    /* No item carries optical margin offsets anymore; the shared 4px gap is
       the single source of spacing between every pair. */
    .isl-dockLeft > *,
    .isl-dockRight > * {
      margin-left: 0;
      margin-right: 0;
    }

    /* Stable visual slots. Native activity mounts before our slot entry in
       the live host and usage mounts after it; explicit orders keep the bar
       in one predictable left-to-right sequence regardless of mount timing.
       DOM order and keyboard order are unchanged. */
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat="activity"],
    [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat="activity"] {
      order: 0;
    }
    .isl-dockCtx { order: 1; }
    .isl-dockSep { order: 2; }
    .isl-dockBalance { order: 3; }
    .isl-dockLink { order: 4; }
    .isl-dockVersion { order: 5; }
    .isl-dockOnline { order: 6; }
    .isl-dockRight > .isl-dockIconBtn { order: 7; }
    .isl-dockSaver { order: 8; }
    body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat="usage"],
    [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat="usage"] {
      order: 9;
    }

    /* Responsive capsule. At any fixed width every visible pair gets the SAME
       gap from space-between; growing the window simply breathes that gap out
       up to the shared card cap. When a new item appears at a breakpoint the
       gap drops to about 7px or more. Thresholds are measured against the real
       3.0.x native strings (rounds/steps/speed, token total + cache hit rate),
       with headroom for every number growing by an extra digit and a 100%
       cache-hit reading, without squeezing any pair below the 4px minimum.
       Trim decoration and the least important readouts first; native activity
       still has its full detail in the host/dashboard. At a content width of
       206px the context ring and both icon buttons remain alongside the token
       total; below 205px only the host's own token total remains. */
    @container isl-dock (max-width: 689px) {
      .isl-dockVersion { display: none; }
    }
    @container isl-dock (max-width: 642px) {
      .isl-dockSaver { display: none; }
    }
    @container isl-dock (max-width: 560px) {
      body[data-islands-ui] [data-composer-dock]:has([data-isl-dock-status]) [data-composer-stat="activity"],
      [data-composer-dock]:has([data-isl-dock-dom]) [data-composer-stat="activity"] { display: none !important; }
    }
    @container isl-dock (max-width: 406px) {
      .isl-dockOnline { display: none; }
    }
    @container isl-dock (max-width: 370px) {
      .isl-dockLink { display: none; }
    }
    @container isl-dock (max-width: 342px) {
      .isl-dockBalance,
      .isl-dockSep { display: none; }
    }
    @container isl-dock (max-width: 294px) {
      .isl-dockCtxWord { display: none; }
    }
    @container isl-dock (max-width: 252px) {
      .isl-dockCtx { display: none; }
    }
    @container isl-dock (max-width: 205px) {
      .isl-dock { display: none; }
    }


    /* ---- 提示音 panel (floating above the dock, anchored to the bell) ---- */
    .isl-chimePanel {
      position: fixed;
      z-index: 96;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: 9px;
      padding: 15px 15px 13px;
      border: 1px solid color-mix(in srgb, var(--isl-border-strong) 72%, transparent);
      border-radius: 18px;
      background: color-mix(in srgb, var(--isl-surface) 86%, transparent);
      -webkit-backdrop-filter: blur(30px) saturate(170%);
      backdrop-filter: blur(30px) saturate(170%);
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.55),
        0 24px 60px -18px rgba(17, 24, 39, 0.36),
        0 6px 18px -6px rgba(17, 24, 39, 0.14);
      color: var(--dsw-alias-label-secondary, #4b5563);
      font-size: 12px;
      line-height: 18px;
      text-align: left;
      animation: isl-chime-in 0.2s cubic-bezier(0.2, 0.8, 0.3, 1);
    }
    .isl-chimePanel *,
    .isl-ctxPop,
    .isl-ctxPop * { box-sizing: border-box; }
    body[data-islands-ui][data-ds-dark-theme] .isl-chimePanel {
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.06),
        0 28px 70px -18px rgba(0, 0, 0, 0.66),
        0 6px 18px -6px rgba(0, 0, 0, 0.42);
    }
    @keyframes isl-chime-in {
      from { opacity: 0; transform: translateY(6px) scale(0.985); }
      to { opacity: 1; transform: none; }
    }
    .isl-chimeHead { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; }
    .isl-chimeTitleWrap { display: flex; align-items: center; gap: 9px; min-width: 0; }
    .isl-chimeTitleDot {
      flex: none;
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #fff, var(--isl-accent));
      box-shadow: 0 0 0 4px color-mix(in srgb, var(--isl-accent) 14%, transparent);
    }
    .isl-chimeTitle { font-size: 15px; font-weight: 600; letter-spacing: 0.02em; color: var(--dsw-alias-label-primary, #1f2328); line-height: 20px; }
    .isl-chimeSub { font-size: 10.5px; line-height: 14px; color: var(--dsw-alias-label-tertiary, #8a8f98); }
    .isl-chimeClose {
      flex: none;
      width: 24px;
      height: 24px;
      padding: 0;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: var(--dsw-alias-label-tertiary, #8a8f98);
      font: inherit;
      font-size: 17px;
      line-height: 1;
      cursor: pointer;
    }
    .isl-chimeClose:hover { background: var(--isl-hover); color: var(--dsw-alias-label-primary, #1f2328); }
    .isl-chimeVolume {
      display: flex;
      align-items: center;
      gap: 9px;
      padding: 6px 10px;
      border: 1px solid var(--isl-border-soft);
      border-radius: 11px;
      background: color-mix(in srgb, var(--isl-surface-sunken) 70%, transparent);
      color: var(--dsw-alias-label-secondary, #6b7280);
    }
    .isl-chimeVolume svg { flex: none; }
    .isl-chimeSlider {
      flex: 1 1 auto;
      min-width: 0;
      height: 14px;
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      appearance: none;
      -webkit-appearance: none;
      cursor: pointer;
    }
    .isl-chimeSlider::-webkit-slider-runnable-track {
      height: 4px;
      border-radius: 999px;
      background: linear-gradient(
        to right,
        var(--isl-accent) 0 var(--isl-fill, 100%),
        var(--isl-border-strong) var(--isl-fill, 100%) 100%
      );
    }
    .isl-chimeSlider::-webkit-slider-thumb {
      -webkit-appearance: none;
      width: 14px;
      height: 14px;
      margin-top: -5px;
      border-radius: 50%;
      border: 1px solid color-mix(in srgb, var(--isl-accent) 65%, #fff);
      background: #fff;
      box-shadow: 0 1px 4px rgba(17, 24, 39, 0.25);
    }
    .isl-chimeSlider::-moz-range-track { height: 4px; border-radius: 999px; background: var(--isl-border-strong); }
    .isl-chimeSlider::-moz-range-progress { height: 4px; border-radius: 999px; background: var(--isl-accent); }
    .isl-chimeSlider::-moz-range-thumb { width: 12px; height: 12px; border-radius: 50%; border: 1px solid var(--isl-accent); background: #fff; }
    .isl-chimeVolumeValue {
      flex: none;
      width: 36px;
      text-align: right;
      font-size: 11.5px;
      font-weight: 600;
      color: var(--dsw-alias-label-secondary, #555b66);
      font-variant-numeric: tabular-nums;
    }
    .isl-chimeSectionLabel {
      margin-top: 1px;
      font-size: 10px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: var(--dsw-alias-label-tertiary, #8a8f98);
    }
    .isl-chimeEvents {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 3px 6px;
    }
    .isl-chimeEvent {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      min-width: 0;
      padding: 4px 6px 4px 7px;
      border-radius: 9px;
      transition: background 0.15s ease;
    }
    .isl-chimeEvent:hover { background: var(--isl-hover); }
    .isl-chimeEventLabel {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      padding: 0;
      border: 0;
      background: none;
      color: var(--dsw-alias-label-secondary, #4b5563);
      font: inherit;
      font-size: 12px;
      cursor: pointer;
      text-align: left;
      white-space: nowrap;
    }
    .isl-chimeEvent.is-on .isl-chimeEventLabel { color: var(--dsw-alias-label-primary, #1f2328); }
    .isl-chimeEventBullet {
      flex: none;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: var(--isl-border-strong);
      transition: background 0.15s ease, box-shadow 0.15s ease;
    }
    .isl-chimeEvent.is-on .isl-chimeEventBullet {
      background: var(--isl-accent);
      box-shadow: 0 0 0 3px color-mix(in srgb, var(--isl-accent) 16%, transparent);
    }
    .isl-badge {
      margin-left: 1px;
      padding: 0 4px;
      border-radius: 5px;
      background: color-mix(in srgb, var(--isl-accent) 14%, transparent);
      color: var(--isl-accent);
      font-size: 9px;
      line-height: 14px;
      font-weight: 600;
      letter-spacing: 0.02em;
    }
    .isl-switch {
      position: relative;
      flex: none;
      width: 30px;
      height: 17px;
      margin: 0;
      padding: 0;
      border: 1px solid var(--isl-border-strong);
      border-radius: 999px;
      background: var(--isl-surface-sunken);
      cursor: pointer;
      transition: background 0.18s ease, border-color 0.18s ease;
    }
    .isl-switch::after {
      content: '';
      position: absolute;
      top: 1px;
      left: 2px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: var(--isl-surface);
      box-shadow: 0 1px 2px rgba(17, 24, 39, 0.24);
      transition: transform 0.18s cubic-bezier(0.2, 0.8, 0.3, 1), background 0.18s ease;
    }
    .isl-switch[aria-checked="true"] {
      background: var(--isl-accent);
      border-color: color-mix(in srgb, var(--isl-accent) 78%, #000);
    }
    .isl-switch[aria-checked="true"]::after { transform: translateX(12px); background: #fff; }
    .isl-chimeTones {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 5px 6px;
    }
    .isl-tone {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
      padding: 5px 6px;
      border: 1px solid transparent;
      border-radius: 11px;
      background: transparent;
      color: var(--dsw-alias-label-secondary, #4b5563);
      font: inherit;
      cursor: pointer;
      text-align: left;
      transition: background 0.15s ease, border-color 0.15s ease;
    }
    .isl-tone:hover { background: var(--isl-hover); }
    .isl-tone.is-selected {
      background: color-mix(in srgb, var(--isl-accent) 9%, transparent);
      border-color: color-mix(in srgb, var(--isl-accent) 34%, transparent);
    }
    .isl-toneArt {
      position: relative;
      flex: none;
      width: 38px;
      height: 32px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 2.5px;
      border-radius: 9px;
      overflow: hidden;
      box-shadow: 0 2px 5px -2px rgba(17, 24, 39, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.5);
    }
    .isl-toneArt::after {
      content: '';
      position: absolute;
      inset: 0;
      background: radial-gradient(120% 90% at 20% 10%, rgba(255, 255, 255, 0.55), transparent 55%);
      pointer-events: none;
    }
    .isl-toneBar {
      display: block;
      width: 2.5px;
      border-radius: 2px;
      background: rgba(255, 255, 255, 0.92);
      box-shadow: 0 0 4px rgba(255, 255, 255, 0.35);
    }
    .isl-toneMeta { display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-width: 0; }
    .isl-toneName {
      max-width: 100%;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      font-size: 11.5px;
      font-weight: 500;
      line-height: 15px;
      color: var(--dsw-alias-label-secondary, #3f4652);
    }
    .isl-tone.is-selected .isl-toneName { color: var(--isl-accent); font-weight: 600; }
    .isl-tonePremium {
      padding: 0 4px;
      border-radius: 4px;
      background: linear-gradient(120deg, #f6c453, #e59a3a);
      color: #4a2c00;
      font-size: 8.5px;
      line-height: 12px;
      font-weight: 700;
      letter-spacing: 0.02em;
    }
    .isl-chimeNote {
      margin-top: 1px;
      padding-top: 9px;
      border-top: 1px solid var(--isl-border-soft);
      font-size: 10.5px;
      line-height: 16px;
      color: var(--dsw-alias-label-tertiary, #8a8f98);
    }

    /* ---- context popover (same numbers the native meter exposes) ---- */
    .isl-ctxPop {
      position: fixed;
      z-index: 95;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 13px 14px;
      border: 1px solid var(--isl-border);
      border-radius: 14px;
      background: color-mix(in srgb, var(--isl-surface) 90%, transparent);
      -webkit-backdrop-filter: blur(24px) saturate(160%);
      backdrop-filter: blur(24px) saturate(160%);
      box-shadow: 0 18px 44px -16px rgba(17, 24, 39, 0.32), 0 4px 12px -4px rgba(17, 24, 39, 0.12);
      color: var(--dsw-alias-label-secondary, #4b5563);
      font-size: 11.5px;
      line-height: 17px;
      text-align: left;
      animation: isl-chime-in 0.16s ease;
    }
    .isl-ctxPopHead { display: flex; align-items: center; justify-content: space-between; font-weight: 600; color: var(--dsw-alias-label-primary, #1f2328); }
    .isl-ctxPopHead strong { color: var(--isl-accent); font-variant-numeric: tabular-nums; }
    .isl-ctxPopFigures { font-size: 11px; color: var(--dsw-alias-label-tertiary, #8a8f98); font-variant-numeric: tabular-nums; }
    .isl-ctxPopBar { display: flex; height: 6px; border-radius: 999px; overflow: hidden; background: var(--isl-surface-sunken); }
    .isl-ctxPopBar span { display: block; height: 100%; min-width: 0; transition: width 0.25s ease; }
    .isl-ctxPopRows { display: flex; flex-direction: column; gap: 4px; }
    .isl-ctxPopRow { display: flex; align-items: center; gap: 6px; }
    .isl-ctxPopRow i { flex: none; width: 6px; height: 6px; border-radius: 2px; }
    .isl-ctxPopRow b { margin-left: auto; font-weight: 600; color: var(--dsw-alias-label-secondary, #555b66); font-variant-numeric: tabular-nums; }
    @media (prefers-reduced-motion: reduce) {
      .isl-chimePanel, .isl-ctxPop { animation: none; }
      .isl-dockIconBtn.is-ringing svg { animation: none; }
    }

    /* --- Session dashboard ------------------------------------------------ */
    .isl-dashPop {
      position: fixed;
      z-index: 95;
      padding: 0;
      border: 1px solid var(--isl-border-strong, var(--isl-border));
      border-radius: var(--isl-radius-lg, 16px);
      background: var(--isl-glass-surface-strong, var(--isl-surface));
      box-shadow: var(--isl-sheet-shadow, var(--isl-shadow-float, 0 18px 48px rgba(0,0,0,.22)));
      backdrop-filter: var(--isl-glass-blur, blur(26px) saturate(180%));
      -webkit-backdrop-filter: var(--isl-glass-blur, blur(26px) saturate(180%));
      color: var(--dsw-alias-label-primary, inherit);
      overflow: hidden;
      animation: islDashIn 0.16s ease-out;
    }
    @keyframes islDashIn { from { opacity: 0; transform: translateY(6px) scale(.985); } to { opacity: 1; transform: none; } }
    .isl-dash { display: flex; flex-direction: column; gap: 10px; padding: 13px 14px 14px; font-size: 12px; }
    .isl-dashHead { display: flex; align-items: center; justify-content: space-between; }
    .isl-dashHeadTitle { display: inline-flex; align-items: center; gap: 7px; font-size: 13px; font-weight: 650; letter-spacing: .01em; }
    .isl-dashHeadTitle svg { color: var(--isl-accent); }
    .isl-dashClose {
      display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px;
      border: 0; border-radius: 6px; background: transparent; cursor: pointer;
      color: var(--dsw-alias-label-tertiary, #8a8f98); font-size: 17px; line-height: 1;
    }
    .isl-dashClose:hover { background: var(--isl-hover); color: var(--dsw-alias-label-primary, inherit); }
    .isl-dashGauges { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .isl-dashGaugeCard {
      display: flex; align-items: center; gap: 10px; padding: 10px;
      border: 1px solid var(--isl-border-soft); border-radius: var(--isl-radius-md, 12px);
      background: var(--isl-surface-muted, rgba(0,0,0,.02));
    }
    .isl-dashGaugeMeta { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
    .isl-dashGaugeMeta strong { font-size: 12px; font-weight: 600; }
    .isl-dashGaugeMeta span { font-size: 10.5px; color: var(--dsw-alias-label-tertiary, #8a8f98); font-variant-numeric: tabular-nums; word-break: break-all; }
    .isl-dashRing { position: relative; flex: none; }
    .isl-dashRing svg { display: block; }
    .isl-dashRingValue {
      position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
      font-size: 15px; font-weight: 700; font-variant-numeric: tabular-nums;
    }
    .isl-dashSection { display: flex; flex-direction: column; gap: 6px; padding-top: 8px; border-top: 1px solid var(--isl-border-soft); }
    .isl-dashSectionTitle { font-size: 11px; font-weight: 600; color: var(--dsw-alias-label-secondary, #666); }
    .isl-dashSegBar { display: flex; height: 7px; border-radius: 999px; overflow: hidden; background: var(--isl-surface-sunken); }
    .isl-dashSegBar span { display: block; height: 100%; min-width: 0; transition: width 0.25s ease; }
    .isl-dashLegend { display: flex; flex-wrap: wrap; gap: 4px 12px; }
    .isl-dashLegendItem { display: inline-flex; align-items: center; gap: 5px; font-size: 10.5px; }
    .isl-dashLegendItem i { flex: none; width: 6px; height: 6px; border-radius: 2px; }
    .isl-dashLegendItem b { font-weight: 600; color: var(--dsw-alias-label-secondary, #555b66); font-variant-numeric: tabular-nums; }
    .isl-dashMetrics { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 12px; }
    .isl-dashMetric { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; font-size: 11px; }
    .isl-dashMetric span { color: var(--dsw-alias-label-tertiary, #8a8f98); }
    .isl-dashMetric b { font-weight: 600; font-variant-numeric: tabular-nums; }
    .isl-dashEmpty { font-size: 11px; color: var(--dsw-alias-label-tertiary, #8a8f98); padding: 2px 0; }
    @media (prefers-reduced-motion: reduce) { .isl-dashPop { animation: none; } }
`;

    const ISL_ACTIVITY_CSS = `
    /* Welcome-page activity card. All colours are scoped to this one overlay
       and derived from the active host/skin theme. While mounted, the component
       also joins the card to the welcome composition below it; every host-side
       change is attributed and reversible when the welcome phase ends. */
    .isl-activity {
      /* Every colour is derived from the host theme or the skin palette. No
         fixed green/cream palette and no separate hand-written dark colours:
         switching theme or accent recolours the whole card automatically. */
      --act-accent: var(--isl-accent, var(--dsw-alias-state-business-primary, #4176e6));
      --act-ink: var(--dsw-alias-label-primary, #1f252c);
      --act-muted: var(--dsw-alias-label-secondary, #5e6772);
      --act-soft: var(--dsw-alias-label-tertiary, #7b8590);
      --act-surface: var(--isl-surface, var(--dsw-alias-bg-layer-1, #f7fbfd));
      --act-surface-muted: var(--isl-surface-muted, var(--dsw-alias-bg-layer-2, #eaf4f8));
      --act-surface-sunken: var(--isl-surface-sunken, var(--dsw-alias-bg-layer-3, #d9ecf2));
      --act-accent-level: color-mix(in srgb, var(--act-accent) 72%, var(--act-ink));
      --act-border: var(--isl-border, var(--dsw-alias-border-l3, rgba(30, 110, 135, 0.14)));
      --act-border-soft: var(--isl-border-soft, rgba(30, 110, 135, 0.075));
      --act-bg: color-mix(in srgb, var(--act-surface) 90%, transparent);
      --act-bg2: color-mix(in srgb, var(--act-surface-muted) 80%, transparent);
      --act-glow: color-mix(in srgb, var(--act-accent) 10%, transparent);
      --act-control-bg: color-mix(in srgb, var(--act-surface-sunken) 78%, transparent);
      --act-control-border: var(--act-border-soft);
      --act-chip-bg: color-mix(in srgb, var(--act-surface) 34%, transparent);
      --act-chip-active: color-mix(in srgb, var(--act-accent) 11%, var(--act-surface));
      --act-active-ink: var(--act-accent-level);
      --act-chip-shadow: 0 1px 3px rgba(15, 36, 54, 0.15), inset 0 0 0 1px color-mix(in srgb, var(--act-accent) 18%, transparent);
      --act-option-bg: var(--act-surface);
      --act-tile-bg: color-mix(in srgb, var(--act-surface) 52%, transparent);
      --act-tile-border: var(--act-border-soft);
      --act-tile-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.32);
      --act-icon-sessions-bg: color-mix(in srgb, var(--act-accent) 15%, transparent);
      --act-icon-sessions-fg: var(--act-accent-level);
      --act-icon-days-bg: color-mix(in srgb, var(--act-accent) 11%, transparent);
      --act-icon-days-fg: color-mix(in srgb, var(--act-accent-level) 76%, var(--act-muted));
      --act-icon-workspaces-bg: color-mix(in srgb, var(--act-accent) 8%, transparent);
      --act-icon-workspaces-fg: color-mix(in srgb, var(--act-accent-level) 64%, var(--act-ink));
      --act-cell-0: color-mix(in srgb, var(--act-ink) 7%, transparent);
      --act-cell-1: color-mix(in srgb, var(--act-accent-level) 22%, var(--act-surface));
      --act-cell-2: color-mix(in srgb, var(--act-accent-level) 42%, var(--act-surface));
      --act-cell-3: color-mix(in srgb, var(--act-accent-level) 66%, var(--act-surface));
      --act-cell-4: color-mix(in srgb, var(--act-accent-level) 92%, var(--act-surface));
      --act-grid-line: color-mix(in srgb, var(--act-ink) 6%, transparent);
      --act-bar-from: var(--act-accent-level);
      --act-bar-to: color-mix(in srgb, var(--act-accent) 46%, #ffffff);
      --act-bar-glow: color-mix(in srgb, var(--act-accent) 28%, transparent);
      --act-bar-zero: color-mix(in srgb, var(--act-ink) 16%, transparent);
      --act-focus: var(--act-accent-level);
      --act-hover: color-mix(in srgb, var(--act-accent) 9%, transparent);
      /* One responsive height drives both views. The heatmap derives it from
         its seven rows; the trend plot consumes the same value, so switching
         tabs never changes the card's outer size. */
      --act-cell: clamp(12px, 2.15cqw, 20px);
      --act-row-gap: clamp(2.5px, 0.3cqw, 4px);
      --act-col-gap: 3px;
      --act-viz-h: calc(7 * var(--act-cell) + 6 * var(--act-row-gap));
      position: fixed;
      z-index: 24;
      box-sizing: border-box;
      display: block;
      padding: 14px 16px 12px;
      border: 1px solid var(--act-border);
      border-radius: 16px;
      background: linear-gradient(142deg, var(--act-bg), var(--act-bg2));
      box-shadow: none;
      -webkit-backdrop-filter: blur(20px) saturate(138%);
      backdrop-filter: blur(20px) saturate(138%);
      color: var(--act-ink);
      font-family: inherit;
      font-size: 12px;
      font-weight: 400;
      line-height: 1.4;
      letter-spacing: normal;
      text-align: left;
      font-variant-numeric: tabular-nums;
      -webkit-font-smoothing: antialiased;
      pointer-events: auto;
      overflow: hidden;
      isolation: isolate;
      container-type: inline-size;
      container-name: isl-activity;
      animation: islActIn 220ms ease-out both;
    }
    /* Classic material: a flat, opaque sheet rather than tinted glass. Resolve
       every translucent material token against the active theme surface so
       the whole card changes when classic/glass is switched, without moving
       any content or depending on the wallpaper behind it. */
    body[data-islands-ui]:not([data-islands-glass]) .isl-activity {
      --act-bg: var(--act-surface);
      --act-bg2: var(--act-surface);
      --act-control-bg: var(--act-surface-sunken);
      --act-chip-bg: var(--act-surface);
      --act-tile-bg: var(--act-surface-muted);
      --act-tile-shadow: none;
      --act-icon-sessions-bg: color-mix(in srgb, var(--act-accent) 15%, var(--act-surface));
      --act-icon-days-bg: color-mix(in srgb, var(--act-accent) 11%, var(--act-surface));
      --act-icon-workspaces-bg: color-mix(in srgb, var(--act-accent) 8%, var(--act-surface));
      --act-cell-0: color-mix(in srgb, var(--act-ink) 7%, var(--act-surface));
      background: var(--act-surface);
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
    /* shell.overlay and the conversation host commit independently. Keep the
       fixed card unpaintable unless the live hero host has acknowledged the
       committed layout token; leaving a hero therefore hides it in the same
       frame, before React's next state update or entry animation can run. */
    body:not(:has([data-conversation-content][data-content-phase="hero"][data-isl-act-ready="1"])) .isl-activity {
      display: none !important;
      animation: none !important;
    }
    .isl-activity[data-density='compact'] {
      --act-cell: clamp(9px, 2.15cqw, 20px);
      --act-row-gap: clamp(2px, 0.3cqw, 4px);
      --act-col-gap: 2px;
      padding: 10px 14px 9px;
      border-radius: 14px;
    }
    @keyframes islActIn { from { opacity: 0; transform: translateY(-5px) scale(0.992); } to { opacity: 1; transform: none; } }
    /* Balanced welcome composition: while the card is mounted the decorative
       brand row is hidden and the hero's bottom-only padding is removed. The
       seat receives a margin equal to card + gap; its offset then lifts the
       real composer stack by the same correction as the card. Both use the
       viewport's centre, not the off-centre host rectangle below the app bar.
       Removing the bindings restores the native welcome exactly. */
    [data-isl-act-brand='1'] { display: none !important; }
    [class*="composerHero"][data-isl-act-hero='1'] { padding-bottom: 0 !important; }
    body[data-islands-ui] [data-composer-seat][data-isl-act-seat='1'] {
      margin-top: var(--isl-act-push, 0px) !important;
      position: relative !important;
      top: var(--isl-act-shift, 0px) !important;
    }
    .isl-activity button, .isl-activity select { font-family: inherit; }
    .isl-activity button:focus-visible, .isl-activity select:focus-visible { outline: 2px solid var(--act-focus); outline-offset: 2px; }
    .isl-activity button:focus:not(:focus-visible), .isl-activity select:focus:not(:focus-visible) { outline: none; }

    .isl-actHeader { display: flex; flex: none; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 10px; min-height: 30px; }
    .isl-actTabs, .isl-actRange { display: inline-flex; align-items: center; padding: 2px; border: 1px solid var(--act-control-border); border-radius: 9px; background: var(--act-control-bg); }
    .isl-actTabs { flex: none; gap: 2px; }
    .isl-actTab, .isl-actRangeBtn {
      appearance: none; -webkit-appearance: none; margin: 0; border: 0; outline: 0;
      display: inline-flex; align-items: center; justify-content: center; white-space: nowrap;
      background: transparent; color: var(--act-muted); font-weight: 600; line-height: 1; cursor: pointer;
      transition: color 140ms ease, background 140ms ease, box-shadow 140ms ease;
    }
    .isl-actTab { height: 24px; padding: 0 12px; border-radius: 7px; font-size: 12px; letter-spacing: 0.02em; }
    .isl-actTab:hover, .isl-actRangeBtn:hover { color: var(--act-ink); background: var(--act-hover); }
    .isl-actTab[aria-selected='true'], .isl-actRangeBtn[aria-pressed='true'] {
      color: var(--act-active-ink); background: var(--act-chip-active); box-shadow: var(--act-chip-shadow);
    }
    .isl-actTab[aria-selected='true']:hover, .isl-actRangeBtn[aria-pressed='true']:hover { color: var(--act-active-ink); background: var(--act-chip-active); }
    .isl-actControls { display: inline-flex; align-items: center; gap: 6px; min-width: 0; }
    .isl-actSelectWrap {
      position: relative; display: inline-flex; align-items: center; height: 28px; min-width: 0;
      border: 1px solid var(--act-control-border); border-radius: 8px; background: var(--act-control-bg); color: var(--act-ink);
      transition: border-color 140ms ease, background 140ms ease;
    }
    .isl-actSelectWrap:hover { border-color: var(--act-border); }
    .isl-actSelectIcon { position: absolute; left: 9px; top: 50%; display: inline-flex; transform: translateY(-50%); color: var(--act-muted); pointer-events: none; }
    .isl-actSelectChevron { position: absolute; right: 8px; top: 50%; display: inline-flex; transform: translateY(-50%); color: var(--act-muted); pointer-events: none; }
    .isl-actSelect {
      appearance: none; -webkit-appearance: none; margin: 0; border: 0; outline: 0; height: 100%; min-width: 106px; max-width: 148px; width: auto;
      padding: 0 25px 0 26px; border-radius: 8px; background: transparent; color: inherit;
      font-size: 11.5px; font-weight: 600; line-height: 1; letter-spacing: 0; text-overflow: ellipsis; cursor: pointer;
    }
    .isl-actSelect option { background: var(--act-option-bg); color: var(--act-ink); }
    .isl-actRange { flex: none; gap: 2px; height: 28px; }
    .isl-actRangeBtn { height: 22px; padding: 0 8px; border-radius: 6px; font-size: 11px; letter-spacing: 0.01em; }

    .isl-actStats { display: grid; flex: none; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; margin-top: 10px; }
    .isl-actStat {
      min-width: 0; padding: 8px 11px; border: 1px solid var(--act-tile-border); border-radius: 10px;
      background: var(--act-tile-bg); box-shadow: var(--act-tile-shadow);
    }
    .isl-actStatLabel { display: flex; align-items: center; gap: 6px; min-width: 0; color: var(--act-muted); font-size: 11px; font-weight: 550; line-height: 16px; letter-spacing: 0.02em; white-space: nowrap; }
    .isl-actStatIcon { display: inline-flex; flex: none; align-items: center; justify-content: center; width: 18px; height: 16px; border-radius: 5px; }
    .isl-actStat[data-accent='sessions'] .isl-actStatIcon { color: var(--act-icon-sessions-fg); background: var(--act-icon-sessions-bg); }
    .isl-actStat[data-accent='days'] .isl-actStatIcon { color: var(--act-icon-days-fg); background: var(--act-icon-days-bg); }
    .isl-actStat[data-accent='workspaces'] .isl-actStatIcon { color: var(--act-icon-workspaces-fg); background: var(--act-icon-workspaces-bg); }
    .isl-actStatValue { margin-top: 2px; color: var(--act-ink); font-size: 22px; font-weight: 650; line-height: 26px; letter-spacing: -0.025em; font-variant-numeric: tabular-nums; white-space: nowrap; }

    .isl-actViz { flex: none; margin-top: 12px; min-width: 0; }
    .isl-actGrid {
      /* The grid inherits the card's own inline size (cqw), so widening the
         welcome card enlarges its cells continuously instead of leaving 26
         tiny columns scattered across the width. */
      display: grid; grid-auto-flow: column; grid-template-rows: repeat(7, var(--act-cell)); grid-auto-columns: var(--act-cell);
      column-gap: var(--act-col-gap); row-gap: var(--act-row-gap); justify-content: space-between; align-content: start; width: 100%;
      height: var(--act-viz-h);
    }
    .isl-actCell { display: block; width: var(--act-cell); height: var(--act-cell); border-radius: clamp(3px, 0.42cqw, 4px); background: var(--act-cell-0); transition: transform 130ms ease, filter 130ms ease; }
    .isl-actCell[data-level='1'] { background: var(--act-cell-1); }
    .isl-actCell[data-level='2'] { background: var(--act-cell-2); }
    .isl-actCell[data-level='3'] { background: var(--act-cell-3); }
    .isl-actCell[data-level='4'] { background: var(--act-cell-4); }
    .isl-actCell[data-muted='1'] { opacity: 0.35; }
    .isl-actCell:hover { position: relative; z-index: 1; transform: scale(1.18); filter: brightness(1.07); }

    .isl-actTrend { display: flex; flex-direction: column; height: var(--act-viz-h); min-width: 0; }
    .isl-actTrendHead { display: flex; flex: none; align-items: center; justify-content: space-between; gap: 12px; height: 16px; margin-bottom: 4px; color: var(--act-muted); font-size: 10.5px; line-height: 16px; font-weight: 600; letter-spacing: 0.015em; white-space: nowrap; }
    .isl-actTrendSummary { color: var(--act-soft); font-weight: 500; font-variant-numeric: tabular-nums; }
    .isl-actBars {
      display: grid; flex: 1; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); align-items: end; gap: 3px; min-height: 0; padding: 0 1px;
      background: linear-gradient(to top, var(--act-grid-line) 1px, transparent 1px) 0 0 / 100% 25% repeat-y;
    }
    .isl-actTrend[data-buckets='30'] .isl-actBars { gap: 2px; }
    .isl-actBar { display: block; width: 100%; min-width: 1px; border-radius: 4px 4px 2px 2px; background: linear-gradient(180deg, var(--act-bar-to), var(--act-bar-from)); box-shadow: 0 1px 4px -1px var(--act-bar-glow); transition: filter 130ms ease; }
    .isl-actBar[data-zero='1'] { background: var(--act-bar-zero); box-shadow: none; }
    .isl-actBar:hover { filter: brightness(1.12); }
    .isl-actTrend[data-buckets='7'] .isl-actBar { justify-self: center; width: 32%; min-width: 12px; max-width: 32px; border-radius: 5px 5px 3px 3px; }
    .isl-actAxis { display: flex; flex: none; align-items: center; justify-content: space-between; gap: 8px; height: 14px; margin-top: 4px; color: var(--act-soft); font-size: 9.5px; line-height: 14px; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .isl-actTrend[data-buckets='7'] .isl-actAxis { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(0, 1fr); justify-content: initial; gap: 3px; text-align: center; }
    .isl-actFootnote { display: grid; grid-template-columns: minmax(0, 1fr); margin-top: 8px; color: var(--act-soft); font-size: 10.5px; font-weight: 450; line-height: 15px; letter-spacing: 0.01em; }
    .isl-actFootItem { grid-area: 1 / 1; min-width: 0; visibility: hidden; pointer-events: none; }
    .isl-actFootItem[data-active='1'] { visibility: visible; pointer-events: auto; }

    .isl-activity[data-density='compact'] .isl-actStats { gap: 6px; margin-top: 8px; }
    .isl-activity[data-density='compact'] .isl-actStat { padding: 6px 9px 7px; border-radius: 9px; }
    .isl-activity[data-density='compact'] .isl-actStatLabel { gap: 5px; font-size: 10px; line-height: 14px; }
    .isl-activity[data-density='compact'] .isl-actStatIcon { width: 16px; height: 15px; }
    .isl-activity[data-density='compact'] .isl-actStatValue { font-size: 20px; line-height: 23px; }
    .isl-activity[data-density='compact'] .isl-actViz { margin-top: 8px; }
    .isl-activity[data-density='compact'] .isl-actTrendHead { height: 14px; margin-bottom: 2px; font-size: 10px; line-height: 14px; }
    .isl-activity[data-density='compact'] .isl-actAxis { height: 12px; margin-top: 2px; font-size: 9px; line-height: 12px; }
    .isl-activity[data-density='compact'] .isl-actFootnote { margin-top: 6px; font-size: 10px; line-height: 14px; }

    @container isl-activity (max-width: 430px) {
      .isl-actHeader { gap: 6px; }
      .isl-actTab { padding: 0 9px; }
      .isl-actControls { gap: 4px; }
      .isl-actSelect { min-width: 98px; padding-left: 25px; padding-right: 21px; font-size: 11px; }
      .isl-actSelectIcon { left: 8px; }
      .isl-actSelectChevron { right: 6px; }
      .isl-actRange { gap: 1px; }
      .isl-actRangeBtn { padding: 0 6px; font-size: 10.5px; }
      .isl-actStats { gap: 6px; }
      .isl-actStat { padding-left: 8px; padding-right: 8px; }
      .isl-actStatLabel { gap: 4px; font-size: 10px; }
      .isl-actStatIcon { width: 16px; }
      .isl-actStatValue { font-size: 20px; }
      .isl-actTrendHead { font-size: 10px; gap: 6px; }
      .isl-actFootnote { font-size: 10px; }
    }
    /* Minimum for the small-screen layout; the stacked captions above already
       reserve whichever wrapped height is larger on every card width. */
    @container isl-activity (max-width: 320px) {
      .isl-actFootnote { min-height: 28px; }
    }
    @media (prefers-reduced-motion: reduce) {
      .isl-activity { animation: none; }
      .isl-activity *, .isl-activity *::before, .isl-activity *::after { transition: none !important; }
    }
`;


    // Remembers the host's original data-ds-dark-theme so cleanup can restore it.
    let hostDarkThemeRestorer = null;
    const ATTRIBUTE = SKIN_ATTR;
    const STORAGE_KEY = 'dsh-islands-ui-plus:enabled';
    const WORKSPACE_ATTR = 'data-islands-workspace-collapsed';
    /** Inline no-op that wakes the desktop caption-colour observer. */
    const CAPTION_SYNC_PROPERTY = '--isl-caption-sync';
    let captionSyncRevision = 0;
    /** Escape hatch, session scoped so the next launch re-runs the check. */
    const FORCE_KEY = 'dsh-islands-ui-plus:force';
    /**
     * Contracts every Islands layout depends on. They do not exist when
     * `apply()` runs (the shell mounts afterwards), so the gate waits for the
     * root slot and only then decides whether this build still matches.
     */
    const CORE_CONTRACTS = [HOST.ROOT_SLOT, HOST.SIDEBAR_SLOT];
    const CORE_PARTS = ['layout-frame', 'center-column', 'sidebar-root'];
    const FRAME = partSelector('layout-frame');

    let animateTimer;
    let skinRegistrar = null;
    let publishRightbarWidth = null;
    let activated = false;
    /** Release reported by the client boot, and the structure observed on the page. */
    let shellVersion = null;
    let shellStructure = 'unknown';
    let styleTag = null;
    let compatState = { status: 'checking', missing: [], forced: false, version: null, structure: 'unknown' };
    const compatListeners = new Set();
    /** Dismisses the compatibility toast while one is on screen. */
    let compatToastDismiss = null;
    /** Runtime yield state; `active` until another participant wins the sidebar. */
    let yieldState = { status: 'active', since: null, retries: 0 };
    const yieldListeners = new Set();

    /** Copy for the preference row; the row is the only user-facing string. */
    const COPY = {
      zh: {
        title: 'Glass Cards UI',
        description: '琉璃质感卡片布局：圆角面板、常驻左侧导航栏与独立的工作区列表。关闭后立即恢复默认外观。',
        topbarCollapse: '折叠工作区',
        topbarExpand: '展开工作区',
        openRight: '打开侧边栏',
        closeRight: '关闭侧边栏',
        workspace: '工作区',
        pinned: '置顶',
        untitled: '未命名会话',
        locate: '定位到会话',
        unpin: '取消置顶',
        schedules: '自动化任务',
        plugins: '插件',
        settings: '设置',
        upperRailTitle: '上侧栏图标',
        lowerRailTitle: '下侧栏图标',
        lowerRailHint: '点击切换显示；按住图标拖动可排序',
        switchToUpper: '上侧栏图标',
        switchToLower: '下侧栏图标',
        railHint: '点击切换显示；按住图标拖动可排序',
        railShow: '显示图标',
        railHide: '隐藏图标',
        noExtras: '上侧栏还没有图标',
        enable: '启用 Glass Cards UI',
        enableDesc: '关闭后立即恢复 DSH 默认外观，设置会保留。',
        accent: '强调配色',
        accentDesc: '用于选中状态、滑块、发送按钮等。',
        accentDefault: '跟随主题',
        accentCustom: '自定义颜色',
         theme: '明暗主题',
         themeDesc: '独立控制本皮肤的浅色 / 深色；自动会跟随系统外观。',
         themeLight: '浅色',
         themeDark: '深色',
         themeAuto: '自动',
         material: '卡片材质',
         materialDesc: '玻璃是带背景虚化的磨砂半透明面板，会透出用强调色渲染的环境光；经典是原来的实色卡片。',
         materialGlass: '玻璃',
         materialClassic: '经典',
         palette: '全局配色',
         paletteDesc: '切换整套皮肤配色；每套方案会给出一个推荐的强调色，也可以继续自定义。',
         paletteReset: '恢复默认强调色',
        models: '选择模型',
      effortStrength: '推理强度',
      unlocked: '已解锁隐藏档位',
      hintMax: '选中末端启用 Max · 无限算力',
        effort: '推理等级',
        effortShort: '推理',
        back: '返回',
        noEffort: '该模型没有可调推理等级',
        reset: '恢复默认',
        loading: '加载中…',
        pick: '选择模型',
        empty: '没有可用模型',
        failed: '切换失败',
        updateAvailable: '发现新版本 {version}',
        updateAvailablePlain: '发现新版本',
        updateDownloading: '正在下载更新 {percent}%',
        updateDownloadingPlain: '正在下载更新',
        updateDownloadingDetail: '正在下载更新：{percent}%\n目标版本：{version}',
        updateVerifying: '正在校验更新文件…',
        updateInstalling: '正在准备重启…',
        updateReady: '安装并重启',
        updateReadyDetail: '新版本 {version} 已准备就绪，点击安装并重启',
        updateRetry: '重试更新',
        updateFailedCheck: '检查更新失败，请稍后重试。',
        updateFailedCheckNetwork: '检查更新失败，请检查网络连接后重试。',
        updateFailedDownload: '下载更新失败，请重试。',
        updateFailedDownloadNetwork: '下载更新失败，请检查网络连接后重试。',
        updateFailedInstall: '安装更新失败，请稍后重试。',
        updateFailedInstallNetwork: '安装更新失败，请检查网络连接后重试。',
        updateFailedStop: '未能安全停止任务，更新尚未安装，请稍后重试。',
        updateFailedTasksChanged: '有新任务开始运行，请重新确认是否停止任务并更新。',
        updateFailedTasksUnavailable: '无法确认任务状态，请在工作区就绪后重试更新。',
        updateFailedFullscreen: '无法退出全屏，请退出全屏后重试更新。',
        updateFailedGeneric: '更新失败，请稍后重试。',
        updateConfigUnavailable: '配置不可用',
        updateConfigRead: '更新已暂停：无法读取配置文件',
        updateConfigFormat: '更新已暂停：配置文件格式有误',
        updateConfigChannel: '更新已暂停：channel 只能是 nightly 或 stable',
        updateConfigCleanup: '更新已暂停：无法清理旧更新，请重启应用',
        updateConfigGeneric: '更新已暂停：配置不可用',
        compatTitle: 'Glass Cards UI 已自动关闭',
        compatBody: '当前 DSH 构建的界面结构与插件不匹配，皮肤已回退到默认外观，以免出现双栏重叠或控件遮挡。',
        compatView: '查看插件设置',
        compatMissing: '缺失的界面契约',
        compatBannerTitle: '皮肤已自动停用：界面结构不匹配',
        compatBannerBody:
          'Glass Cards UI 的样式依赖 DSH 公开的插槽、相位等契约，以及皮肤写回的部件标记。当前构建缺少核心契约，浮岛布局、原生导航隐藏和工作区折叠都会失效，因此插件没有启用皮肤，DSH 保持默认外观。',
        compatFix: '处理方式：把 Glass Cards UI 更新到适配当前 DSH 的版本，或回退 DSH。若确认界面正常，可临时强制启用（下次启动会重新检测）。',
        compatForce: '仍然启用',
        compatForced: '已强制启用，本次会话跳过自动检测。',
        compatDismiss: '关闭提示',
        compatDetected: '检测到 DSH',
        compatStructure: '侧栏结构',
        compatStructureFlat: '平铺',
        compatStructureScroll: '滚动容器',
        yieldTitle: '皮肤已临时让位',
        yieldBody:
          '检测到其他插件或模式在反复收起侧栏，皮肤已暂停显示，避免双方互相打断。你的启用设置没有改变。',
        yieldHint: '侧栏一旦稳定展开就会自动恢复；连续三次失败会询问你怎么处理。也可以立即重试。',
        yieldRetry: '立即重试',
        yieldDisable: '关闭皮肤',
        yieldDismiss: '取消',
        yieldSince: '发生于',
        yieldToastTitle: 'Glass Cards UI 主题没有生效',
        yieldToastBody: '可能是其他插件影响，没有主题生效的条件，你可以关闭主题，或者立即再试一次。',
        yieldMute: '不再提示',
      },
      en: {
        title: 'Glass Cards UI',
        description:
          'Glass-glazed card layout with rounded panels, a persistent rail and an islanded workspace list. Turn off to return to the default look immediately.',
        topbarCollapse: 'Collapse workspace',
        topbarExpand: 'Expand workspace',
        openRight: 'Open side panel',
        closeRight: 'Close side panel',
        workspace: 'Workspace',
        pinned: 'Pinned',
        untitled: 'Untitled session',
        locate: 'Reveal in workspace',
        unpin: 'Unpin session',
        schedules: 'Automation',
        plugins: 'Plugins',
        settings: 'Settings',
        upperRailTitle: 'Upper rail icons',
        lowerRailTitle: 'Lower rail icons',
        lowerRailHint: 'Click to show or hide; drag an icon to reorder',
        switchToUpper: 'Upper rail icons',
        switchToLower: 'Lower rail icons',
        railHint: 'Click to show or hide; drag an icon to reorder',
        railShow: 'Show icon',
        railHide: 'Hide icon',
        noExtras: 'No icons on the upper rail',
        enable: 'Enable Glass Cards UI',
        enableDesc: 'Turn off to restore the default appearance immediately; your settings are kept.',
        accent: 'Accent color',
        accentDesc: 'Used for selected states, sliders, the send button and more.',
        accentDefault: 'Follow theme',
        accentCustom: 'Custom color',
         theme: 'Appearance',
         themeDesc: 'Control this skin\u2019s light/dark mode independently. Auto follows your system appearance.',
         themeLight: 'Light',
         themeDark: 'Dark',
         themeAuto: 'Auto',
         material: 'Card material',
         materialDesc: 'Glass is a frosted translucent panel with background blur and an accent-tinted ambient glow; Classic is the original solid card.',
         materialGlass: 'Glass',
         materialClassic: 'Classic',
         palette: 'Color scheme',
         paletteDesc: 'Switch the whole skin palette. Each scheme suggests an accent color, which you can still override.',
         paletteReset: 'Reset to the suggested accent',
        models: 'Select model',
      effortStrength: 'Reasoning strength',
      unlocked: 'hidden tiers unlocked',
      hintMax: 'Pick the last tier to enable Max · Unlimited',
        effort: 'Reasoning',
        effortShort: 'Reasoning',
        back: 'Back',
        noEffort: 'This model has no adjustable reasoning level',
        reset: 'Reset to default',
        loading: 'Loading…',
        pick: 'Select model',
        empty: 'No models available',
        failed: 'Selection failed',
        updateAvailable: 'Update {version} available',
        updateAvailablePlain: 'Update available',
        updateDownloading: 'Downloading update {percent}%',
        updateDownloadingPlain: 'Downloading update',
        updateDownloadingDetail: 'Downloading update: {percent}%\nTarget version: {version}',
        updateVerifying: 'Verifying update files…',
        updateInstalling: 'Preparing to restart…',
        updateReady: 'Install and restart',
        updateReadyDetail: 'Version {version} is ready. Click to install and restart.',
        updateRetry: 'Retry update',
        updateFailedCheck: 'Could not check for updates. Please try again later.',
        updateFailedCheckNetwork: 'Could not check for updates. Check your connection and try again.',
        updateFailedDownload: 'Could not download the update. Please try again.',
        updateFailedDownloadNetwork: 'Could not download the update. Check your connection and try again.',
        updateFailedInstall: 'Could not install the update. Please try again later.',
        updateFailedInstallNetwork: 'Could not install the update. Check your connection and try again.',
        updateFailedStop: 'Could not safely stop the tasks. The update has not been installed. Please try again later.',
        updateFailedTasksChanged: 'New tasks have started. Confirm again to stop the tasks and update.',
        updateFailedTasksUnavailable: 'Task status is unavailable. Try updating again when the workspace is ready.',
        updateFailedFullscreen: 'Could not exit fullscreen. Exit fullscreen, then retry the update.',
        updateFailedGeneric: 'The update failed. Please try again later.',
        updateConfigUnavailable: 'Configuration unavailable',
        updateConfigRead: 'Updates paused: cannot read settings file',
        updateConfigFormat: 'Updates paused: invalid settings file',
        updateConfigChannel: 'Updates paused: channel must be nightly or stable',
        updateConfigCleanup: 'Updates paused: cannot discard previous update; restart the app',
        updateConfigGeneric: 'Updates paused: configuration unavailable',
        compatTitle: 'Glass Cards UI turned itself off',
        compatBody:
          'This DSH build no longer matches the plugin, so the skin fell back to the default look instead of overlapping panels.',
        compatView: 'Open plugin settings',
        compatMissing: 'Missing interface contracts',
        compatBannerTitle: 'Skin disabled: interface structure changed',
        compatBannerBody:
          'Glass Cards UI styles itself against the host contracts for slots and phases, plus the part marks the skin writes back. This build is missing the core contracts, so the island layout, the hidden native navigation and the workspace collapse would all break. The skin therefore stayed off and DSH keeps its default look.',
        compatFix:
          'Update Glass Cards UI to a release that matches this DSH build, or roll DSH back. If the interface looks fine, you can enable it anyway for this session.',
        compatForce: 'Enable anyway',
        compatForced: 'Enabled manually; automatic detection is skipped for this session.',
        compatDismiss: 'Dismiss',
        compatDetected: 'Detected DSH',
        compatStructure: 'Sidebar structure',
        compatStructureFlat: 'flat',
        compatStructureScroll: 'scroll containers',
        yieldTitle: 'Skin stepped aside',
        yieldBody:
          'Another plugin or mode keeps collapsing the sidebar, so the skin stopped drawing instead of trading it back and forth. Your enabled setting is unchanged.',
        yieldHint: 'It comes back once the sidebar settles; after three failed attempts it asks you what to do. You can also retry now.',
        yieldRetry: 'Try again',
        yieldDisable: 'Turn skin off',
        yieldDismiss: 'Cancel',
        yieldSince: 'Since',
        yieldToastTitle: 'The Glass Cards UI theme is not applying',
        yieldToastBody: 'Another plugin is probably in the way, so the theme has nothing to apply to. Turn the skin off, or try again now.',
        yieldMute: "Don't ask again",
      },
    };

    let localeService;
    let layoutService;
    let slotsService;
    /** The host's theme service, once `inject` provides it. */
    let themeService;
    let shortcutsService;
    let uiWorkspaceService;
    let workspacesService;
    let modelDirectories;
    /** Bridge: set by IslandsRail so standalone gear/glass buttons can open the panel-feature menu on right-click. */
    let islRailMenuOpener = null;
    const RAIL_PIN_KEY = 'dsh-islands-ui-plus:rail-pins';
    /** Order + visibility of every left-rail panel entry. */
    const RAIL_CONFIG_KEY = 'dsh-islands-ui-plus:rail';
    const RAIL_CONFIG_EVENT = 'dsh-islands-ui-plus:rail-config';
    const LOWER_RAIL_IDS = ['glasscard', 'settings'];
    let islLowerDragRef = null;
    let islLowerSuppressClick = false;
    const ACCENT_KEY = 'dsh-islands-ui-plus:accent';
    const DEFAULT_ACCENT = '#4176e6';
    const ACCENT_PRESETS = ['#4176e6', '#7c5cff', '#1f9d63', '#e07a2e', '#d94f8a', '#d64545'];
    const listeners = new Set();

    function readStored() {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        return stored === null ? true : stored === '1';
      } catch {
        return true;
      }
    }

    let enabled = readStored();

    /**
     * Set while the yield guard has stood the skin down: the host sidebar is
     * being collapsed by someone else faster than the skin can restore it, and
     * keeping the skin on would turn that into a fight. The user's preference
     * (`enabled`) is untouched; only the attribute and the host writes stop.
     */
    let skinSuspended = false;
    /** Filled by the conversion effect so the settings page can ask for a retry. */
    let yieldRetry = null;
    /** Dismisses the yield prompt while one is on screen. */
    let yieldToastDismiss = null;
    /** "Don't ask again" — session only, never persisted, gone on reload. */
    let yieldPromptMuted = false;

    /**
     * Ask the desktop caption-colour observer to re-read the active tokens.
     * It watches body's style and dark-theme attributes, while palette and
     * material changes only touch the skin's own attributes. A fresh value on
     * every change guarantees a style mutation even when consecutive skins
     * share the same brightness (for example two light palettes).
     */
    function syncNativeCaption() {
      const body = document.body;
      if (body === null) return;
      if (enabled && !skinSuspended && body.hasAttribute(ATTRIBUTE)) {
        captionSyncRevision += 1;
        body.style.setProperty(CAPTION_SYNC_PROPERTY, String(captionSyncRevision));
      } else {
        body.style.removeProperty(CAPTION_SYNC_PROPERTY);
      }
    }

    function syncAttribute() {
      const body = document.body;
      if (body === null) return;
      if (enabled && !skinSuspended) {
        body.setAttribute(ATTRIBUTE, '');
        // Desktop colours the Windows caption buttons from a probe that reads
        // --dsw-specific-sidebar-fill. Its observer watches body's style and
        // data-ds-dark-theme, not the skin's data-islands-ui, so the caption is
        // otherwise measured before this attribute turns the token white.
        // Writing the custom property nudges that observer to re-measure.
        syncNativeCaption();
      } else {
        body.removeAttribute(ATTRIBUTE);
        syncNativeCaption();
        // The skin's collapse is its own state; turning the skin off must hand
        // the sidebar back to the host exactly as it was. Publishing through
        // the helper also resets the top bar's aria state.
        setWorkspaceCollapsed(false);
        body.removeAttribute('data-islands-animating');
      }
    }

    function subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }

    function getSnapshot() {
      return enabled;
    }

    function setEnabled(next) {
      enabled = next === true;
      try {
        window.localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
      } catch {
        /* private mode: the choice still applies for this page. */
      }
      syncAttribute();
      syncCaretOverlay();
      for (const listener of listeners) listener();
    }

    function shortcutKeys(id, fallback = '') {
      try {
        const row = shortcutsService?.catalog?.getSnapshot?.().find((value) => value.id === id);
        const keys = row?.keys;
        if (Array.isArray(keys) && keys.length > 0) {
          const mac =
            document.documentElement.getAttribute('data-platform') === 'darwin' ||
            /Mac/i.test(navigator.platform ?? '');
          return keys.join(mac ? '' : '+');
        }
      } catch {
        /* ignore */
      }
      return fallback;
    }

    function withShortcut(label, id, fallback = '') {
      const keys = shortcutKeys(id, fallback);
      return keys === '' ? label : `${label} (${keys})`;
    }

    function useEnabled() {
      return React.useSyncExternalStore(subscribe, getSnapshot);
    }

    function setCompat(next) {
      compatState = next;
      for (const listener of compatListeners) listener();
    }

    function subscribeCompat(listener) {
      compatListeners.add(listener);
      return () => compatListeners.delete(listener);
    }

    function getCompatSnapshot() {
      return compatState;
    }

    function useCompat() {
      return React.useSyncExternalStore(subscribeCompat, getCompatSnapshot);
    }

    function setYieldState(next) {
      yieldState = next;
      for (const listener of yieldListeners) listener();
    }

    function subscribeYield(listener) {
      yieldListeners.add(listener);
      return () => yieldListeners.delete(listener);
    }

    function getYieldSnapshot() {
      return yieldState;
    }

    function useYield() {
      return React.useSyncExternalStore(subscribeYield, getYieldSnapshot);
    }

    function currentCopy() {
      try {
        return String(localeService?.getSnapshot?.().active ?? 'en').toLowerCase().startsWith('zh')
          ? COPY.zh
          : COPY.en;
      } catch {
        return COPY.en;
      }
    }

    function isForced() {
      try {
        return window.sessionStorage.getItem(FORCE_KEY) === '1';
      } catch {
        return false;
      }
    }

    /**
     * The DSH release this page booted with. The client module system publishes
     * it in `window.__DSH_BOOT__.release` (shared with the CLI version), so a
     * plugin can pick the stylesheet written for the running shell without a
     * Host round trip.
     */
    function readDshVersion() {
      try {
        const release = window.__DSH_BOOT__?.release;
        return typeof release?.version === 'string' && release.version !== '' ? release.version : null;
      } catch {
        return null;
      }
    }

    /**
     * Structure the mounted shell actually uses, read from the parts the walker
     * wrote. This is display information only: the stylesheet never branches on
     * a release number.
     */
    function detectStructure() {
      if (document.querySelector(partSelector('sidebar-scroll-region')) !== null) return 'scroll';
      if (document.querySelector(partSelector('region-area')) !== null) return 'flat';
      return 'unknown';
    }

    /** Which host contracts or core parts of the running build are gone. */
    function missingAnchors() {
      const missing = [];
      for (const selector of CORE_CONTRACTS) {
        if (document.querySelector(selector) === null) missing.push(selector);
      }
      for (const part of CORE_PARTS) {
        if (document.querySelector(partSelector(part)) === null) missing.push(partSelector(part));
      }
      return missing;
    }

    function readAccent() {
      try {
        const stored = window.localStorage.getItem(ACCENT_KEY);
        return stored !== null && /^#[0-9a-f]{6}$/iu.test(stored) ? stored : null;
      } catch {
        return null;
      }
    }

    function applyAccent(color) {
      const body = document.body;
      if (body === null) return;
      if (color === null) {
        body.removeAttribute('data-islands-accent');
        body.style.removeProperty('--isl-accent');
      } else {
        body.setAttribute('data-islands-accent', '');
        body.style.setProperty('--isl-accent', color);
      }
      syncNativeCaption();
    }

    function storeAccent(color) {
      try {
        if (color === null) window.localStorage.removeItem(ACCENT_KEY);
        else window.localStorage.setItem(ACCENT_KEY, color);
      } catch {
        /* private mode: keep the session choice. */
      }
    }

    /* The host owns one appearance preference (`ui-theme` -> light | dark |
       system) and projects it onto `body[data-ds-dark-theme]` itself. Reading a
       second, private copy from localStorage made the two disagree: changing
       the host's Appearance row left this skin's segment showing the old value,
       and picking a mode here wrote the body attribute behind the host's back,
       so the next host change silently reverted it. When the service is
       present it is the single source of truth; the skin only translates its
       vocabulary ('system' <-> 'auto') and writes through to it. */

    /** The host preference translated into this skin's vocabulary, or null. */
    function readHostTheme() {
      const service = themeService;
      if (service === undefined) return null;
      try {
        const preference = service.getTheme().preference;
        if (preference === 'light') return 'light';
        if (preference === 'dark') return 'dark';
        if (preference === 'system') return 'auto';
      } catch {
        /* service not ready yet: fall through to the stored choice. */
      }
      return null;
    }

    /** 'light' | 'dark' | 'auto'; follows the host preference when it exists. */
    function readTheme() {
      const host = readHostTheme();
      if (host !== null) return host;
      try {
        const v = window.localStorage.getItem(THEME_KEY);
        return THEME_MODES.includes(v) ? v : 'auto';
      } catch {
        return 'auto';
      }
    }

    function systemPrefersDark() {
      return (
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches
      );
    }

    function resolveDark(mode) {
      return mode === 'dark' || (mode === 'auto' && systemPrefersDark());
    }

    /** The host's own theme snapshot, or null when the service is not up yet. */
    function readHostSnapshot() {
      const service = themeService;
      if (service === undefined) return null;
      try {
        return service.getTheme();
      } catch {
        return null;
      }
    }

    /** This skin's mode translated back into the host's vocabulary. */
    function hostPreferenceOf(mode) {
      return mode === 'auto' ? 'system' : mode;
    }

    /** Push a mode into the host service so its Appearance row and its own
     *  presenter agree with the skin. A no-op when nothing differs. */
    function writeHostTheme(mode) {
      const service = themeService;
      if (service === undefined) return;
      const target = hostPreferenceOf(mode);
      try {
        if (service.getTheme().preference !== target) service.setTheme(target);
      } catch (error) {
        console.warn('[glass-cards] could not write the host theme', error);
      }
    }

    /** Drives the host's own dark attribute so its full dark token set
     *  (including text/foreground colors) switches together — no black-on-black.
     *  Dark resolves from the host snapshot when the service exists, so the
     *  skin can never disagree with the palette the host just applied. */
    function applyTheme(mode) {
      const html = document.documentElement;
      const body = document.body;
      if (html === null) return;
      const snapshot = readHostSnapshot();
      // Snapshot the host's original state once, before we take ownership.
      // With the service present the host owns the attribute, so nothing here
      // has to be restored by hand.
      if (snapshot === null && hostDarkThemeRestorer === null && body !== null) {
        const had = body.hasAttribute('data-ds-dark-theme');
        const val = body.getAttribute('data-ds-dark-theme');
        hostDarkThemeRestorer = () => {
          if (had) body.setAttribute('data-ds-dark-theme', val);
          else body.removeAttribute('data-ds-dark-theme');
        };
      }
      writeHostTheme(mode);
      const resolved = snapshot === null ? null : readHostSnapshot();
      html.setAttribute('data-islands-theme', mode);
      const dark = resolved === null
        ? resolveDark(mode)
        : resolved.active.colorScheme === 'dark';
      if (dark) {
        html.setAttribute('data-islands-dark', '1');
        if (body !== null) body.setAttribute('data-ds-dark-theme', '');
      } else {
        html.removeAttribute('data-islands-dark');
        if (body !== null) body.removeAttribute('data-ds-dark-theme');
      }
      syncNativeCaption();
    }

    function storeTheme(mode) {
      try {
        if (mode === 'auto') window.localStorage.removeItem(THEME_KEY);
        else window.localStorage.setItem(THEME_KEY, mode);
      } catch {
        /* private mode: keep the session choice */
      }
    }

    function readPalette() {
      try {
        const v = window.localStorage.getItem(PALETTE_KEY);
        return PALETTES.some((p) => p.id === v) ? v : 'classic';
      } catch {
        return 'classic';
      }
    }

    function paletteById(id) {
      return PALETTES.find((p) => p.id === id) ?? PALETTES[0];
    }

    function applyPalette(id) {
      const body = document.body;
      if (body === null) return;
      if (id === 'classic') body.removeAttribute('data-islands-palette');
      else body.setAttribute('data-islands-palette', id);
      syncNativeCaption();
    }

    function storePalette(id) {
      try {
        if (id === 'classic') window.localStorage.removeItem(PALETTE_KEY);
        else window.localStorage.setItem(PALETTE_KEY, id);
      } catch {
        /* private mode: keep the session choice */
      }
    }

    /* Card material: 'glass' frosted panels, 'classic' the original solid
       cards. Glass is the default so a fresh install keeps the nicer look,
       and the attribute is the single switch the whole CSS section keys on. */
    function readMaterial() {
      try {
        const v = window.localStorage.getItem(MATERIAL_KEY);
        return v === 'classic' ? 'classic' : 'glass';
      } catch {
        return 'glass';
      }
    }

    function applyMaterial(mode) {
      const body = document.body;
      if (body === null) return;
      if (mode === 'classic') body.removeAttribute('data-islands-glass');
      else body.setAttribute('data-islands-glass', '');
      syncNativeCaption();
    }

    function storeMaterial(mode) {
      try {
        if (mode === 'classic') window.localStorage.setItem(MATERIAL_KEY, 'classic');
        else window.localStorage.removeItem(MATERIAL_KEY);
      } catch {
        /* private mode: keep the session choice */
      }
    }

    /* Two surfaces render controls for the same four preferences: the rail
       popover and the settings page. localStorage is the storage, but it is
       not a change feed, so each copy of React state used to drift: flipping
       the material in Settings left the popover showing the old value. Every
       writer now publishes on a window event and both surfaces read through
       one shared snapshot, so whichever one you touch, the other agrees. */
    const PREFS_EVENT = 'dsh-islands-ui-plus:prefs-changed';
    let prefsSnapshot = null;

    function readPrefs() {
      return {
        theme: readTheme(),
        palette: readPalette(),
        material: readMaterial(),
        accent: readAccent(),
      };
    }

    /* useSyncExternalStore compares snapshots by identity, so an unchanged
       read has to return the previous object instead of a fresh one. */
    function prefsSnapshotOf() {
      const next = readPrefs();
      const prev = prefsSnapshot;
      if (prev !== null
        && prev.theme === next.theme
        && prev.palette === next.palette
        && prev.material === next.material
        && prev.accent === next.accent) return prev;
      prefsSnapshot = next;
      return next;
    }

    function subscribePrefs(listener) {
      window.addEventListener(PREFS_EVENT, listener);
      return () => window.removeEventListener(PREFS_EVENT, listener);
    }

    function publishPrefs() {
      prefsSnapshot = null;
      window.dispatchEvent(new Event(PREFS_EVENT));
    }

    function usePrefs() {
      return React.useSyncExternalStore(subscribePrefs, prefsSnapshotOf);
    }

const ISL_TYPOGRAPHY_CSS = `/* ──────────────────────────────────────────────────────────────────────────
   Typography studio · DSH Islands UI Plus
   Native ThemeRuntime owns font families and sizes. This layer adds reading
   rhythm (line-height / weight) tokens on the host's published markdown API,
   plus the settings surface and the quick-panel shortcut.
   Everything below is scoped to the islands opt-in / typography attribute.
   ────────────────────────────────────────────────────────────────────────── */

/* Reading-rhythm tokens consumed by host MarkdownText / tables. The font
   family and size stay inside each host token; only rhythm is overridden. */
body[data-islands-ui][data-islands-type] {
  --dsw-font-markdown-base-font-weight: var(--isl-type-weight, 400);
  --dsw-font-markdown-base-line-height: var(--isl-type-leading, 1.7);
  --dsw-font-markdown-base: var(--isl-type-weight, 400) var(--dsh-content-font-size, 14px)/var(--isl-type-leading, 1.7) var(--dsw-font-family);
  --dsw-font-markdown-base-strong-font-weight: var(--isl-type-strong-weight, 600);
  --dsw-font-markdown-base-strong-line-height: var(--isl-type-leading, 1.7);
  --dsw-font-markdown-base-strong: var(--isl-type-strong-weight, 600) var(--dsh-content-font-size, 14px)/var(--isl-type-leading, 1.7) var(--dsw-font-family);
  --dsw-font-markdown-base-italic-font-weight: var(--isl-type-weight, 400);
  --dsw-font-markdown-base-italic-line-height: var(--isl-type-leading, 1.7);
  --dsw-font-markdown-base-italic: italic var(--isl-type-weight, 400) var(--dsh-content-font-size, 14px)/var(--isl-type-leading, 1.7) var(--dsw-font-family);
  --dsw-font-markdown-base-strong-italic-font-weight: var(--isl-type-strong-weight, 600);
  --dsw-font-markdown-base-strong-italic-line-height: var(--isl-type-leading, 1.7);
  --dsw-font-markdown-base-strong-italic: italic var(--isl-type-strong-weight, 600) var(--dsh-content-font-size, 14px)/var(--isl-type-leading, 1.7) var(--dsw-font-family);
  --dsw-font-markdown-table-font-weight: var(--isl-type-weight, 400);
  --dsw-font-markdown-table-line-height: var(--isl-type-leading, 1.7);
  --dsw-font-markdown-table: var(--isl-type-weight, 400) var(--dsh-content-font-size-secondary, 13px)/var(--isl-type-leading, 1.7) var(--dsw-font-family);
  --dsw-font-markdown-table-head-font-weight: var(--isl-type-strong-weight, 600);
  --dsw-font-markdown-table-head-line-height: var(--isl-type-leading, 1.7);
  --dsw-font-markdown-table-head: var(--isl-type-strong-weight, 600) var(--dsh-content-font-size-secondary, 13px)/var(--isl-type-leading, 1.7) var(--dsw-font-family);
}

/* MarkdownText has a direct strong { font-weight: 600 } rule. The production
   bundle scopes that class with a CSS-module prefix, so match the stable
   module suffix as well as the readable development class. Mirror the chosen
   emphasis weight so the weight control is not silently ignored. */
body[data-islands-ui][data-islands-type] .markdown strong,
body[data-islands-ui][data-islands-type] .markdown b,
body[data-islands-ui][data-islands-type] [class*="_markdown"] strong,
body[data-islands-ui][data-islands-type] [class*="_markdown"] b {
  font-weight: var(--isl-type-strong-weight, 700);
}

/* Short user messages are rendered as plain runs rather than Markdown. They
   are still reading text: include them in the chosen weight and leading so a
   long question breathes like the assistant's reply beside it. The host class
   is CSS-module hashed; its _plainRun suffix survives production builds. */
body[data-islands-ui][data-islands-type] [class*="_plainRun"] {
  font-weight: var(--isl-type-weight, 400);
  line-height: var(--isl-type-leading, 1.7);
}

/* Settings studio -------------------------------------------------------- */
.isl-typoPanel {
  --isl-typo-ink: var(--dsw-alias-label-primary, var(--isl-text, #1b2530));
  --isl-typo-muted: var(--dsw-alias-label-secondary, var(--isl-text-muted, #6b7788));
  --isl-typo-accent-ink: color-mix(in srgb, var(--isl-accent) 74%, var(--dsw-alias-label-primary, #1b2530));
  grid-column: 1 / -1;
  min-width: 0;
  box-sizing: border-box;
  padding: 16px 16px 15px;
  border: 1px solid var(--isl-border, rgba(17, 24, 39, .1));
  border-radius: 16px;
  background: var(--isl-surface, #fff);
  color: var(--isl-typo-ink);
  container-type: inline-size;
  container-name: isl-typo;
}
.isl-typoPanel *, .isl-typoPanel *::before, .isl-typoPanel *::after { box-sizing: border-box; }
.isl-typoHead { display: flex; align-items: flex-start; justify-content: space-between; gap: 14px; }
.isl-typoIdentity { display: flex; align-items: center; gap: 11px; min-width: 0; }
.isl-typoMark {
  flex: none;
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  border-radius: 12px;
  color: #fff;
  background: linear-gradient(145deg, color-mix(in srgb, var(--isl-accent) 76%, #fff) 0%, var(--isl-accent) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, .35);
  font: 700 19px/1 Georgia, "Times New Roman", serif;
  letter-spacing: -.06em;
}
.isl-typoMark b { font-weight: 400; opacity: .82; margin-left: 1px; }
.isl-typoTitle { margin: 0; font-size: 14px; line-height: 20px; font-weight: 650; color: var(--isl-typo-ink); }
.isl-typoDesc { margin: 3px 0 0; font-size: 11.5px; line-height: 17px; color: var(--isl-typo-muted); max-width: 520px; }
.isl-typoReset {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 29px;
  padding: 0 10px;
  border: 1px solid var(--isl-border, rgba(17, 24, 39, .1));
  border-radius: 9px;
  background: var(--isl-surface-muted, rgba(17, 24, 39, .035));
  color: var(--isl-typo-ink);
  font: 500 11.5px/1 var(--dsw-font-family, inherit);
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease, color 140ms ease;
}
.isl-typoReset:hover:not(:disabled) { border-color: var(--isl-border-strong, rgba(17, 24, 39, .2)); background: var(--isl-hover, rgba(17, 24, 39, .06)); }
.isl-typoReset:disabled, .isl-typoPreset:disabled, .isl-typoSelect:disabled { opacity: .42; cursor: default; }
.isl-typoPreset:disabled:active { transform: none; }
.isl-typoPanel .isl-typoRange:disabled { opacity: .46; cursor: default; }
.isl-typoReset:focus-visible, .isl-typoPreset:focus-visible, .isl-typoShortcut:focus-visible { outline: 2px solid var(--isl-accent); outline-offset: 2px; }

.isl-typoPresets { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-top: 14px; }
.isl-typoPreset {
  position: relative;
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
  min-height: 56px;
  padding: 8px 9px;
  border: 1px solid var(--isl-border-soft, var(--isl-border, rgba(17, 24, 39, .1)));
  border-radius: 12px;
  background: var(--isl-surface-muted, rgba(17, 24, 39, .035));
  color: var(--isl-typo-ink);
  text-align: left;
  cursor: pointer;
  transition: border-color 150ms ease, background 150ms ease, transform 150ms ease;
}
.isl-typoPreset:hover { border-color: var(--isl-border-strong, rgba(17, 24, 39, .22)); background: var(--isl-hover, rgba(17, 24, 39, .055)); }
.isl-typoPreset[aria-pressed='true'] {
  border-color: var(--isl-accent);
  background: color-mix(in srgb, var(--isl-accent) 9%, var(--isl-surface));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 32%, transparent);
}
.isl-typoPreset:active { transform: translateY(1px); }
.isl-typoGlyph {
  flex: none;
  width: 35px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 9px;
  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, .09));
  background: var(--isl-surface);
  color: var(--isl-typo-accent-ink);
  line-height: 1;
  overflow: hidden;
  white-space: nowrap;
}
.isl-typoPreset[aria-pressed='true'] .isl-typoGlyph { border-color: color-mix(in srgb, var(--isl-accent) 35%, transparent); }
.isl-typoPresetText { display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.isl-typoPresetName { font-size: 11.5px; line-height: 16px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.isl-typoPresetHint { font-size: 10px; line-height: 14px; color: var(--isl-typo-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

.isl-typoBody { display: grid; grid-template-columns: minmax(0, 1fr) 248px; gap: 14px; align-items: stretch; margin-top: 14px; min-width: 0; }
.isl-typoControls { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.isl-typoLibrary { display: flex; align-items: center; gap: 7px; min-width: 0; min-height: 23px; padding: 0 2px; }
.isl-typoLibraryLabel {
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--isl-typo-accent-ink);
  font-size: 10.5px;
  line-height: 16px;
  font-weight: 650;
  white-space: nowrap;
}
.isl-typoLibraryLabel::before {
  content: '';
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--isl-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--isl-accent) 16%, transparent);
}
.isl-typoLibraryHint { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--isl-typo-muted); font-size: 10.5px; line-height: 16px; }
.isl-typoRefresh {
  flex: none;
  height: 23px;
  padding: 0 8px;
  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, .09));
  border-radius: 7px;
  background: var(--isl-surface);
  color: var(--isl-typo-ink);
  font: 500 10.5px/1 var(--dsw-font-family, inherit);
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}
.isl-typoRefresh:hover:not(:disabled) { border-color: var(--isl-border-strong, rgba(17, 24, 39, .22)); background: var(--isl-surface-muted, rgba(17, 24, 39, .035)); }
.isl-typoRefresh:disabled { opacity: .52; cursor: default; }
.isl-typoRefresh:focus-visible { outline: 2px solid var(--isl-accent); outline-offset: 2px; }
.isl-typoRoles { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
.isl-typoRole {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
  padding: 8px 9px 8px 10px;
  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, .08));
  border-radius: 11px;
  background: var(--isl-surface-muted, rgba(17, 24, 39, .03));
}
.isl-typoRoleHead { display: flex; align-items: center; gap: 8px; min-width: 0; }
.isl-typoRoleTag {
  flex: none;
  min-width: 29px;
  height: 23px;
  padding: 0 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 7px;
  background: color-mix(in srgb, var(--isl-accent) 11%, transparent);
  color: var(--isl-typo-accent-ink);
  font-size: 10px;
  line-height: 1;
  font-weight: 650;
  letter-spacing: .01em;
  white-space: nowrap;
}
.isl-typoRoleLabel { flex: none; width: 78px; font-size: 12px; line-height: 18px; font-weight: 600; white-space: nowrap; }
.isl-typoSelect, .isl-typoWeight {
  flex: 1;
  min-width: 0;
  height: 28px;
  padding: 0 7px;
  border: 1px solid var(--isl-border, rgba(17, 24, 39, .12));
  border-radius: 8px;
  background: var(--isl-surface);
  color: var(--isl-typo-ink);
  font: 400 11.5px/1 var(--dsw-font-family, inherit);
  cursor: pointer;
  transition: border-color 140ms ease;
}
.isl-typoSelect:hover, .isl-typoWeight:hover { border-color: var(--isl-border-strong, rgba(17, 24, 39, .24)); }
.isl-typoSelect:focus-visible, .isl-typoWeight:focus-visible, .isl-typoRange:focus-visible { outline: 2px solid var(--isl-accent); outline-offset: 2px; }
.isl-typoSelect option { background-color: var(--isl-surface); color: var(--isl-typo-ink); }
.isl-typoRoleLine { display: flex; align-items: center; gap: 8px; min-width: 0; }
.isl-typoSizeName { flex: none; width: 78px; padding-left: 2px; font-size: 10.5px; line-height: 16px; color: var(--isl-typo-muted); white-space: nowrap; }
.isl-typoCustom {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
  padding: 8px;
  border: 1px solid color-mix(in srgb, var(--isl-accent) 28%, var(--isl-border-soft, rgba(17, 24, 39, .09)));
  border-radius: 9px;
  background: color-mix(in srgb, var(--isl-accent) 4%, var(--isl-surface));
}
.isl-typoCustomLabel { font-size: 10.5px; line-height: 16px; font-weight: 600; color: var(--isl-typo-ink); }
.isl-typoCustomRow { display: flex; align-items: center; gap: 6px; min-width: 0; }
.isl-typoInput {
  flex: 1;
  min-width: 0;
  height: 27px;
  padding: 0 8px;
  border: 1px solid var(--isl-border, rgba(17, 24, 39, .12));
  border-radius: 7px;
  background: var(--isl-surface);
  color: var(--isl-typo-ink);
  font: 400 11px/1.4 var(--dsw-font-family, inherit);
}
.isl-typoInput::placeholder { color: var(--isl-typo-muted); opacity: .72; }
.isl-typoInput:hover { border-color: var(--isl-border-strong, rgba(17, 24, 39, .24)); }
.isl-typoInput:focus-visible { outline: 2px solid var(--isl-accent); outline-offset: 1px; }
.isl-typoMini {
  flex: none;
  height: 27px;
  padding: 0 9px;
  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, .09));
  border-radius: 7px;
  background: var(--isl-surface);
  color: var(--isl-typo-ink);
  font: 500 10.5px/1 var(--dsw-font-family, inherit);
  white-space: nowrap;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}
.isl-typoMini:hover { border-color: var(--isl-border-strong, rgba(17, 24, 39, .22)); background: var(--isl-surface-muted, rgba(17, 24, 39, .035)); }
.isl-typoMiniPrimary {
  border-color: color-mix(in srgb, var(--isl-accent) 52%, transparent);
  background: color-mix(in srgb, var(--isl-accent) 13%, var(--isl-surface));
  color: var(--isl-typo-accent-ink);
  font-weight: 650;
}
.isl-typoMiniPrimary:hover { border-color: var(--isl-accent); background: color-mix(in srgb, var(--isl-accent) 20%, var(--isl-surface)); }
.isl-typoMini:focus-visible { outline: 2px solid var(--isl-accent); outline-offset: 2px; }
.isl-typoCustomHelp { margin: 0; color: var(--isl-typo-muted); font-size: 10px; line-height: 15px; overflow-wrap: anywhere; }
.isl-typoCustomError { color: #b5472d; }
.isl-typoValue {
  flex: none;
  min-width: 39px;
  text-align: right;
  color: var(--isl-typo-accent-ink);
  font-size: 11px;
  line-height: 16px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* Quiet custom range controls; native keyboard and screen-reader semantics. */
.isl-typoPanel .isl-typoRange {
  -webkit-appearance: none;
  appearance: none;
  flex: 1;
  min-width: 0;
  height: 18px;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  accent-color: var(--isl-accent);
}
.isl-typoPanel .isl-typoRange::-webkit-slider-runnable-track {
  height: 4px;
  border-radius: 99px;
  background: linear-gradient(to right, var(--isl-accent) 0 var(--isl-range-pct, 50%), color-mix(in srgb, var(--isl-accent) 14%, var(--isl-border, rgba(17, 24, 39, .12))) var(--isl-range-pct, 50%) 100%);
}
.isl-typoPanel .isl-typoRange::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 14px;
  height: 14px;
  margin-top: -5px;
  border-radius: 50%;
  border: 2px solid var(--isl-accent);
  background: var(--isl-surface);
  box-shadow: 0 1px 3px rgba(15, 23, 42, .2);
  transition: transform 120ms ease;
}
.isl-typoPanel .isl-typoRange:hover::-webkit-slider-thumb { transform: scale(1.1); }
.isl-typoPanel .isl-typoRange::-moz-range-track { height: 4px; border-radius: 99px; background: color-mix(in srgb, var(--isl-accent) 16%, var(--isl-border)); }
.isl-typoPanel .isl-typoRange::-moz-range-progress { height: 4px; border-radius: 99px; background: var(--isl-accent); }
.isl-typoPanel .isl-typoRange::-moz-range-thumb { width: 11px; height: 11px; border-radius: 50%; border: 2px solid var(--isl-accent); background: var(--isl-surface); }

.isl-typoMetrics { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .82fr); gap: 8px; min-width: 0; }
.isl-typoMetric {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 7px 9px 7px 10px;
  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, .08));
  border-radius: 11px;
  background: var(--isl-surface-muted, rgba(17, 24, 39, .03));
}
.isl-typoMetricLabel { font-size: 11.5px; line-height: 18px; font-weight: 600; white-space: nowrap; }
.isl-typoMetric .isl-typoValue { min-width: 44px; margin-left: 2px; }
.isl-typoWeight { flex: none; height: 26px; width: 82px; padding: 0 4px; font-size: 11px; }

.isl-typoPreview {
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, .09));
  border-radius: 13px;
  background: var(--isl-surface-muted, rgba(17, 24, 39, .035));
  overflow: hidden;
}
.isl-typoPreviewHead { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 11px; border-bottom: 1px solid var(--isl-border-soft, rgba(17, 24, 39, .08)); min-width: 0; }
.isl-typoPreviewLabel { display: inline-flex; align-items: center; gap: 6px; flex: none; font-size: 10.5px; line-height: 16px; font-weight: 650; letter-spacing: .035em; color: var(--isl-typo-muted); white-space: nowrap; }
.isl-typoLiveDot { width: 5px; height: 5px; border-radius: 50%; background: var(--isl-accent); box-shadow: 0 0 0 2.5px color-mix(in srgb, var(--isl-accent) 16%, transparent); }
.isl-typoPreviewMeta { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--isl-typo-muted); font-size: 10px; line-height: 15px; font-variant-numeric: tabular-nums; }
.isl-typoPaper {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 9px;
  min-width: 0;
  margin: 9px;
  padding: 12px 12px 11px;
  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, .08));
  border-radius: 10px;
  background: var(--isl-surface);
  box-shadow: 0 1px 2px rgba(15, 23, 42, .035);
  overflow: hidden;
}
.isl-typoSampleTitle { margin: 0; color: var(--isl-typo-ink); font-weight: 700; line-height: 1.38; overflow-wrap: anywhere; }
.isl-typoSampleText { margin: 0; color: var(--isl-typo-ink); overflow-wrap: anywhere; }
.isl-typoSamples { display: flex; flex-direction: column; gap: 6px; margin-top: 1px; min-width: 0; }
.isl-typoSampleRow { display: flex; align-items: baseline; gap: 7px; min-width: 0; }
.isl-typoSampleKind { flex: none; width: 30px; color: var(--isl-typo-muted); font: 500 9px/16px var(--dsw-font-family, sans-serif); letter-spacing: .02em; }
.isl-typoSampleRow code { min-width: 0; padding: 1px 5px; border-radius: 5px; background: var(--isl-surface-muted, rgba(17, 24, 39, .055)); color: var(--isl-typo-ink); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

/* Narrow settings panes: stack controls / preview, then presets. */
@container isl-typo (max-width: 620px) {
  .isl-typoPresets { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@container isl-typo (max-width: 575px) {
  .isl-typoBody { grid-template-columns: minmax(0, 1fr); }
  .isl-typoPreview { max-height: 270px; }
}
@container isl-typo (max-width: 380px) {
  .isl-typoPresets { grid-template-columns: minmax(0, 1fr); }
  .isl-typoHead { gap: 8px; }
  .isl-typoMetrics { grid-template-columns: minmax(0, 1fr); }
}

/* Compact shortcut in the quick-panel popover. */
.isl-typoShortcut {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  margin-top: 8px;
  padding: 7px 8px;
  border: 1px solid var(--isl-border-soft, rgba(17, 24, 39, .09));
  border-radius: 10px;
  background: var(--isl-surface-muted, rgba(17, 24, 39, .03));
  color: var(--dsw-alias-label-primary, inherit);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: border-color 140ms ease, background 140ms ease;
}
.isl-typoShortcut:hover { border-color: color-mix(in srgb, var(--isl-accent) 45%, var(--isl-border, transparent)); background: color-mix(in srgb, var(--isl-accent) 7%, var(--isl-surface-muted, transparent)); }
.isl-typoShortcutGlyph {
  flex: none;
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: color-mix(in srgb, var(--isl-accent) 12%, transparent);
  color: color-mix(in srgb, var(--isl-accent) 74%, var(--dsw-alias-label-primary, inherit));
  font: 700 13px/1 Georgia, "Times New Roman", serif;
  letter-spacing: -.06em;
}
.isl-typoShortcutText { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.isl-typoShortcutTitle { font-size: 11.5px; line-height: 16px; font-weight: 600; }
.isl-typoShortcutHint { font-size: 10px; line-height: 14px; opacity: .62; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.isl-typoShortcutChevron { flex: none; opacity: .42; font-size: 15px; line-height: 1; }

@media (prefers-reduced-motion: reduce) {
  .isl-typoPanel *, .isl-typoShortcut { transition: none !important; }
}
`;

    /* ── Typography studio ────────────────────────────────────────────────
       Native ThemeRuntime already owns families and sizes (and persists
       them). This layer gives those controls a friendlier, live-preview
       home, then adds the reading rhythm the host tokens do not expose:
       line-height and weight for body text and tables. All writes go to
       the public theme service; nothing here edits native style nodes. */

    const TYPOGRAPHY_KEY = 'dsh-islands-ui-plus:typography';
    const TYPOGRAPHY_EVENT = 'dsh-islands-ui-plus:typography-changed';
    const ISL_TYPO_ROLES = ['text', 'code', 'terminal'];
    const ISL_TYPO_DEFAULT = { preset: 'inherit', leading: 1.7, weight: 400 };
    const ISL_TYPO_LIMITS = {
      text: { min: 10, max: 22, step: 1, fallback: 14 },
      code: { min: 10, max: 16, step: 1, fallback: 11 },
      terminal: { min: 10, max: 20, step: 1, fallback: 13 },
      leading: { min: 1.4, max: 2.1, step: 0.05 },
    };
    const ISL_TYPO_WEIGHTS = [400, 500, 600, 700];
    const ISL_TYPO_OTHER = '__isl_other_local_font__';
    const ISL_TYPO_FONTS_PATH = '/glass-cards/local-fonts';
    const ISL_TYPO_FONTS_ID = 'isl-typo-local-fonts';

    /* Match the native normalizer for comparison only. Values handed to the
       theme service still pass through its own sanitizer. */
    function islTypoFamily(value) {
      return String(value ?? '').split(',')
        .map((name) => name.replace(/["'\\<>\u0000-\u001f\u007f]/gu, '').replace(/\s+/gu, ' ').trim())
        .filter(Boolean)
        .map((name) => /^(serif|sans-serif|monospace|cursive|fantasy|system-ui|ui-serif|ui-sans-serif|ui-monospace|ui-rounded|emoji|math|fangsong|-apple-system|blinkmacsystemfont)$/iu.test(name) ? name.toLowerCase() : '"' + name + '"')
        .join(', ');
    }

    const ISL_TYPO_FAMILIES = {
      modern: islTypoFamily('"Segoe UI Variable Text", "Segoe UI", "SF Pro Text", "PingFang SC", "Microsoft YaHei UI", "Noto Sans SC", sans-serif'),
      humanist: islTypoFamily('"Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", "STSong", "SimSun", serif'),
      monoModern: islTypoFamily('"Cascadia Code", "JetBrains Mono", "SF Mono", "Fira Code", Consolas, "PingFang SC", "Microsoft YaHei UI", monospace'),
      monoQuiet: islTypoFamily('"Cascadia Mono", "JetBrains Mono", "SF Mono", Consolas, "PingFang SC", "Microsoft YaHei UI", monospace'),
    };

    /* System font stacks only: nothing to download, licence, or fetch. Missing
       faces fall through to the next family in the same list. */
    const ISL_TYPO_PRESETS = [
      { id: 'inherit', glyph: 'Aa', glyphFont: 'var(--dsw-font-family, "Segoe UI", sans-serif)', glyphSize: '16px', glyphWeight: 500, leading: 1.7, weight: 400 },
      { id: 'clarity', glyph: 'Aa', glyphFont: '"Segoe UI Variable Text", "Segoe UI", sans-serif', glyphSize: '19px', glyphWeight: 500, leading: 1.8, weight: 400, families: { text: ISL_TYPO_FAMILIES.modern, code: ISL_TYPO_FAMILIES.monoModern, terminal: ISL_TYPO_FAMILIES.monoModern }, sizes: { text: 15, code: 12, terminal: 13 } },
      { id: 'humanist', glyph: '文', glyphFont: '"Georgia", "Noto Serif SC", "Songti SC", "SimSun", serif', glyphSize: '20px', glyphWeight: 400, leading: 1.9, weight: 400, families: { text: ISL_TYPO_FAMILIES.humanist, code: ISL_TYPO_FAMILIES.monoQuiet, terminal: ISL_TYPO_FAMILIES.monoQuiet }, sizes: { text: 16, code: 11, terminal: 13 } },
      { id: 'compact', glyph: 'Aa', glyphFont: '"Segoe UI Variable Text", "Segoe UI", sans-serif', glyphSize: '15px', glyphWeight: 600, leading: 1.55, weight: 400, families: { text: ISL_TYPO_FAMILIES.modern, code: ISL_TYPO_FAMILIES.monoQuiet, terminal: ISL_TYPO_FAMILIES.monoQuiet }, sizes: { text: 13, code: 10, terminal: 12 } },
    ];

    const ISL_TYPO_PREVIEW_FALLBACK = {
      text: '"Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif',
      code: '"Cascadia Code", Consolas, "Microsoft YaHei", monospace',
      terminal: '"Cascadia Mono", Consolas, "Microsoft YaHei", monospace',
    };

    const ISL_TYPO_TEXT = {
      zh: {
        title: '字体与排版',
        desc: '选一组舒服的字，马上应用到文字、代码和终端。设置自动保存，也可以细调每一项。',
        reset: '恢复默认', resetTitle: '恢复宿主默认的字体与排版',
        roles: { text: '正文与界面', code: '代码', terminal: '终端' },
        roleTags: { text: 'Aa', code: '</>', terminal: '>_' },
        sizeName: '字号', familyAria: '选择{role}字体', sizeAria: '调整{role}字号',
        sizeUnit: 'px', leading: '行高', weight: '字重',
        leadingAria: '调整正文行高', weightAria: '调整正文字重',
        familyLabels: { default: '宿主默认', modern: '现代无衬线', humanist: '人文衬线', monoModern: 'Cascadia Code 等宽', monoQuiet: 'Cascadia Mono 等宽' },
        customFamily: '当前自定义',
        weightNames: { 400: '常规', 500: '适中', 600: '半粗', 700: '加粗' },
        weightOption: '{value} · {name}',
        presetNames: {
          inherit: { name: '跟随宿主', hint: '原生字体与度量' },
          clarity: { name: '清晰易读', hint: '现代无衬线 · 舒展' },
          humanist: { name: '温润人文', hint: '衬线正文 · 书卷气' },
          compact: { name: '紧凑高效', hint: '小一号 · 更多内容' },
          custom: { name: '自定义', hint: '保留你的细调' },
        },
        presetGroup: '排版预设',
        previewLabel: '实时预览', previewMeta: '{size}px · {leading}× · {weight}',
        previewTitle: '清晰，从这一行开始。',
        previewLead: '让文字有', previewStrong: '清晰的层级', previewTail: '，也有从容的节奏。好排版不抢眼，却让每一次阅读都更省力。',
        codeTag: 'code', codeSample: 'const calm = true;', terminalTag: 'term', terminalSample: '$ dsh --theme calm',
        unavailable: '当前宿主未提供字体设置接口，仍可调整行高和字重。',
        shortcutTitle: '字体与排版', shortcutChevron: '›',
        stackGroup: '随宿主与预设组合',
        localGroup: '本机字体 · {count} 款',
        customGroup: '自定义',
        customOption: '其他本机字体…',
        manualFamily: '手动指定',
        localLibrary: '本机字体', localLoading: '正在读取已安装字体…', refreshing: '读取中…',
        refresh: '刷新', refreshTitle: '重新读取本机已安装的字体',
        localReady: '已发现 {count} 款 · 在字体菜单中选择',
        localReadyTitle: '已读取 {count} 款本机字体。展开任一角色的字体菜单，在本机字体组中直接选择；也可选「其他本机字体…」手动填写。',
        localEmpty: '未读到字体清单 · 可选「其他本机字体…」手动填写',
        localUnavailable: '字体清单暂不可用 · 可选「其他本机字体…」手动填写',
        customTitle: '指定{role}的本机字体',
        customHelp: '从已安装字体中选择，或直接输入字体名称。',
        customPlaceholder: '例如 Microsoft YaHei UI 或 LXGW WenKai',
        customAria: '输入{role}的本机字体名称', apply: '应用', cancel: '取消',
        customRequired: '请先输入字体名称。',
        customOne: '一次只能填写一个字体名称，请不要包含逗号。',
        customTooLong: '字体名称太长了，请检查是否粘贴了多余内容。',
      },
      en: {
        title: 'Typography',
        desc: 'Pick a comfortable voice for text, code, and terminal. Changes save automatically, and every detail can be tuned.',
        reset: 'Reset', resetTitle: 'Restore host-default fonts and rhythm',
        roles: { text: 'Text & UI', code: 'Code', terminal: 'Terminal' },
        roleTags: { text: 'Aa', code: '</>', terminal: '>_' },
        sizeName: 'Size', familyAria: 'Choose {role} font', sizeAria: 'Adjust {role} size',
        sizeUnit: 'px', leading: 'Leading', weight: 'Weight',
        leadingAria: 'Adjust body line height', weightAria: 'Adjust body font weight',
        familyLabels: { default: 'Host default', modern: 'Modern sans', humanist: 'Humanist serif', monoModern: 'Cascadia Code mono', monoQuiet: 'Cascadia Mono' },
        customFamily: 'Current custom',
        weightNames: { 400: 'Regular', 500: 'Medium', 600: 'Semibold', 700: 'Bold' },
        weightOption: '{value} · {name}',
        presetNames: {
          inherit: { name: 'Follow host', hint: 'Native fonts & rhythm' },
          clarity: { name: 'Clarity', hint: 'Modern sans · open' },
          humanist: { name: 'Humanist', hint: 'Serif · bookish calm' },
          compact: { name: 'Compact', hint: 'Tighter · fit more' },
          custom: { name: 'Custom', hint: 'Your own tuning' },
        },
        presetGroup: 'Typography presets',
        previewLabel: 'Live preview', previewMeta: '{size}px · {leading}× · {weight}',
        previewTitle: 'Clarity, in every line.',
        previewLead: 'Good typography stays quiet: ', previewStrong: 'clearer type', previewTail: ', a calmer rhythm, and less effort on every line.',
        codeTag: 'code', codeSample: 'const calm = true;', terminalTag: 'term', terminalSample: '$ dsh --theme calm',
        unavailable: 'This host has no font API; reading rhythm remains available.',
        shortcutTitle: 'Typography', shortcutChevron: '›',
        stackGroup: 'Host & curated stacks',
        localGroup: 'Installed fonts · {count}',
        customGroup: 'Custom',
        customOption: 'Other installed font…',
        manualFamily: 'Manual family',
        localLibrary: 'Local fonts', localLoading: 'Reading installed fonts…', refreshing: 'Reading…',
        refresh: 'Refresh', refreshTitle: 'Scan installed fonts again',
        localReady: '{count} found · choose one in any font menu',
        localReadyTitle: '{count} local font families found. Open any role menu and choose from Installed fonts, or pick Other installed font… to type a name.',
        localEmpty: 'No font list found · choose Other installed font… to type one',
        localUnavailable: 'Font list unavailable · choose Other installed font… to type one',
        customTitle: 'Choose a local font for {role}',
        customHelp: 'Pick an installed font or type its family name. The native theme service applies it.',
        customPlaceholder: 'e.g. Microsoft YaHei UI or LXGW WenKai',
        customAria: 'Enter the local font family for {role}', apply: 'Apply', cancel: 'Cancel',
        customRequired: 'Enter a font family name first.',
        customOne: 'Enter one font family at a time, without commas.',
        customTooLong: 'That family name is too long. Check for extra pasted text.',
      },
    };

    let typographySnapshot = null;

    function islTypoNormalize(value) {
      const source = value !== null && typeof value === 'object' ? value : {};
      const leading = Number(source.leading);
      const weight = Number(source.weight);
      const preset = typeof source.preset === 'string' && source.preset !== '' ? source.preset : ISL_TYPO_DEFAULT.preset;
      return {
        preset,
        leading: Number.isFinite(leading) ? Math.round(Math.max(ISL_TYPO_LIMITS.leading.min, Math.min(ISL_TYPO_LIMITS.leading.max, leading)) * 100) / 100 : ISL_TYPO_DEFAULT.leading,
        weight: ISL_TYPO_WEIGHTS.includes(weight) ? weight : ISL_TYPO_DEFAULT.weight,
      };
    }

    function typographySnapshotOf() {
      if (typographySnapshot === null) {
        let stored = null;
        try {
          const raw = window.localStorage.getItem(TYPOGRAPHY_KEY);
          if (raw !== null) stored = JSON.parse(raw);
        } catch {
          /* private mode or malformed draft: use defaults */
        }
        typographySnapshot = islTypoNormalize(stored);
      }
      return typographySnapshot;
    }

    function subscribeTypography(listener) {
      window.addEventListener(TYPOGRAPHY_EVENT, listener);
      return () => window.removeEventListener(TYPOGRAPHY_EVENT, listener);
    }

    function publishTypography() {
      typographySnapshot = null;
      window.dispatchEvent(new Event(TYPOGRAPHY_EVENT));
    }

    function useTypography() {
      return React.useSyncExternalStore(subscribeTypography, typographySnapshotOf);
    }

    function islTypoStore(next, announce) {
      typographySnapshot = islTypoNormalize(next);
      try {
        window.localStorage.setItem(TYPOGRAPHY_KEY, JSON.stringify(typographySnapshot));
      } catch {
        /* private mode: the in-memory snapshot still applies this session */
      }
      applyTypographyRhythm(typographySnapshot);
      if (announce !== false) publishTypography();
      return typographySnapshot;
    }

    /* Only the rhythm is local. Families and sizes always flow through the
       native theme service, so native settings and this studio stay in sync. */
    function applyTypographyRhythm(local) {
      const body = document.body;
      if (body === null) return;
      const value = islTypoNormalize(local);
      if (value.preset === 'inherit') {
        body.removeAttribute('data-islands-type');
        body.style.removeProperty('--isl-type-leading');
        body.style.removeProperty('--isl-type-weight');
        body.style.removeProperty('--isl-type-strong-weight');
        return;
      }
      body.setAttribute('data-islands-type', '');
      body.style.setProperty('--isl-type-leading', String(value.leading));
      body.style.setProperty('--isl-type-weight', String(value.weight));
      body.style.setProperty('--isl-type-strong-weight', value.weight >= 600 ? '700' : '600');
    }

    function islTypoApi() {
      const service = typeof themeService === 'undefined' ? null : themeService;
      if (!service || typeof service.getTheme !== 'function' || typeof service.setFontFamily !== 'function' || typeof service.setFontSize !== 'function') return null;
      return service;
    }

    function islTypoNative(api) {
      if (!api) return { families: { text: '', code: '', terminal: '' }, sizes: { text: ISL_TYPO_LIMITS.text.fallback, code: ISL_TYPO_LIMITS.code.fallback, terminal: ISL_TYPO_LIMITS.terminal.fallback } };
      let snapshot = null;
      try { snapshot = api.getTheme(); } catch { snapshot = null; }
      const families = snapshot && snapshot.fontFamilies ? snapshot.fontFamilies : {};
      const sizes = snapshot && snapshot.fontSizes ? snapshot.fontSizes : {};
      return {
        families: {
          text: typeof families.text === 'string' ? families.text : '',
          code: typeof families.code === 'string' ? families.code : '',
          terminal: typeof families.terminal === 'string' ? families.terminal : '',
        },
        sizes: {
          text: Number.isFinite(Number(sizes.text)) ? Number(sizes.text) : ISL_TYPO_LIMITS.text.fallback,
          code: Number.isFinite(Number(sizes.code)) ? Number(sizes.code) : ISL_TYPO_LIMITS.code.fallback,
          terminal: Number.isFinite(Number(sizes.terminal)) ? Number(sizes.terminal) : ISL_TYPO_LIMITS.terminal.fallback,
        },
      };
    }

    function islTypoResolved(local, native, hasApi) {
      if (local.preset === 'inherit') return 'inherit';
      if (local.preset === 'custom') return 'custom';
      const preset = ISL_TYPO_PRESETS.find((item) => item.id === local.preset);
      if (!preset || !preset.families) return 'custom';
      if (!hasApi || !native) return local.preset;
      if (Math.abs(local.leading - preset.leading) > 0.001 || local.weight !== preset.weight) return 'custom';
      for (const role of ISL_TYPO_ROLES) {
        if (islTypoFamily(native.families[role]) !== islTypoFamily(preset.families[role])) return 'custom';
        if (native.sizes[role] !== preset.sizes[role]) return 'custom';
      }
      return preset.id;
    }

    function islTypoRoleLabel(role, copy) {
      return copy.roles[role];
    }

    function islTypoApplyNativeFamily(api, role, value) {
      if (!api || !ISL_TYPO_ROLES.includes(role)) return;
      const next = islTypoFamily(value);
      try {
        if (islTypoFamily(api.getTheme().fontFamilies[role]) !== next) api.setFontFamily(role, next);
      } catch {
        try { api.setFontFamily(role, next); } catch { /* host API changed underneath us */ }
      }
    }

    function islTypoApplyNativeSize(api, role, value) {
      if (!api || !ISL_TYPO_ROLES.includes(role)) return;
      const spec = ISL_TYPO_LIMITS[role];
      const px = Math.max(spec.min, Math.min(spec.max, Math.round(Number(value))));
      if (!Number.isFinite(px)) return;
      try {
        if (api.getTheme().fontSizes[role] !== px) api.setFontSize(role, px);
      } catch {
        try { api.setFontSize(role, px); } catch { /* host API changed underneath us */ }
      }
    }

    function islTypoChoosePreset(id) {
      const preset = ISL_TYPO_PRESETS.find((item) => item.id === id);
      if (!preset) return;
      const api = islTypoApi();
      if (id !== 'inherit' && !api) return;
      /* Commit local state first: native setters emit theme/change, whose
         listener reads this snapshot and must already see the new rhythm. */
      islTypoStore({ preset: preset.id, leading: preset.leading, weight: preset.weight }, false);
      if (api) {
        for (const role of ISL_TYPO_ROLES) {
          islTypoApplyNativeFamily(api, role, preset.families ? preset.families[role] : '');
          islTypoApplyNativeSize(api, role, preset.sizes ? preset.sizes[role] : ISL_TYPO_LIMITS[role].fallback);
        }
      }
      publishTypography();
    }

    function islTypoChooseFamily(role, value) {
      const api = islTypoApi();
      if (!api || !ISL_TYPO_ROLES.includes(role)) return;
      const current = typographySnapshotOf();
      islTypoStore({ preset: 'custom', leading: current.leading, weight: current.weight }, false);
      islTypoApplyNativeFamily(api, role, value);
      publishTypography();
    }

    function islTypoChooseSize(role, value) {
      const api = islTypoApi();
      if (!api || !ISL_TYPO_ROLES.includes(role)) return;
      const spec = ISL_TYPO_LIMITS[role];
      const px = Math.max(spec.min, Math.min(spec.max, Math.round(Number(value))));
      if (!Number.isFinite(px)) return;
      const current = typographySnapshotOf();
      islTypoStore({ preset: 'custom', leading: current.leading, weight: current.weight }, false);
      islTypoApplyNativeSize(api, role, px);
      publishTypography();
    }

    function islTypoChooseLeading(value) {
      const current = typographySnapshotOf();
      const raw = Number(value);
      if (!Number.isFinite(raw)) return;
      const leading = Math.round(Math.max(ISL_TYPO_LIMITS.leading.min, Math.min(ISL_TYPO_LIMITS.leading.max, raw)) * 100) / 100;
      islTypoStore({ preset: 'custom', leading, weight: current.weight });
    }

    function islTypoChooseWeight(value) {
      const current = typographySnapshotOf();
      const weight = Number(value);
      if (!ISL_TYPO_WEIGHTS.includes(weight)) return;
      islTypoStore({ preset: 'custom', leading: current.leading, weight });
    }

    function islTypoFamilyOptions(role, copy) {
      const options = [{ value: '', label: copy.familyLabels.default }];
      if (role === 'text') {
        options.push({ value: ISL_TYPO_FAMILIES.modern, label: copy.familyLabels.modern });
        options.push({ value: ISL_TYPO_FAMILIES.humanist, label: copy.familyLabels.humanist });
      } else {
        options.push({ value: ISL_TYPO_FAMILIES.monoModern, label: copy.familyLabels.monoModern });
        options.push({ value: ISL_TYPO_FAMILIES.monoQuiet, label: copy.familyLabels.monoQuiet });
      }
      return options;
    }

    /* Keep only clean, distinct family names from the local read-only catalog.
       An unavailable/failed request returns null so the manual entry stays. */
    function islTypoReadableFonts(payload) {
      if (!payload || payload.ok !== true || !Array.isArray(payload.fonts)) return null;
      const seen = new Set();
      const fonts = [];
      for (const value of payload.fonts) {
        if (typeof value !== 'string') continue;
        const name = value.replace(/[\u0000-\u001f\u007f]/gu, ' ').replace(/\s+/gu, ' ').trim();
        if (name === '' || name.length > 96 || /[,"'\\<>`]/u.test(name)) continue;
        const key = name.toLocaleLowerCase('en-US');
        if (seen.has(key)) continue;
        seen.add(key);
        fonts.push(name);
      }
      return fonts;
    }

    function islTypoRangeStyle(value, min, max) {
      const pct = Math.max(0, Math.min(100, ((Number(value) - min) / (max - min)) * 100));
      return { '--isl-range-pct': pct.toFixed(2) + '%' };
    }

    function islTypoFormat(template, values) {
      return String(template).replace(/\{(\w+)\}/gu, (match, key) => (key in values ? String(values[key]) : match));
    }

    function IslandsTypographySettings() {
      const lang = useLocale() ?? 'en';
      const copy = String(lang).toLowerCase().startsWith('zh') ? ISL_TYPO_TEXT.zh : ISL_TYPO_TEXT.en;
      const local = useTypography();
      const api = islTypoApi();
      const native = islTypoNative(api);
      const active = islTypoResolved(local, native, api !== null);
      const nativeDirty = native.families.text !== '' || native.families.code !== '' || native.families.terminal !== ''
        || native.sizes.text !== ISL_TYPO_LIMITS.text.fallback || native.sizes.code !== ISL_TYPO_LIMITS.code.fallback || native.sizes.terminal !== ISL_TYPO_LIMITS.terminal.fallback;
      const canReset = local.preset !== 'inherit' || nativeDirty;
      const [localFonts, setLocalFonts] = React.useState([]);
      const [fontStatus, setFontStatus] = React.useState('loading');
      const fontTicket = React.useRef(0);
      const [customRole, setCustomRole] = React.useState(null);
      const [customName, setCustomName] = React.useState('');
      const [customError, setCustomError] = React.useState('');

      const loadLocalFonts = (refresh) => {
        const ticket = ++fontTicket.current;
        setFontStatus('loading');
        fetch(ISL_TYPO_FONTS_PATH + (refresh ? '?refresh=1' : ''), { method: 'GET', headers: { Accept: 'application/json' }, cache: 'no-store' })
          .then((response) => {
            if (!response.ok) throw new Error('HTTP ' + response.status);
            return response.json();
          })
          .then((payload) => {
            if (ticket !== fontTicket.current) return;
            const list = islTypoReadableFonts(payload);
            if (list === null) throw new Error('font catalog unavailable');
            setLocalFonts(list);
            setFontStatus(list.length > 0 ? 'ready' : 'empty');
          })
          .catch(() => {
            if (ticket !== fontTicket.current) return;
            setLocalFonts([]);
            setFontStatus('unavailable');
          });
      };

      React.useEffect(() => {
        loadLocalFonts(false);
        return () => { fontTicket.current += 1; };
      }, []);

      const localOptions = localFonts.map((name) => ({ value: islTypoFamily(name), label: name }));
      const libraryHint = fontStatus === 'loading' ? copy.localLoading
        : fontStatus === 'ready' ? islTypoFormat(copy.localReady, { count: localFonts.length })
          : fontStatus === 'empty' ? copy.localEmpty : copy.localUnavailable;
      const libraryTitle = fontStatus === 'ready' ? islTypoFormat(copy.localReadyTitle, { count: localFonts.length }) : libraryHint;

      const roleCards = ISL_TYPO_ROLES.map((role) => {
        const spec = ISL_TYPO_LIMITS[role];
        const options = islTypoFamilyOptions(role, copy);
        const knownOptions = options.concat(localOptions);
        const currentFamily = native.families[role];
        const known = knownOptions.find((option) => islTypoFamily(option.value) === islTypoFamily(currentFamily));
        const selectedFamily = known ? known.value : currentFamily;
        const unknown = !known;
        return h(
          'div', { className: 'isl-typoRole', key: role },
          h(
            'div', { className: 'isl-typoRoleHead' },
            h('span', { className: 'isl-typoRoleTag', 'aria-hidden': true }, copy.roleTags[role]),
            h('span', { className: 'isl-typoRoleLabel' }, copy.roles[role]),
            h(
              'select',
              {
                className: 'isl-typoSelect',
                value: selectedFamily,
                disabled: api === null,
                'aria-label': islTypoFormat(copy.familyAria, { role: copy.roles[role] }),
                title: native.families[role] || copy.familyLabels.default,
                onChange: (event) => {
                  const choice = event.target.value;
                  if (choice === ISL_TYPO_OTHER) {
                    setCustomRole(role);
                    setCustomName('');
                    setCustomError('');
                    return;
                  }
                  islTypoChooseFamily(role, choice);
                },
              },
              h('optgroup', { key: 'stacks', label: copy.stackGroup }, options.map((option) => h('option', { key: option.value || 'host', value: option.value }, option.label))),
              localOptions.length > 0 ? h('optgroup', { key: 'local', label: islTypoFormat(copy.localGroup, { count: localOptions.length }) }, localOptions.map((option) => h('option', { key: option.value, value: option.value }, option.label))) : null,
              h(
                'optgroup', { key: 'custom', label: copy.customGroup },
                unknown && currentFamily !== '' ? h('option', { key: 'current', value: currentFamily }, copy.customFamily + ' · ' + currentFamily) : null,
                h('option', { key: 'other', value: ISL_TYPO_OTHER }, copy.customOption),
              ),
            ),
          ),
          h(
            'div', { className: 'isl-typoRoleLine' },
            h('span', { className: 'isl-typoSizeName' }, copy.sizeName),
            h('input', {
              type: 'range', className: 'isl-typoRange', min: spec.min, max: spec.max, step: spec.step,
              value: native.sizes[role], disabled: api === null,
              style: islTypoRangeStyle(native.sizes[role], spec.min, spec.max),
              'aria-label': islTypoFormat(copy.sizeAria, { role: copy.roles[role] }),
              'aria-valuetext': native.sizes[role] + copy.sizeUnit,
              onChange: (event) => islTypoChooseSize(role, event.target.value),
            }),
            h('output', { className: 'isl-typoValue' }, native.sizes[role] + copy.sizeUnit),
          ),
          customRole === role ? h(
            'form',
            {
              className: 'isl-typoCustom',
              onSubmit: (event) => {
                event.preventDefault();
                const name = customName.trim();
                if (name === '') { setCustomError(copy.customRequired); return; }
                if (/[,\r\n]/u.test(name)) { setCustomError(copy.customOne); return; }
                if (name.length > 96) { setCustomError(copy.customTooLong); return; }
                islTypoChooseFamily(role, name);
                setCustomRole(null);
                setCustomName('');
                setCustomError('');
              },
            },
            h('label', { className: 'isl-typoCustomLabel', htmlFor: 'isl-typo-custom-' + role }, islTypoFormat(copy.customTitle, { role: copy.roles[role] })),
            h(
              'div', { className: 'isl-typoCustomRow' },
              h('input', {
                id: 'isl-typo-custom-' + role, className: 'isl-typoInput', type: 'text', list: ISL_TYPO_FONTS_ID,
                value: customName, placeholder: copy.customPlaceholder, spellCheck: false, autoComplete: 'off', autoFocus: true,
                'aria-label': islTypoFormat(copy.customAria, { role: copy.roles[role] }),
                onChange: (event) => { setCustomName(event.target.value); if (customError !== '') setCustomError(''); },
              }),
              h('button', { type: 'submit', className: 'isl-typoMini isl-typoMiniPrimary' }, copy.apply),
              h('button', { type: 'button', className: 'isl-typoMini', onClick: () => { setCustomRole(null); setCustomName(''); setCustomError(''); } }, copy.cancel),
            ),
            h('p', { className: customError === '' ? 'isl-typoCustomHelp' : 'isl-typoCustomHelp isl-typoCustomError', role: customError === '' ? undefined : 'alert' }, customError === '' ? copy.customHelp : customError),
          ) : null,
        );
      });

      const textSize = native.sizes.text;
      const inheritLeading = (24 + (textSize - 14)) / textSize;
      const previewLeading = active === 'inherit' ? inheritLeading : local.leading;
      const previewWeight = active === 'inherit' ? 400 : local.weight;
      const previewStrong = previewWeight >= 600 ? 700 : 600;
      const previewTextFont = native.families.text || ISL_TYPO_PREVIEW_FALLBACK.text;
      const previewCodeFont = native.families.code || ISL_TYPO_PREVIEW_FALLBACK.code;
      const previewTerminalFont = native.families.terminal || ISL_TYPO_PREVIEW_FALLBACK.terminal;
      const selectedName = copy.presetNames[active].name;
      const leadingText = previewLeading.toFixed(2);
      const previewMeta = islTypoFormat(copy.previewMeta, { size: textSize, leading: leadingText, weight: previewWeight });

      return h(
        'section', { className: 'isl-typoPanel', 'aria-labelledby': 'isl-typo-title' },
        h(
          'div', { className: 'isl-typoHead' },
          h(
            'div', { className: 'isl-typoIdentity' },
            h('span', { className: 'isl-typoMark', 'aria-hidden': true }, 'A', h('b', null, 'a')),
            h('div', null, h('h3', { id: 'isl-typo-title', className: 'isl-typoTitle' }, copy.title), h('p', { className: 'isl-typoDesc' }, copy.desc)),
          ),
          h('button', { type: 'button', className: 'isl-typoReset', disabled: !canReset, title: copy.resetTitle, 'aria-label': copy.resetTitle, onClick: () => islTypoChoosePreset('inherit') }, copy.reset),
        ),
        api === null ? h('p', { className: 'isl-typoDesc', role: 'status' }, copy.unavailable) : null,
        h(
          'div', { className: 'isl-typoPresets', role: 'group', 'aria-label': copy.presetGroup },
          ISL_TYPO_PRESETS.map((preset) => {
            const words = copy.presetNames[preset.id];
            return h(
              'button',
              {
                type: 'button', key: preset.id, className: 'isl-typoPreset', 'aria-pressed': active === preset.id,
                disabled: api === null && preset.id !== 'inherit', title: words.name + ' — ' + words.hint,
                onClick: () => islTypoChoosePreset(preset.id),
              },
              h('span', { className: 'isl-typoGlyph', 'aria-hidden': true, style: { fontFamily: preset.glyphFont, fontSize: preset.glyphSize, fontWeight: preset.glyphWeight } }, preset.glyph),
              h('span', { className: 'isl-typoPresetText' }, h('span', { className: 'isl-typoPresetName' }, words.name), h('span', { className: 'isl-typoPresetHint' }, words.hint)),
            );
          }),
        ),
        h(
          'div', { className: 'isl-typoBody' },
          h(
            'div', { className: 'isl-typoControls' },
            h(
              'div', { className: 'isl-typoLibrary' },
              h('span', { className: 'isl-typoLibraryLabel' }, copy.localLibrary),
              h('span', { className: 'isl-typoLibraryHint', title: libraryTitle }, libraryHint),
              h('button', { type: 'button', className: 'isl-typoRefresh', disabled: fontStatus === 'loading', title: copy.refreshTitle, onClick: () => loadLocalFonts(true) }, fontStatus === 'loading' ? copy.refreshing : copy.refresh),
            ),
            h('div', { className: 'isl-typoRoles' }, roleCards),
            h(
              'div', { className: 'isl-typoMetrics' },
              h(
                'div', { className: 'isl-typoMetric' },
                h('span', { className: 'isl-typoMetricLabel' }, copy.leading),
                h('input', {
                  type: 'range', className: 'isl-typoRange', min: ISL_TYPO_LIMITS.leading.min, max: ISL_TYPO_LIMITS.leading.max, step: ISL_TYPO_LIMITS.leading.step,
                  value: local.leading, style: islTypoRangeStyle(local.leading, ISL_TYPO_LIMITS.leading.min, ISL_TYPO_LIMITS.leading.max),
                  'aria-label': copy.leadingAria, 'aria-valuetext': local.leading.toFixed(2),
                  onChange: (event) => islTypoChooseLeading(event.target.value),
                }),
                h('output', { className: 'isl-typoValue' }, local.leading.toFixed(2) + '×'),
              ),
              h(
                'div', { className: 'isl-typoMetric' },
                h('span', { className: 'isl-typoMetricLabel' }, copy.weight),
                h(
                  'select', { className: 'isl-typoWeight', value: local.weight, 'aria-label': copy.weightAria, onChange: (event) => islTypoChooseWeight(event.target.value) },
                  ISL_TYPO_WEIGHTS.map((weight) => h('option', { key: weight, value: weight }, islTypoFormat(copy.weightOption, { value: weight, name: copy.weightNames[weight] }))),
                ),
              ),
            ),
          ),
          h(
            'div', { className: 'isl-typoPreview' },
            h('div', { className: 'isl-typoPreviewHead' }, h('span', { className: 'isl-typoPreviewLabel' }, h('span', { className: 'isl-typoLiveDot', 'aria-hidden': true }), copy.previewLabel), h('span', { className: 'isl-typoPreviewMeta' }, previewMeta)),
            h(
              'div', { className: 'isl-typoPaper' },
              h('p', { className: 'isl-typoSampleTitle', style: { fontFamily: previewTextFont, fontSize: (textSize + 2) + 'px' } }, copy.previewTitle),
              h('p', { className: 'isl-typoSampleText', style: { fontFamily: previewTextFont, fontSize: textSize + 'px', lineHeight: previewLeading, fontWeight: previewWeight } }, copy.previewLead, h('strong', { style: { fontWeight: previewStrong } }, copy.previewStrong), copy.previewTail),
              h(
                'div', { className: 'isl-typoSamples', 'aria-hidden': true },
                h('div', { className: 'isl-typoSampleRow' }, h('span', { className: 'isl-typoSampleKind' }, copy.codeTag), h('code', { style: { fontFamily: previewCodeFont, fontSize: native.sizes.code + 'px' } }, copy.codeSample)),
                h('div', { className: 'isl-typoSampleRow' }, h('span', { className: 'isl-typoSampleKind' }, copy.terminalTag), h('code', { style: { fontFamily: previewTerminalFont, fontSize: native.sizes.terminal + 'px' } }, copy.terminalSample)),
              ),
            ),
          ),
        ),
        h('datalist', { id: ISL_TYPO_FONTS_ID }, localFonts.map((name) => h('option', { key: name, value: name }))),
      );
    }

    /** Subscribe to OS dark-mode changes when the user picked 'auto'. */
    function installThemeMediaListener() {
      if (typeof window.matchMedia !== 'function') return () => {};
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => {
        if (readTheme() === 'auto') applyTheme('auto');
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
      }
      if (typeof mq.addListener === 'function') {
        mq.addListener(onChange);
        return () => mq.removeListener(onChange);
      }
      return () => {};
    }

    function useLocale() {
      return React.useSyncExternalStore(
        (listener) => (localeService === undefined ? () => {} : localeService.subscribe(listener)),
        () => (localeService === undefined ? 'en' : localeService.getSnapshot().active),
      );
    }

    /** Sidebar glyph for the window bar (divider on the left, workspace rail). */
    function PanelGlyph() {
      return h(
        'svg',
        { width: 16, height: 16, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('rect', {
          x: 2.5,
          y: 3.5,
          width: 15,
          height: 13,
          rx: 3,
          stroke: 'currentColor',
          strokeWidth: 1.5,
        }),
        h('path', { d: 'M7.5 4v12', stroke: 'currentColor', strokeWidth: 1.5 }),
      );
    }

    /** Mirror glyph for the right sidebar toggle (divider on the right). */
    function RightPanelGlyph() {
      return h(
        'svg',
        { width: 16, height: 16, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('rect', {
          x: 2.5,
          y: 3.5,
          width: 15,
          height: 13,
          rx: 3,
          stroke: 'currentColor',
          strokeWidth: 1.5,
        }),
        h('path', { d: 'M12.5 4v12', stroke: 'currentColor', strokeWidth: 1.5 }),
      );
    }

    function ChevronGlyph() {
      return h(
        'svg',
        { width: 12, height: 12, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'm4 6 4 4 4-4', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }

    function DownloadGlyph({ size = 16 }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M10 3.4v8.2', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' }),
        h('path', { d: 'm6.7 8.7 3.3 3.3 3.3-3.3', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M4.5 15.6h11', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' }),
      );
    }

    function RestartGlyph({ size = 16 }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M16.4 8.1A6.5 6.5 0 1 0 16.4 12', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' }),
        h('path', { d: 'M16.4 3.9v4.2h-4.2', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }

    /** Clamped download percentage, or null when the host reported none. */
    function updatePercent(state) {
      const raw = Number(state?.percent);
      if (!Number.isFinite(raw)) return null;
      return Math.max(0, Math.min(100, Math.round(raw)));
    }

    /**
     * Progress ring drawn inside the disc edge. `downloading` is determinate:
     * the circle carries `pathLength="100"`, so the dash is a percentage and
     * the CSS transition smooths the steps. The other busy phases have no
     * numbers to show, so the same ring sweeps instead — steady while files
     * are verified, faster and breathing while the app prepares to restart.
     */
    function UpdateRing({ phase, percent }) {
      const indeterminate = percent === null || phase !== 'downloading';
      const motion = phase === 'installing' ? 'is-install' : 'is-verify';
      return h(
        'svg',
        {
          className: `isl-updateRing${indeterminate ? ` ${motion}` : ''}`,
          viewBox: '0 0 30 30',
          'aria-hidden': true,
          focusable: 'false',
        },
        h('circle', { className: 'isl-updateRingTrack', cx: 15, cy: 15, r: 12, pathLength: 100 }),
        h('circle', {
          className: 'isl-updateRingBar',
          cx: 15,
          cy: 15,
          r: 12,
          pathLength: 100,
          strokeDasharray: indeterminate ? undefined : `${percent} ${100 - percent}`,
        }),
      );
    }

    /**
     * Glyph for the rail update button. A download in flight has none: the ring
     * is the whole state, and the centre stays clear so the arc reads as
     * progress instead of decoration.
     */
    function UpdateGlyph({ phase, size = 16 }) {
      if (phase === 'downloading') return null;
      if (phase === 'available' || phase === 'error') return h(DownloadGlyph, { size });
      if (phase === 'verifying') return h(CheckGlyph, { size });
      return h(RestartGlyph, { size });
    }

    function readRailPins() {
      try {
        const raw = window.localStorage.getItem(RAIL_PIN_KEY);
        const parsed = raw === null ? [] : JSON.parse(raw);
        return Array.isArray(parsed) ? parsed.filter((id) => typeof id === 'string') : [];
      } catch {
        return [];
      }
    }

    function uniqueRailIds(values) {
      const seen = new Set();
      const result = [];
      for (const value of values) {
        if (typeof value !== 'string' || value === '' || seen.has(value)) continue;
        seen.add(value);
        result.push(value);
      }
      return result;
    }

    function sanitizeLowerOrder(values) {
      const known = uniqueRailIds(Array.isArray(values) ? values : []).filter((id) => LOWER_RAIL_IDS.includes(id));
      return [...known, ...LOWER_RAIL_IDS.filter((id) => !known.includes(id))];
    }

    /**
     * The rail shows every panel entry by default and remembers the user's
     * order and the entries they hid. Configurations written by 1.0.x only
     * stored pins, so they are read once and migrated into an order prefix.
     * `lowerOrder` stores the arrangement of the two standalone lower icons.
     */
    let islRailMemory = null;
    let islRailSnapTick = 0;

    function readRailConfig() {
      try {
        const raw = window.localStorage.getItem(RAIL_CONFIG_KEY);
        if (raw !== null) {
          const parsed = JSON.parse(raw);
          return {
            order: uniqueRailIds(Array.isArray(parsed?.order) ? parsed.order : []),
            hidden: uniqueRailIds(Array.isArray(parsed?.hidden) ? parsed.hidden : []),
            lowerOrder: sanitizeLowerOrder(parsed?.lowerOrder),
          };
        }
      } catch {
        /* storage blocked or corrupt: fall through to the page-local copy */
      }
      // Private shells refuse localStorage.setItem, so a confirmed write keeps
      // its own copy for this page; without it every hide/drag would snap back.
      if (islRailMemory !== null) {
        return {
          order: [...islRailMemory.order],
          hidden: [...islRailMemory.hidden],
          lowerOrder: [...islRailMemory.lowerOrder],
        };
      }
      return {
        order: uniqueRailIds(['schedules', 'plugins', ...readRailPins()]),
        hidden: [],
        lowerOrder: [...LOWER_RAIL_IDS],
      };
    }

    let islRailSnapRaw = null;
    let islRailSnap = null;
    function railSnapshot() {
      let raw = null;
      try { raw = window.localStorage.getItem(RAIL_CONFIG_KEY); } catch { raw = null; }
      // useSyncExternalStore compares snapshots by identity, so the cache key
      // has to change whenever what readRailConfig would return changes:
      // the stored text when storage works, a write counter when it does not.
      const key = raw !== null ? `raw:${raw}` : (islRailMemory !== null ? `mem:${islRailSnapTick}` : 'default');
      if (key !== islRailSnapRaw) {
        islRailSnapRaw = key;
        islRailSnap = readRailConfig();
      }
      return islRailSnap;
    }

    function useRailData() {
      return React.useSyncExternalStore(
        (listener) => {
          window.addEventListener(RAIL_CONFIG_EVENT, listener);
          window.addEventListener('storage', listener);
          return () => {
            window.removeEventListener(RAIL_CONFIG_EVENT, listener);
            window.removeEventListener('storage', listener);
          };
        },
        railSnapshot,
        railSnapshot,
      );
    }

    function visibleLowerIds(config) {
      const hidden = Array.isArray(config?.hidden) ? config.hidden : [];
      return sanitizeLowerOrder(config?.lowerOrder).filter((id) => !hidden.includes(id));
    }

    function moveLowerBefore(id, beforeId) {
      const current = readRailConfig();
      const order = sanitizeLowerOrder(current.lowerOrder);
      const without = order.filter((value) => value !== id);
      let index = beforeId === null ? without.length : without.indexOf(beforeId);
      if (index === -1) index = without.length;
      without.splice(index, 0, id);
      if (without.every((value, at) => value === order[at])) return;
      writeRailConfig({ ...current, lowerOrder: without });
    }

    // The two lower icons sit in independent shell.overlay seats, so their
    // drag gesture is shared here rather than owned by a single React tree.
    function beginLowerDrag(event, id, tip) {
      if (event.button !== 0 || islLowerDragRef !== null) return;
      tip?.hide();
      const pointerId = event.pointerId;
      const startX = event.clientX;
      const startY = event.clientY;
      const source = event.currentTarget;
      const origin = source.getBoundingClientRect();
      const state = {
        id,
        active: false,
        ghost: null,
        offsetX: startX - origin.left,
        offsetY: startY - origin.top,
      };
      const positionGhost = (x, y) => {
        if (state.ghost === null) return;
        state.ghost.style.transform = `translate3d(${x - state.offsetX}px, ${y - state.offsetY}px, 0)`;
      };
      const detach = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp, true);
        window.removeEventListener('pointercancel', onUp, true);
        if (state.ghost !== null) {
          state.ghost.remove();
          state.ghost = null;
        }
      };
      const beforeLowerAt = (clientY) => {
        for (const other of visibleLowerIds(readRailConfig())) {
          if (other === id) continue;
          const node = document.querySelector(`[data-lower-id="${other}"]`);
          if (node === null) continue;
          const rect = node.getBoundingClientRect();
          if (clientY < rect.top + rect.height / 2) return other;
        }
        return null;
      };
      const onMove = (moveEvent) => {
        if (moveEvent.pointerId !== pointerId) return;
        if (!state.active) {
          if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 4) return;
          state.active = true;
          islLowerSuppressClick = true;
          const ghost = source.cloneNode(true);
          ghost.className = 'isl-railGhost';
          ghost.removeAttribute('data-lower-id');
          ghost.removeAttribute('data-draggable');
          ghost.removeAttribute('title');
          ghost.removeAttribute('aria-label');
          ghost.removeAttribute('aria-expanded');
          ghost.removeAttribute('aria-pressed');
          ghost.setAttribute('aria-hidden', 'true');
          ghost.tabIndex = -1;
          state.ghost = ghost;
          positionGhost(moveEvent.clientX, moveEvent.clientY);
          document.body.appendChild(ghost);
        }
        moveEvent.preventDefault();
        positionGhost(moveEvent.clientX, moveEvent.clientY);
        moveLowerBefore(id, beforeLowerAt(moveEvent.clientY));
      };
      const onUp = (upEvent) => {
        if (upEvent.pointerId !== pointerId) return;
        detach();
        islLowerDragRef = null;
        if (!state.active) return;
        upEvent.preventDefault();
        window.setTimeout(() => { islLowerSuppressClick = false; }, 0);
      };
      islLowerDragRef = state;
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', onUp, true);
      window.addEventListener('pointercancel', onUp, true);
    }

    function writeRailConfig(config) {
      let stored = false;
      try {
        window.localStorage.setItem(RAIL_CONFIG_KEY, JSON.stringify(config));
        stored = true;
      } catch {
        /* private mode: remember the arrangement for this page below. */
      }
      if (stored) {
        islRailMemory = null;
        try {
          // The legacy key only seeds the first migration; drop it once the
          // new configuration exists so clearing that key resets the rail.
          window.localStorage.removeItem(RAIL_PIN_KEY);
        } catch {}
      } else {
        islRailMemory = {
          order: Array.isArray(config?.order) ? [...config.order] : [],
          hidden: Array.isArray(config?.hidden) ? [...config.hidden] : [],
          lowerOrder: sanitizeLowerOrder(config?.lowerOrder),
        };
        islRailSnapTick += 1;
      }
      window.dispatchEvent(new Event(RAIL_CONFIG_EVENT));
    }


    function HouseGlyph() {
      // Double-circle launcher: an outer ring plus a filled inner dot. Both use
      // currentColor so the whole mark tracks the active palette accent.
      return h('svg', { width: 20, height: 20, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 10, cy: 10, r: 7.4, stroke: 'currentColor', strokeWidth: 1.7 }),
        h('circle', { cx: 10, cy: 10, r: 3.1, fill: 'currentColor' }));
    }

    function ClockGlyph() {
      return h('svg', { width: 18, height: 18, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 10, cy: 10, r: 7, stroke: 'currentColor', strokeWidth: 1.5 }),
        h('path', { d: 'M10 6.2V10l2.6 1.6', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }));
    }

    function PluginsGlyph() {
      return h('svg', { width: 18, height: 18, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('rect', { x: 3, y: 3, width: 6, height: 6, rx: 1.6, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('rect', { x: 11, y: 3, width: 6, height: 6, rx: 1.6, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('rect', { x: 3, y: 11, width: 6, height: 6, rx: 1.6, stroke: 'currentColor', strokeWidth: 1.4 }),
        h('path', { d: 'M14 11v6M11 14h6', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }));
    }

    function PlugGlyph() {
      return h('svg', { width: 17, height: 17, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M7 3v4M13 3v4M5 7h10v3a5 5 0 0 1-10 0V7ZM10 15v3', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    /**
     * The one check mark in the bundle: the rail menu ticks and the update
     * disc both draw it. Earlier builds declared it three times and the last
     * declaration silently won, so the update glyph ignored its `size` prop.
     */
    function CheckGlyph(props) {
      const size = props && props.size ? props.size : 14;
      return h('svg', { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'm3 8.4 3.2 3.2L13 4.8', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }));
    }

    function RailMenuGlyph() {
      return h('svg', { width: 18, height: 18, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M4 6h12M4 10h12M4 14h12', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round' }));
    }

    function GearGlyph() {
      return h('svg', { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 12, cy: 12, r: 3, stroke: 'currentColor', strokeWidth: 1.6 }),
        h('path', {
          d: 'M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z',
          stroke: 'currentColor',
          strokeWidth: 1.6,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      );
    }

    /**
     * Best effort selection of one settings section once the dialog is up. The
     * settings navigation has no service of its own, so the row is matched by
     * its label inside the dialog and simply skipped when it is not there.
     */
    function revealSettingsSection(label) {
      if (typeof label !== 'string' || label === '') return;
      let attempts = 0;
      const tick = () => {
        attempts += 1;
        const scope = document.querySelector(HOST.SETTINGS_DIALOG) ?? document;
        const cells = [
          ...scope.querySelectorAll(`button, a, [role="tab"], [role="option"], ${partSelector('settings-nav-cell')}`),
        ];
        const target = cells.find((cell) => (cell.textContent ?? '').trim() === label);
        if (target instanceof HTMLElement) {
          target.click();
          return;
        }
        if (attempts < 12) window.setTimeout(tick, 120);
      };
      window.setTimeout(tick, 140);
    }

    /** The Settings row inside the account menu, if that menu is open. */
    function accountSettingsItem() {
      return [
        ...document.querySelectorAll('[role="menu"] [role="menuitem"], [role="menu"] [role="menuitemradio"], [role="menu"] button, [role="menu"] a'),
      ].find((element) => /设置|Settings|偏好|Preferences/i.test(element.textContent ?? '')) ?? null;
    }

    function openSettings(options) {
      const section = options?.section;
      // The dialog may already be open (the compatibility banner lives inside
      // it); clicking the toggle again would close it.
      if (document.querySelector(HOST.SETTINGS_DIALOG) !== null) {
        revealSettingsSection(section);
        return;
      }
      // Some builds expose a direct settings trigger in the sidebar foot; the
      // account menu path remains for builds that fold Settings into a menu.
      const direct = document.querySelector(HOST.SETTINGS_TRIGGER);
      if (direct instanceof HTMLElement) {
        direct.click();
        revealSettingsSection(section);
        return;
      }
      const trigger = document.querySelector(`${partSelector('foot-area')} button[aria-haspopup="menu"]`);
      if (trigger instanceof HTMLElement) {
        // Click the account menu's Settings row as soon as it exists. Waiting a
        // fixed delay lets the account menu paint and reads as an extra step.
        // A mutation observer fires before the next paint, so the menu never
        // becomes the visible intermediate state.
        let observer = null;
        let timer = null;
        const stop = () => {
          observer?.disconnect();
          observer = null;
          if (timer !== null) window.clearTimeout(timer);
          timer = null;
        };
        const clickSettings = () => {
          if (document.querySelector(HOST.SETTINGS_DIALOG) !== null) {
            stop();
            return true;
          }
          const item = accountSettingsItem();
          if (!(item instanceof HTMLElement)) return false;
          stop();
          item.click();
          return true;
        };
        if (trigger.getAttribute('aria-expanded') !== 'true') trigger.click();
        if (!clickSettings()) {
          observer = new MutationObserver(() => {
            clickSettings();
          });
          observer.observe(document.body, { childList: true, subtree: true });
          timer = window.setTimeout(stop, 800);
        }
        revealSettingsSection(section);
        return;
      }
      try {
        const row = (shortcutsService?.catalog?.getSnapshot?.() ?? []).find(
          (value) => value.id === 'settings.open' && value.binding !== null && value.binding !== undefined,
        );
        if (row?.binding !== undefined) {
          const modifiers = new Set(row.binding.modifiers ?? []);
          window.dispatchEvent(
            new KeyboardEvent('keydown', {
              code: row.binding.code,
              key: ',',
              metaKey: modifiers.has('meta'),
              ctrlKey: modifiers.has('control'),
              altKey: modifiers.has('alt'),
              shiftKey: modifiers.has('shift'),
              bubbles: true,
              cancelable: true,
            }),
          );
        }
      } catch {
        /* ignore */
      }
      revealSettingsSection(section);
    }

    function LocateGlyph() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('circle', { cx: 8, cy: 8, r: 4, stroke: 'currentColor', strokeWidth: 1.3 }),
        h('path', { d: 'M8 1.5v2.2M8 12.3v2.2M1.5 8h2.2M12.3 8h2.2', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' }));
    }

    function defaultPinIcon() {
      try {
        const entries = slotsService?.entriesOfSlot?.('contextMenu.icon') ?? [];
        const entry =
          entries.find((value) => value.options?.key === 'workspace.unpin') ??
          entries.find((value) => value.options?.key === 'workspace.pin');
        if (entry?.component !== undefined) return h(entry.component, { size: 14 });
      } catch {
        /* fall back to the local glyph */
      }
      return h(PinGlyph);
    }

    /** A second click while the list is still opening must not race the first. */
    let locating = false;

    /**
     * Escape a value for a quoted attribute selector. Row keys are ids, but a
     * session id never gets concatenated into a selector without this.
     */
    function rowKeyValue(value) {
      return String(value).replaceAll('\\', '\\\\').replaceAll('"', '\\"');
    }

    /** One paint, with a timer fallback for a background window. */
    function nextFrame() {
      return new Promise((resolve) => {
        let settled = false;
        const done = () => {
          if (settled) return;
          settled = true;
          resolve();
        };
        requestAnimationFrame(done);
        window.setTimeout(done, 120);
      });
    }

    /**
     * Reveal a pinned session in the workspace list.
     *
     * The Workspace row is the host's `treeitem` and toggles on a plain click,
     * but its descendants also carry `aria-expanded`: the "..." context-menu
     * trigger and the overflow button. Expanding through a descendant lookup
     * therefore clicked the menu trigger, opened the Workspace menu at the
     * viewport origin (the row actions are hidden until hover, so the trigger
     * has no rect) and left the group collapsed. Match the session by its row
     * key instead of by title, and toggle the row itself.
     */
    async function revealPinnedSession(sessionId, workspaceId) {
      if (locating) return;
      locating = true;
      try {
        const sessionSelector = `[data-row-key="session:${rowKeyValue(sessionId)}"]`;
        const findSession = () => document.querySelector(sessionSelector);
        const projectRows = () => [...document.querySelectorAll(HOST.WORKSPACE_ROW)];
        const expanded = (row) => row.getAttribute('aria-expanded') === 'true';
        const rowKey = (row) => row.getAttribute('data-row-key');
        const findWorkspace = (id) =>
          document.querySelector(`[data-row-key="workspace:${rowKeyValue(id)}"]`);
        // HoverCard wraps both Workspace and session anchors in a span, so a
        // row's parent is not its group section. A section is the child of the
        // tree itself or of an enclosing role=group.
        const sectionOf = (row) => {
          let node = row.parentElement;
          while (node !== null) {
            const parent = node.parentElement;
            if (parent === null) return null;
            const role = parent.getAttribute('role');
            if (role === 'group' || role === 'tree') return node;
            node = parent;
          }
          return null;
        };

        let row = findSession();
        const reopened = new Set();

        // Expand collapsed Workspaces until the target mounts. A single pass
        // is not enough: opening a nested Workspace mounts its children
        // collapsed, and those children need their own click.
        for (let pass = 0; row === null && pass < 16; pass += 1) {
          const collapsed = projectRows().filter((project) => !expanded(project));
          if (collapsed.length === 0) break;
          for (const project of collapsed) {
            if (!project.isConnected || expanded(project)) continue;
            project.click();
            reopened.add(rowKey(project));
          }
          await nextFrame();
          row = findSession();
        }

        // The host only paints a small window of sessions per group. The
        // target is normally pinned to the front, but when it sits behind the
        // overflow button, raise that group's watermark until the row exists.
        for (let step = 0; row === null && step < 10; step += 1) {
          const owner = workspaceId === undefined ? null : findWorkspace(workspaceId);
          const section = owner === null ? null : sectionOf(owner);
          const overflow =
            section?.querySelector(':scope > [data-row-key^="overflow:"]') ??
            (workspaceId === undefined
              ? document.querySelector('[data-row-key="overflow:"]')
              : null);
          if (!(overflow instanceof HTMLElement)) break;
          overflow.click();
          await nextFrame();
          row = findSession();
        }

        // The owning Workspace is the project row in the same group section;
        // nested ancestors are the project rows above each enclosing
        // role=group. Keep them open after undoing the temporary expansion.
        const keep = new Set();
        if (row !== null) {
          let section = sectionOf(row);
          let owner = section?.querySelector(HOST.WORKSPACE_ROW) ?? null;
          while (section !== null && owner !== null) {
            keep.add(rowKey(owner));
            const group = section.parentElement;
            if (!(group instanceof HTMLElement) || group.getAttribute('role') !== 'group') break;
            section = group.parentElement;
            owner = section instanceof HTMLElement ? section.querySelector(HOST.WORKSPACE_ROW) : null;
          }
        }

        // Restore the groups this run opened only to make the target
        // reachable. Walk deepest first so a child's expansion state is
        // reverted before its parent unmounts it.
        for (const key of [...reopened].reverse()) {
          if (keep.has(key)) continue;
          const project = projectRows().find((candidate) => rowKey(candidate) === key);
          if (project !== undefined && project.isConnected && expanded(project)) project.click();
        }

        if (row === null) return;
        await nextFrame();

        const target = findSession();
        if (!(target instanceof HTMLElement)) return;
        target.scrollIntoView({ block: 'center', behavior: 'smooth' });
        if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
        target.classList.add('isl-located');
        window.setTimeout(() => target.classList.remove('isl-located'), 1400);
      } catch {
        /* The sidebar belongs to the host; a failed locate leaves it as it is. */
      } finally {
        locating = false;
      }
    }

    function PinGlyph() {
      return h('svg', { width: 14, height: 14, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M6 2v4L4 8v1.5h3.2V14l.8 1 .8-1V9.5H12V8l-2-2V2', stroke: 'currentColor', strokeWidth: 1.3, strokeLinejoin: 'round' }));
    }

    /** Hover label delay; moving between tiles swaps the label without it. */
    const RAIL_TIP_DELAY_MS = 340;

    /**
     * One hover label for the rail chain (panel tiles and the settings gear).
     * The rail clips horizontally, so the pill is portalled to <body> and
     * parked at fixed coordinates beside the tile that owns it: it must not be
     * a child of the focused button or a sibling inside the scrolling rail.
     */
    function useRailTip() {
      const [tip, setTip] = React.useState(null);
      const timerRef = React.useRef(0);
      const shownRef = React.useRef(false);
      shownRef.current = tip !== null;

      const hide = React.useCallback(() => {
        window.clearTimeout(timerRef.current);
        timerRef.current = 0;
        setTip(null);
      }, []);

      const anchorRef = React.useRef(null);

      // Re-measures the tile that owns the label. Identity is preserved when
      // nothing moved so a scroll elsewhere in the app costs no re-render.
      const place = React.useCallback((node, label) => {
        const rect = node.getBoundingClientRect();
        setTip((prev) => {
          const left = Math.round(rect.right) + 8;
          const top = Math.round(rect.top + rect.height / 2);
          if (prev !== null && prev.left === left && prev.top === top && prev.label === label) return prev;
          return { label, left, top };
        });
      }, []);

      const show = React.useCallback((node, label, immediate = false) => {
        if (!(node instanceof Element) || typeof label !== 'string' || label === '') return;
        window.clearTimeout(timerRef.current);
        anchorRef.current = { node, label };
        // A second tile while the label is already open swaps it in place;
        // only the first hover waits, so the rail never flickers on the way
        // down the column.
        if (immediate || shownRef.current) place(node, label);
        else timerRef.current = window.setTimeout(() => place(node, label), RAIL_TIP_DELAY_MS);
      }, [place]);

      React.useEffect(() => () => window.clearTimeout(timerRef.current), []);

      // Keep the parked label glued to its tile: the rail scrolls, the window
      // resizes, and the transcript streaming above must not evict it either —
      // only a tile that left the document takes the label with it.
      React.useEffect(() => {
        if (tip === null) return undefined;
        const sync = () => {
          const anchor = anchorRef.current;
          if (anchor === null || !anchor.node.isConnected) {
            hide();
            return;
          }
          place(anchor.node, anchor.label);
        };
        window.addEventListener('scroll', sync, true);
        window.addEventListener('resize', sync);
        return () => {
          window.removeEventListener('scroll', sync, true);
          window.removeEventListener('resize', sync);
        };
      }, [tip, hide, place]);

      const node = tip === null
        ? null
        : ReactDOM.createPortal(
            h(
              'div',
              {
                className: 'isl-railTip',
                'aria-hidden': true,
                style: { left: `${tip.left}px`, top: `${tip.top}px` },
              },
              tip.label,
            ),
            document.body,
          );
      return { show, hide, node };
    }

    /**
     * Left rail: the workspace home plus every panel launcher registered in
     * `sidebar.panellist`. Entries are shown directly, reordered by dragging,
     * and shown or hidden from the right-click management menu.
     */
    function IslandsRail({ usePanelInfo }) {
      const active = usePanelInfo((info) => info.activePanelId ?? null);
      const [config, setConfig] = React.useState(railSnapshot);
      const [menu, setMenu] = React.useState(null);
      const [dragId, setDragId] = React.useState(null);
      const [ripples, setRipples] = React.useState([]);
      const rippleSeq = React.useRef(0);
      const [, refreshEntries] = React.useState(0);
      const railRef = React.useRef(null);
      const menuRef = React.useRef(null);
      const itemRefs = React.useRef(new Map());
      const configRef = React.useRef(config);
      const dragRef = React.useRef(null);
      const suppressClickRef = React.useRef(false);
      const tip = useRailTip();
      const lang = useLocale() ?? 'en';
      const copy = String(lang).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
      configRef.current = config;

      // Another seat (the standalone lower icons) can rewrite the same config;
      // keep this menu's state in step with those writes.
      React.useEffect(() => {
        const sync = () => setConfig(railSnapshot());
        window.addEventListener(RAIL_CONFIG_EVENT, sync);
        window.addEventListener('storage', sync);
        return () => {
          window.removeEventListener(RAIL_CONFIG_EVENT, sync);
          window.removeEventListener('storage', sync);
        };
      }, []);

      const panelEntries = (() => {
        try {
          const seen = new Set();
          return (slotsService?.entriesOfSlot('sidebar.panellist') ?? []).flatMap((entry) => {
            const id = entry.options.id;
            if (typeof id !== 'string' || id === '' || seen.has(id)) return [];
            seen.add(id);
            return [{
              id,
              order: entry.options.order ?? 0,
              label: typeof entry.options.label === 'function' ? entry.options.label() : entry.options.label,
              registrant: entry.registrant,
              component: entry.component,
            }];
          });
        } catch {
          return [];
        }
      })();

      const allEntries = panelEntries;

      const byId = new Map(allEntries.map((entry) => [entry.id, entry]));
      const storedIndex = new Map(config.order.map((id, index) => [id, index]));
      // The two shipped panels lead on a fresh install; every other launcher
      // follows registration order until the user drags it somewhere else.
      const defaultIds = [
        ...['schedules', 'plugins'].filter((id) => byId.has(id)),
        ...allEntries.map((entry) => entry.id).filter((id) => id !== 'schedules' && id !== 'plugins'),
      ];
      const defaultIndex = new Map(defaultIds.map((id, index) => [id, index]));
      const orderedEntries = [...allEntries].sort((left, right) => {
        const leftIndex = storedIndex.get(left.id);
        const rightIndex = storedIndex.get(right.id);
        if (leftIndex !== undefined || rightIndex !== undefined) {
          if (leftIndex === undefined) return 1;
          if (rightIndex === undefined) return -1;
          if (leftIndex !== rightIndex) return leftIndex - rightIndex;
        }
        return (defaultIndex.get(left.id) ?? 0) - (defaultIndex.get(right.id) ?? 0);
      });
      const visible = orderedEntries.filter((entry) => !config.hidden.includes(entry.id));

      // A plugin can register a panel after the shell is already mounted.
      React.useEffect(() => {
        try {
          const unsubscribe = slotsService?.subscribe?.('sidebar.panellist', () => refreshEntries((value) => value + 1));
          return typeof unsubscribe === 'function' ? unsubscribe : undefined;
        } catch {
          return undefined;
        }
      }, []);

      React.useEffect(() => {
        if (menu === null) return;
        const onDown = (event) => {
          if (railRef.current?.contains(event.target) === true) return;
          if (menuRef.current?.contains(event.target) === true) return;
          setMenu(null);
        };
        const onKey = (event) => {
          if (event.key === 'Escape') setMenu(null);
        };
        document.addEventListener('mousedown', onDown, true);
        document.addEventListener('keydown', onKey, true);
        return () => {
          document.removeEventListener('mousedown', onDown, true);
          document.removeEventListener('keydown', onKey, true);
        };
      }, [menu]);

      React.useEffect(
        () => () => {
          dragRef.current?.detach?.();
          dragRef.current = null;
        },
        [],
      );

      const iconFor = (id, size) => {
        const entry = byId.get(id);
        if (entry?.component !== undefined) {
          // The registration contract hands a plugin's `inject` face to its
          // component; the shell renders it through the slot renderer, so this
          // rail resolves the same face itself. A factory that refuses the
          // owner props still renders without them, exactly as before.
          let injected;
          try {
            injected = typeof entry.options?.inject === 'function'
              ? entry.options.inject({ size, active: active === id })
              : undefined;
          } catch {
            injected = undefined;
          }
          try {
            return h(entry.component, { size, active: active === id, ...(injected ?? {}) });
          } catch {
            /* fall back to the generic glyph */
          }
        }
        if (id === 'schedules') return h(ClockGlyph);
        if (id === 'plugins') return h(PluginsGlyph);
        return h(PlugGlyph);
      };

      // A registration only knows the fiber that made it. The bundled client
      // registers under its internal name (`WC`, older bundles `wc`), and
      // third-party plugins that register from that same fiber land there too —
      // so the code identifies neither the owner nor "built in". Show an owner
      // only when the registration names a real plugin, and show nothing when
      // the owner cannot be confirmed (a built-in panel included).
      const ownerFor = (registrant) => {
        if (typeof registrant !== 'string') return undefined;
        const code = registrant.trim();
        if (code === '') return undefined;
        return code.toLowerCase() === 'wc' ? undefined : code;
      };

      const labelFor = (id) => {
        const entry = byId.get(id);
        const label = entry?.label ?? id;
        const owner = ownerFor(entry?.registrant);
        return owner === undefined ? label : `${label} · ${owner}`;
      };

      const openMenuAt = (x, y, contextId, zone = 'upper') => {
        tip.hide();
        const width = 248;
        const rows = zone === 'lower' ? 2 : orderedEntries.length;
        const height = Math.min(window.innerHeight - 16, 76 + rows * 36);
        const left = Math.max(8, Math.min(x, window.innerWidth - width - 8));
        const top = y + height + 8 <= window.innerHeight ? y : Math.max(8, y - height);
        setMenu({ left, top, contextId, zone });
      };

      const toggleHidden = (id) => {
        const current = readRailConfig();
        const hidden = current.hidden.includes(id)
          ? current.hidden.filter((value) => value !== id)
          : [...current.hidden, id];
        const next = { ...current, hidden };
        configRef.current = next;
        setConfig(next);
        writeRailConfig(next);
      };
      // The gear and glass buttons are separate shell.overlay seats, not nav
      // children, so their right-click never bubbles here. Publish the feature
      // menu opener for them to call directly, and clear it on unmount.
      React.useEffect(() => {
        islRailMenuOpener = openMenuAt;
        return () => {
          if (islRailMenuOpener === openMenuAt) islRailMenuOpener = null;
        };
      });

      const addRipple = (event) => {
        const button = event.currentTarget;
        if (button === null) return;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height) * 2.4;
        // Keyboard activation (Enter/Space) reports detail 0 and no pointer
        // position; centre the ripple on the tile instead.
        const centered = event.detail === 0 || (event.clientX === 0 && event.clientY === 0);
        const x = centered ? rect.width / 2 : event.clientX - rect.left;
        const y = centered ? rect.height / 2 : event.clientY - rect.top;
        const key = `ripple-${rippleSeq.current++}`;
        setRipples((values) => [...values, { key, x, y, size }]);
      };

      const removeRipple = (key) => {
        setRipples((values) => values.filter((value) => value.key !== key));
      };

      const select = (id) => {
        setMenu(null);
        // The home button is the workspace drawer's opener in the narrow
        // layout; on desktop it returns to the conversation as before.
        if (id === null) {
          const frame = document.querySelector(FRAME);
          if (frame !== null && frame.hasAttribute('data-sidebar-drawer')) {
            layoutService?.toggleSidebar();
            return;
          }
        }
        // The rail is the navigation while the workspace is hidden: selecting
        // a destination opens the workspace on it, matching the host's rail.
        if (document.body.hasAttribute(WORKSPACE_ATTR)) toggleWorkspace();
        layoutService?.selectPanel(id);
        // Panels that take over the center column without owning a `main` key
        // (task board, SSH, image studio …) cannot be closed by selecting the
        // conversation alone: they hear it through the activation event the
        // same surfaces already announce themselves with.
        if (id === null) {
          document.dispatchEvent(new CustomEvent('dsh-panel-activate', { detail: null }));
        }
      };

      const autoScroll = (clientY) => {
        const rail = railRef.current;
        if (rail === null) return;
        const rect = rail.getBoundingClientRect();
        if (clientY < rect.top + 32) rail.scrollTop -= 12;
        else if (clientY > rect.bottom - 32) rail.scrollTop += 12;
      };

      const beforeIdAt = (clientY, id) => {
        for (const entry of visible) {
          if (entry.id === id) continue;
          const node = itemRefs.current.get(entry.id);
          if (node === undefined) continue;
          const rect = node.getBoundingClientRect();
          if (clientY < rect.top + rect.height / 2) return entry.id;
        }
        return null;
      };

      const moveEntryBefore = (id, beforeId) => {
        const current = readRailConfig();
        const baseOrder = orderedEntries.map((entry) => entry.id);
        const currentOrder = uniqueRailIds([...current.order, ...baseOrder]);
        const without = currentOrder.filter((value) => value !== id);
        let index = beforeId === null ? without.length : without.indexOf(beforeId);
        if (index === -1) index = without.length;
        without.splice(index, 0, id);
        if (without.length === currentOrder.length && without.every((value, at) => value === currentOrder[at])) return;
        const next = { ...current, order: without };
        configRef.current = next;
        setConfig(next);
      };

      const beginDrag = (event, id) => {
        if (event.button !== 0 || dragRef.current !== null) return;
        tip.hide();
        const pointerId = event.pointerId;
        const startX = event.clientX;
        const startY = event.clientY;
        const source = event.currentTarget;
        const origin = source.getBoundingClientRect();
        const state = {
          id,
          active: false,
          detach: null,
          ghost: null,
          offsetX: startX - origin.left,
          offsetY: startY - origin.top,
        };
        const positionGhost = (x, y) => {
          if (state.ghost === null) return;
          state.ghost.style.transform = `translate3d(${x - state.offsetX}px, ${y - state.offsetY}px, 0)`;
        };
        const detach = () => {
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp, true);
          window.removeEventListener('pointercancel', onUp, true);
          if (state.ghost !== null) {
            state.ghost.remove();
            state.ghost = null;
          }
        };
        const onMove = (moveEvent) => {
          if (moveEvent.pointerId !== pointerId) return;
          if (!state.active) {
            if (Math.hypot(moveEvent.clientX - startX, moveEvent.clientY - startY) < 4) return;
            state.active = true;
            suppressClickRef.current = true;
            setDragId(id);
            setMenu(null);
            // Clone the rendered icon so the ghost keeps the exact glyph and
            // size of the row, then park it under the pointer at the grab
            // offset. It must never intercept pointer events.
            const ghost = source.cloneNode(true);
            ghost.className = 'isl-railGhost';
            ghost.removeAttribute('data-rail-id');
            ghost.removeAttribute('data-draggable');
            ghost.removeAttribute('title');
            ghost.removeAttribute('aria-label');
            ghost.removeAttribute('aria-pressed');
            ghost.setAttribute('aria-hidden', 'true');
            ghost.tabIndex = -1;
            state.ghost = ghost;
            positionGhost(moveEvent.clientX, moveEvent.clientY);
            document.body.appendChild(ghost);
          }
          moveEvent.preventDefault();
          positionGhost(moveEvent.clientX, moveEvent.clientY);
          autoScroll(moveEvent.clientY);
          moveEntryBefore(id, beforeIdAt(moveEvent.clientY, id));
        };
        const onUp = (upEvent) => {
          if (upEvent.pointerId !== pointerId) return;
          detach();
          dragRef.current = null;
          if (!state.active) return;
          upEvent.preventDefault();
          setDragId(null);
          writeRailConfig(configRef.current);
          // The click that follows a drag must not select the icon; clear the
          // guard after the browser has dispatched it.
          window.setTimeout(() => {
            suppressClickRef.current = false;
          }, 0);
        };
        state.detach = detach;
        dragRef.current = state;
        window.addEventListener('pointermove', onMove, { passive: false });
        window.addEventListener('pointerup', onUp, true);
        window.addEventListener('pointercancel', onUp, true);
      };

      const button = (id, label, glyph, extraClass, draggable = false) => {
        // The house is a navigation trigger (conversation / workspace drawer),
        // not a destination in the panel model. It therefore never carries the
        // persistent selected fill; hover and focus still show that it is live.
        const selected = id !== null && active === id;
        // `dragId` is null while idle, so the house (id null) must not match it.
        const dragging = id !== null && dragId === id;
        // The pill names the destination only; the owner suffix stays in the
        // aria-label and the right-click menu.
        const tipLabel = id === null ? copy.workspace : byId.get(id)?.label ?? id;
        return h(
          'button',
          {
            type: 'button',
            key: id ?? 'workspace',
            ref: draggable
              ? (node) => {
                  if (node === null) itemRefs.current.delete(id);
                  else itemRefs.current.set(id, node);
                }
              : undefined,
            className:
              'isl-railBtn' +
              (selected ? ' is-active' : '') +
              (dragging ? ' is-dragging' : '') +
              (extraClass ? ` ${extraClass}` : ''),
            'aria-label': label,
            'aria-pressed': id === null ? undefined : selected,
            'data-rail-id': id ?? 'workspace',
            'data-draggable': draggable ? '' : undefined,
            onClick: (event) => {
              if (suppressClickRef.current) {
                suppressClickRef.current = false;
                return;
              }
              if (id === null) addRipple(event);
              tip.hide();
              select(id);
            },
            onPointerEnter: (event) => {
              if (event.pointerType === 'touch' || dragRef.current !== null) return;
              tip.show(event.currentTarget, tipLabel);
            },
            onPointerLeave: tip.hide,
            onPointerCancel: tip.hide,
            // Keyboard focus gets the label at once; a mouse click focuses the
            // tile without `:focus-visible`, so it does not pop the pill back.
            onFocus: (event) => {
              if (event.currentTarget.matches(':focus-visible')) {
                tip.show(event.currentTarget, tipLabel, true);
              }
            },
            onBlur: tip.hide,
            onPointerDown: draggable ? (event) => beginDrag(event, id) : undefined,
          },
          glyph,
          id === null
            ? ripples.map((ripple) =>
                h('span', {
                  key: ripple.key,
                  className: 'isl-railRipple',
                  'aria-hidden': true,
                  style: {
                    left: `${ripple.x}px`,
                    top: `${ripple.y}px`,
                    width: `${ripple.size}px`,
                    height: `${ripple.size}px`,
                  },
                  onAnimationEnd: () => removeRipple(ripple.key),
                }),
              )
            : null,
        );
      };

      const lowerRowFor = (id) => ({
        glasscard: { id: 'glasscard', label: copy.title, glyph: h(IslandsSectionIcon, { size: 16 }) },
        settings: { id: 'settings', label: copy.settings, glyph: h(GearGlyph) },
      })[id];
      const orderedLowerRows = sanitizeLowerOrder(config.lowerOrder).map(lowerRowFor);

      const menuNode = menu !== null
        ? ReactDOM.createPortal(
            h(
              'div',
              {
                ref: menuRef,
                className: 'isl-railMenu',
                role: 'menu',
                style: { left: menu.left, top: menu.top },
                onContextMenu: (event) => event.preventDefault(),
              },
              h('div', { className: 'isl-railMenuTitle' },
                menu.zone === 'lower' ? copy.lowerRailTitle : copy.upperRailTitle),
              menu.zone === 'lower'
                ? orderedLowerRows.map((row) => {
                    const shown = !config.hidden.includes(row.id);
                    return h(
                      'button',
                      {
                        type: 'button',
                        key: row.id,
                        className: 'isl-railMenuRow' + (shown ? '' : ' is-hidden'),
                        role: 'menuitemcheckbox',
                        'aria-checked': shown,
                        title: shown ? copy.railHide : copy.railShow,
                        onClick: () => toggleHidden(row.id),
                      },
                      h('span', { className: 'isl-railMenuIcon' }, row.glyph),
                      h('span', { className: 'isl-railMenuText' },
                        h('span', { className: 'isl-railMenuLabel' }, row.label)),
                      h(
                        'span',
                        { className: 'isl-railMenuCheck' + (shown ? ' is-on' : ''), 'aria-hidden': true },
                        shown ? h(CheckGlyph) : null,
                      ),
                    );
                  })
                : orderedEntries.length === 0
                  ? h('div', { className: 'isl-railMenuEmpty' }, copy.noExtras)
                  : orderedEntries.map((entry) => {
                      const shown = !config.hidden.includes(entry.id);
                      const owner = ownerFor(entry.registrant);
                      return h(
                        'button',
                        {
                          type: 'button',
                          key: entry.id,
                          className:
                            'isl-railMenuRow' +
                            (menu.contextId === entry.id ? ' is-current' : '') +
                            (shown ? '' : ' is-hidden'),
                          role: 'menuitemcheckbox',
                          'aria-checked': shown,
                          title: shown ? copy.railHide : copy.railShow,
                          onClick: () => toggleHidden(entry.id),
                        },
                        h('span', { className: 'isl-railMenuIcon' }, iconFor(entry.id, 16)),
                        h(
                          'span',
                          { className: 'isl-railMenuText' },
                          h('span', { className: 'isl-railMenuLabel' }, entry.label ?? entry.id),
                          owner === undefined
                            ? null
                            : h('span', { className: 'isl-railMenuSub' }, owner),
                        ),
                        h(
                          'span',
                          { className: 'isl-railMenuCheck' + (shown ? ' is-on' : ''), 'aria-hidden': true },
                          shown ? h(CheckGlyph) : null,
                        ),
                      );
                    }),
              h(
                'div',
                { className: 'isl-railMenuHint' },
                h('span', null, menu.zone === 'lower' ? copy.lowerRailHint : copy.railHint),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'isl-railMenuSwitch',
                    onClick: () => openMenuAt(menu.left, menu.top, null, menu.zone === 'lower' ? 'upper' : 'lower'),
                  },
                  menu.zone === 'lower' ? copy.switchToUpper : copy.switchToLower,
                ),
              ),
            ),
            document.body,
          )
        : null;

      return h(
        'nav',
        {
          ref: railRef,
          className: 'isl-rail' + (dragId === null ? '' : ' is-dragging'),
          'data-islands-rail': '',
          'aria-label': copy.workspace,
          // Safety net: a tile removed mid-hover never fires `pointerleave`.
          onPointerLeave: tip.hide,
          onContextMenu: (event) => {
            event.preventDefault();
            const target = event.target instanceof Element ? event.target.closest('[data-rail-id]') : null;
            const anchor = target?.getBoundingClientRect() ?? railRef.current?.getBoundingClientRect();
            // Shift+F10 and the context-menu key dispatch a contextmenu event
            // without a pointer position; anchor that menu on the focused row.
            const point = event.clientX === 0 && event.clientY === 0
              ? { x: (anchor?.right ?? 48) + 8, y: anchor?.top ?? 8 }
              : { x: event.clientX, y: event.clientY };
            // The upper rail (empty space or an icon) opens the "上侧栏图标"
            // menu to toggle panel visibility.
            if (target === null) {
              openMenuAt(point.x, point.y, null, 'upper');
              return;
            }
            const id = target.getAttribute('data-rail-id') === 'workspace' ? null : target.getAttribute('data-rail-id');
            openMenuAt(point.x, point.y, id, 'upper');
          },
        },
        button(null, copy.workspace, h(HouseGlyph)),
        h('div', { className: 'isl-railDivider', 'aria-hidden': true }),
        visible.map((entry) => button(entry.id, labelFor(entry.id), iconFor(entry.id, 18), null, true)),
        visible.length === 0
          ? h(
              'button',
              {
                type: 'button',
                className: 'isl-railBtn isl-railAdd',
                'aria-label': copy.upperRailTitle,
                'aria-haspopup': 'menu',
                'aria-expanded': menu !== null,
                onClick: (event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  openMenuAt(rect.right + 8, rect.top, null, 'upper');
                },
                onPointerEnter: (event) => {
                  if (event.pointerType === 'touch') return;
                  tip.show(event.currentTarget, copy.upperRailTitle);
                },
                onPointerLeave: tip.hide,
                onPointerCancel: tip.hide,
                onFocus: (event) => {
                  if (event.currentTarget.matches(':focus-visible')) {
                    tip.show(event.currentTarget, copy.upperRailTitle, true);
                  }
                },
                onBlur: tip.hide,
              },
              h(RailMenuGlyph),
            )
          : null,
        menuNode,
        tip.node,
      );
    }

    function IslandsRailSettings() {
      const lang = useLocale() ?? 'en';
      const copy = String(lang).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
      const tip = useRailTip();
      const label = withShortcut(copy.settings, 'settings.open');
      const rail = useRailData();
      const slot = visibleLowerIds(rail).indexOf('settings');
      if (slot < 0) return null;
      // The host's modal restores focus to its own account trigger, not to the
      // rail gear that opened it. Hand focus back to the gear once the dialog
      // is gone; if the dialog never appears, do nothing.
      const openFromGear = (event) => {
        const gear = event.currentTarget;
        openSettings?.();
        let seen = false;
        let tries = 0;
        const tick = () => {
          if (!(gear instanceof HTMLElement) || !gear.isConnected) return;
          if (document.querySelector(HOST.SETTINGS_OVERLAY) !== null) {
            seen = true;
          } else if (seen) {
            gear.focus({ preventScroll: true });
            return;
          }
          if (tries++ >= 300) return;
          window.setTimeout(tick, 100);
        };
        window.setTimeout(tick, 100);
      };
      return h(
        'button',
        {
          type: 'button',
          className: 'isl-railBtn isl-railSettings',
          style: { '--isl-lower-offset': `${slot * 42}px` },
          'data-lower-id': 'settings',
          'data-draggable': '',
          'aria-label': label,
          onClick: (event) => {
            if (islLowerSuppressClick) {
              islLowerSuppressClick = false;
              return;
            }
            openFromGear(event);
          },
          onPointerDown: (event) => beginLowerDrag(event, 'settings', tip),
          onContextMenu: (event) => {
            event.preventDefault();
            const keyboard = event.clientX === 0 && event.clientY === 0;
            const x = keyboard ? window.innerWidth - 60 : event.clientX;
            const y = keyboard ? window.innerHeight - 120 : event.clientY;
            if (islRailMenuOpener) islRailMenuOpener(x, y, null, 'lower');
          },
          onPointerEnter: (event) => {
            if (event.pointerType === 'touch') return;
            tip.show(event.currentTarget, label);
          },
          onPointerLeave: tip.hide,
          onPointerCancel: tip.hide,
          onFocus: (event) => {
            if (event.currentTarget.matches(':focus-visible')) {
              tip.show(event.currentTarget, label, true);
            }
          },
          onBlur: tip.hide,
        },
        h(GearGlyph),
        tip.node,
      );
    }

    /**
     * A compact Glass Cards UI launcher parked above the gear. One click pops a
     * small floating panel with just the theme switch and the palette chips —
     * no trip through the full Settings dialog.
     */
    function IslandsGlassCardButton() {
      const lang = useLocale() ?? 'en';
      const copy = String(lang).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
      const tip = useRailTip();
      const label = copy.title;
      const [open, setOpen] = React.useState(false);
      const { theme, palette, material, accent } = usePrefs();
      const typography = useTypography();
      const typoCopy = String(lang).toLowerCase().startsWith('zh') ? ISL_TYPO_TEXT.zh : ISL_TYPO_TEXT.en;
      const typoNative = islTypoNative(islTypoApi());
      const typoActive = islTypoResolved(typography, typoNative, islTypoApi() !== null);
      const typoSummary = typoCopy.presetNames[typoActive].name + ' · ' + typoNative.sizes.text + typoCopy.sizeUnit;
      const rail = useRailData();
      const slot = visibleLowerIds(rail).indexOf('glasscard');
      const btnRef = React.useRef(null);
      const popRef = React.useRef(null);
      const [, reflow] = React.useState(0);

      const chooseTheme = (mode) => {
        applyTheme(mode);
        storeTheme(mode);
        publishPrefs();
      };
      const choosePalette = (id) => {
        applyPalette(id);
        storePalette(id);
        const nextAccent = paletteById(id).accent;
        applyAccent(nextAccent);
        storeAccent(nextAccent);
        publishPrefs();
      };
      const chooseAccent = (color) => {
        applyAccent(color);
        storeAccent(color);
        publishPrefs();
      };
      const chooseMaterial = (mode) => {
        applyMaterial(mode);
        storeMaterial(mode);
        publishPrefs();
      };

      React.useEffect(() => {
        if (!open) return undefined;
        const onPointerDown = (event) => {
          const target = event.target;
          if (popRef.current?.contains(target) || btnRef.current?.contains(target)) return;
          setOpen(false);
        };
        const onKeyDown = (event) => {
          if (event.key === 'Escape') setOpen(false);
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown);
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('keydown', onKeyDown);
        };
      }, [open]);

      // Hiding the launcher from the rail menu unmounts the button; drop the
      // popup state as well so it does not spring back open the next time the
      // icon is shown. While open, keep the popup's anchor current on resize.
      React.useEffect(() => {
        if (slot < 0) {
          setOpen(false);
          return undefined;
        }
        if (!open) return undefined;
        const onResize = () => reflow((value) => value + 1);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
      }, [slot, open]);

      if (slot < 0) return null;

      const anchor = btnRef.current?.getBoundingClientRect();
      // Open beside the launcher, centred on the icon's vertical midpoint.
      // Keep the card outside the rail so it never covers the launcher or
      // climbs into the title bar when the window is short.
      const popStyle = anchor
        ? {
            left: anchor.right + 12,
            top: anchor.top + anchor.height / 2,
            transform: 'translateY(-50%)',
          }
        : { left: 60, top: '50%', transform: 'translateY(-50%)' };

      const popNode = open
        ? ReactDOM.createPortal(
            h(
              'div',
              {
                ref: popRef,
                className: 'isl-glassPop',
                role: 'dialog',
                'aria-label': label,
                style: popStyle,
                onContextMenu: (event) => event.preventDefault(),
              },
              h('div', { className: 'isl-glassPopTitle' }, label),
              h(
                'div',
                { className: 'isl-glassPopRow' },
                h('div', { className: 'isl-glassPopLabel' }, copy.theme),
                h(
                  'div',
                  { className: 'isl-themeSegment', role: 'group', 'aria-label': copy.theme },
                  THEME_MODES.map((mode) =>
                    h(
                      'button',
                      {
                        type: 'button',
                        key: mode,
                        className: 'isl-themeOption',
                        'aria-pressed': theme === mode,
                        onClick: () => chooseTheme(mode),
                      },
                      mode === 'light' ? copy.themeLight : mode === 'dark' ? copy.themeDark : copy.themeAuto,
                    ),
                  ),
                ),
              ),
              h(
                'div',
                { className: 'isl-glassPopRow' },
                h('div', { className: 'isl-glassPopLabel' }, copy.material),
                h(
                  'div',
                  { className: 'isl-themeSegment', role: 'group', 'aria-label': copy.material },
                  ['glass', 'classic'].map((mode) =>
                    h(
                      'button',
                      {
                        type: 'button',
                        key: mode,
                        className: 'isl-themeOption',
                        'aria-pressed': material === mode,
                        onClick: () => chooseMaterial(mode),
                      },
                      mode === 'glass' ? copy.materialGlass : copy.materialClassic,
                    ),
                  ),
                ),
              ),
              h(
                'div',
                { className: 'isl-glassPopRow' },
                h('div', { className: 'isl-glassPopLabel' }, copy.palette),
                h(
                  'div',
                  { className: 'isl-palettePicker', role: 'group', 'aria-label': copy.palette },
                  PALETTES.map((p) =>
                    h('button', {
                      type: 'button',
                      key: p.id,
                      className: 'isl-paletteChip',
                      title: lang && String(lang).toLowerCase().startsWith('zh') ? p.label : p.labelEn,
                      'aria-label': lang && String(lang).toLowerCase().startsWith('zh') ? p.label : p.labelEn,
                      'aria-pressed': palette === p.id,
                      style: { background: `linear-gradient(135deg, ${p.swatch}, ${p.accent})` },
                      onClick: () => choosePalette(p.id),
                    }),
                  ),
                ),
              ),
              h(
                'div',
                { className: 'isl-glassPopRow' },
                h('div', { className: 'isl-glassPopLabel' }, copy.accentCustom),
                h(
                  'label',
                  { className: 'isl-glassPopColor' },
                  h('span', {
                    className: 'isl-glassPopColorDot',
                    style: { background: accent ?? DEFAULT_ACCENT },
                  }),
                  h('span', { className: 'isl-glassPopColorValue' }, (accent ?? DEFAULT_ACCENT).toUpperCase()),
                  h('input', {
                    type: 'color',
                    value: accent ?? DEFAULT_ACCENT,
                    'aria-label': copy.accentCustom,
                    onChange: (event) => chooseAccent(event.target.value),
                  }),
                ),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'isl-typoShortcut',
                  title: typoCopy.shortcutTitle + ' — ' + typoSummary,
                  onClick: () => {
                    setOpen(false);
                    openSettings({ section: 'Glass Cards UI' });
                  },
                },
                h('span', { className: 'isl-typoShortcutGlyph', 'aria-hidden': true }, 'Aa'),
                h('span', { className: 'isl-typoShortcutText' },
                  h('span', { className: 'isl-typoShortcutTitle' }, typoCopy.shortcutTitle),
                  h('span', { className: 'isl-typoShortcutHint' }, typoSummary),
                ),
                h('span', { className: 'isl-typoShortcutChevron', 'aria-hidden': true }, typoCopy.shortcutChevron),
              ),
            ),
            document.body,
          )
        : null;

      return h(
        React.Fragment,
        null,
        h(
          'button',
          {
            ref: btnRef,
            type: 'button',
            className: 'isl-railBtn isl-glasscardBtn' + (open ? ' is-open' : ''),
            style: { '--isl-lower-offset': `${slot * 42}px` },
            'data-lower-id': 'glasscard',
            'data-draggable': '',
            'aria-label': label,
            'aria-expanded': open,
            onClick: () => {
              if (islLowerSuppressClick) {
                islLowerSuppressClick = false;
                return;
              }
              tip.hide();
              setOpen((value) => !value);
            },
            onPointerDown: (event) => beginLowerDrag(event, 'glasscard', tip),
            onContextMenu: (event) => {
              event.preventDefault();
              const keyboard = event.clientX === 0 && event.clientY === 0;
              const x = keyboard ? window.innerWidth - 60 : event.clientX;
              const y = keyboard ? window.innerHeight - 120 : event.clientY;
              if (islRailMenuOpener) islRailMenuOpener(x, y, null, 'lower');
            },
            onPointerEnter: (event) => {
              if (event.pointerType === 'touch') return;
              tip.show(event.currentTarget, label);
            },
            onPointerLeave: tip.hide,
            onPointerCancel: tip.hide,
            onFocus: (event) => {
              if (event.currentTarget.matches(':focus-visible')) {
                tip.show(event.currentTarget, label, true);
              }
            },
            onBlur: tip.hide,
          },
          h(IslandsSectionIcon, { size: 18 }),
          tip.node,
        ),
        popNode,
      );
    }

    /**
     * The desktop preload exposes update state only to the product page. Keep
     * the lookup optional so the same bundle stays inert in a plain browser.
     */
    function desktopUpdateBridge() {
      try {
        const bridge = globalThis.dshDesktop;
        return bridge?.protocolVersion === 1 ? bridge.updates : undefined;
      } catch {
        return undefined;
      }
    }

    function formatCopy(template, values) {
      return String(template).replace(/\{(\w+)\}/g, (match, key) =>
        values[key] === undefined ? match : String(values[key]),
      );
    }

    const UPDATE_FAILURE_KEYS = {
      check: 'updateFailedCheck',
      'check-network': 'updateFailedCheckNetwork',
      download: 'updateFailedDownload',
      'download-network': 'updateFailedDownloadNetwork',
      install: 'updateFailedInstall',
      'install-network': 'updateFailedInstallNetwork',
      'stop-failed': 'updateFailedStop',
      'tasks-changed': 'updateFailedTasksChanged',
      'tasks-unavailable': 'updateFailedTasksUnavailable',
      'fullscreen-timeout': 'updateFailedFullscreen',
    };

    function updateFailureCopy(state, copy) {
      const key = UPDATE_FAILURE_KEYS[state?.failure] ?? 'updateFailedGeneric';
      return copy[key] ?? copy.updateFailedGeneric;
    }

    const UPDATE_CONFIGURATION_KEYS = {
      read: 'updateConfigRead',
      format: 'updateConfigFormat',
      channel: 'updateConfigChannel',
      cleanup: 'updateConfigCleanup',
    };

    /** DSH 0.2.2-rc.2 added channel configuration failures to the presentation. */
    function updateConfigurationCopy(state, copy) {
      const key = UPDATE_CONFIGURATION_KEYS[state?.configurationError] ?? 'updateConfigGeneric';
      return {
        label: copy.updateConfigUnavailable,
        detail: copy[key] ?? copy.updateConfigGeneric,
      };
    }

    function updatePresentationCopy(state, failed, copy) {
      if (failed) return { label: copy.updateRetry, detail: copy.updateRetry };
      if (typeof state?.configurationError === 'string') return updateConfigurationCopy(state, copy);
      const version = typeof state?.version === 'string' ? state.version : undefined;
      switch (state?.phase) {
        case 'available': {
          const label = version === undefined
            ? copy.updateAvailablePlain
            : formatCopy(copy.updateAvailable, { version });
          return { label, detail: label };
        }
        case 'downloading': {
          const percent = updatePercent(state);
          const label = percent === null
            ? copy.updateDownloadingPlain
            : formatCopy(copy.updateDownloading, { percent });
          return {
            label,
            detail: percent === null || version === undefined
              ? label
              : formatCopy(copy.updateDownloadingDetail, { percent, version }),
          };
        }
        case 'verifying':
          return { label: copy.updateVerifying, detail: copy.updateVerifying };
        case 'installing':
          return { label: copy.updateInstalling, detail: copy.updateInstalling };
        case 'ready':
          return {
            label: copy.updateReady,
            detail: version === undefined
              ? copy.updateReady
              : formatCopy(copy.updateReadyDetail, { version }),
          };
        case 'error':
          return { label: copy.updateRetry, detail: updateFailureCopy(state, copy) };
        default:
          return { label: '', detail: '' };
      }
    }

    /** One subscription shared by the rail button; null until the bridge answers. */
    function useDesktopUpdate() {
      const updates = React.useMemo(() => desktopUpdateBridge(), []);
      const [view, setView] = React.useState({ state: undefined, failed: false });

      React.useEffect(() => {
        if (updates === undefined) return undefined;
        let live = true;
        let received = false;
        const apply = (state) => {
          if (!live) return;
          received = true;
          setView({ state, failed: false });
        };
        let unsubscribe;
        try {
          unsubscribe = updates.subscribe?.(apply);
        } catch {
          /* a bridge without a subscriber still gets the status probe */
        }
        Promise.resolve()
          .then(() => updates.status())
          .then(
            (state) => {
              if (live && !received) apply(state);
            },
            () => {
              if (live && !received) setView({ state: undefined, failed: true });
            },
          );
        return () => {
          live = false;
          try {
            unsubscribe?.();
          } catch {
            /* already detached by the shell */
          }
        };
      }, [updates]);

      return { updates, ...view };
    }

    /**
     * Desktop update entry above the settings gear. Available and ready are
     * actionable; busy phases are a 3x3 dot-matrix animation; failures keep
     * the same footprint with a danger tint and a retry glyph.
     */
    function IslandsUpdateButton() {
      const { updates, state, failed } = useDesktopUpdate();
      const [pending, setPending] = React.useState(false);
      const enabled = useEnabled();
      const lang = useLocale() ?? 'en';
      const copy = String(lang).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
      const configurationError = typeof state?.configurationError === 'string';
      const phase = failed || configurationError ? 'error' : state?.phase;
      if (!enabled || updates === undefined || phase === undefined || phase === 'idle') return null;
      if (!['available', 'downloading', 'verifying', 'installing', 'ready', 'error'].includes(phase)) return null;

      const clickable = phase === 'available' || phase === 'ready' || phase === 'error';
      const ringed = phase === 'downloading' || phase === 'verifying' || phase === 'installing';
      const busy = pending || ringed;
      const percent = updatePercent(state);
      const { label, detail } = updatePresentationCopy(state, failed, copy);
      const open = () => {
        if (!clickable || pending) return;
        setPending(true);
        Promise.resolve()
          .then(() => updates.open())
          .catch(() => {})
          .finally(() => setPending(false));
      };

      return h(
        'button',
        {
          type: 'button',
          className: `isl-updateButton is-${phase}${clickable ? ' is-clickable' : ''}${pending ? ' is-pending' : ''}`,
          // Not `data-phase`: that is a host contract, and the conversation
          // sheet's `[data-phase] { background: transparent }` rule has the same
          // specificity as this button's own surface — it landed later in the
          // sheet and erased the entry's fill.
          'data-update-phase': phase,
          'data-clickable': clickable ? 'true' : 'false',
          title: detail,
          'aria-label': label,
          'aria-disabled': clickable ? undefined : 'true',
          'aria-busy': busy ? 'true' : undefined,
          onClick: open,
        },
        ringed ? h(UpdateRing, { phase, percent }) : null,
        h(UpdateGlyph, { phase, size: ringed ? 14 : 16 }),
        phase === 'error' ? h('span', { className: 'isl-updateErrorDot', 'aria-hidden': true }) : null,
      );
    }

const ISL_MODEL_CAROUSEL_CSS = `/* ───────────────────────────────────────────────────────────────────────────
   Model wheel · a cover-flow selector for the composer's model seat
   The trigger stays in the composer's quiet pill rhythm. The open panel is a
   small warm vitrine: one crisp card faces the reader, the rest of the deck
   recedes on a 3D arc. No new colors replace the palette; the amber accent is
   the skin's existing peach/coral family.
   ─────────────────────────────────────────────────────────────────────────── */

body[data-islands-ui] .isl-mcTriggerWrap {
  display: inline-flex;
  align-items: center;
  min-width: 0;
}

body[data-islands-ui] .isl-mcTrigger {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  max-width: 188px;
  padding: 0 7px 0 7px;
  border: 0;
  border-radius: 999px;
  background: var(--isl-surface-muted, rgba(127, 127, 127, 0.09));
  color: color-mix(in srgb, var(--dsw-alias-label-secondary, #655958) 62%, var(--dsw-alias-label-caption, #998a8c));
  font: inherit;
  font-size: 13px;
  font-weight: 400;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  appearance: none;
  transition: background-color 0.16s ease, box-shadow 0.16s ease, color 0.16s ease;
}

body[data-islands-ui] .isl-mcTrigger:hover {
  background: color-mix(in srgb, var(--isl-surface-muted, #f0ecec) 88%, var(--isl-accent, #4176e6));
  color: var(--dsw-alias-label-primary, #33282a);
}

body[data-islands-ui] .isl-mcTrigger[aria-expanded='true'] {
  background: color-mix(in srgb, var(--isl-surface-muted, #f0ecec) 78%, #ee9a7d);
  color: var(--dsw-alias-label-primary, #33282a);
  box-shadow: inset 0 0 0 1px rgba(220, 126, 97, 0.18);
}

body[data-islands-ui] .isl-mcTrigger:disabled {
  opacity: 0.62;
  cursor: default;
}

body[data-islands-ui] .isl-mcTrigger:focus-visible,
body[data-islands-ui] .isl-mcArrow:focus-visible,
body[data-islands-ui] .isl-mcClose:focus-visible,
body[data-islands-ui] .isl-mcApply:focus-visible,
body[data-islands-ui] .isl-mcCard:focus-visible {
  outline: 2px solid var(--mc-accent, #df8367);
  outline-offset: 2px;
}

body[data-islands-ui] .isl-mcTriggerGlyph {
  flex: none;
  display: grid;
  place-items: center;
  width: 18px;
  height: 18px;
  border-radius: 6px;
  color: #fff;
  background: linear-gradient(135deg, var(--mc-accent, #e38062), color-mix(in srgb, var(--mc-accent, #e38062) 62%, #ffc19b));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.28), 0 3px 6px -3px var(--mc-glow, rgba(227, 128, 98, 0.5));
}

body[data-islands-ui] .isl-mcTriggerLabel {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

body[data-islands-ui] .isl-mcTriggerChevron {
  flex: none;
  display: inline-flex;
  opacity: 0.5;
  transition: transform 0.16s ease;
}

body[data-islands-ui] .isl-mcTriggerChevron.is-open {
  opacity: 0.78;
  transform: rotate(180deg);
}

/* ---- The vitrine ------------------------------------------------------- */

body[data-islands-ui] .isl-mcPanel {
  position: fixed;
  z-index: 1200;
  isolation: isolate;
  box-sizing: border-box;
  padding: 16px 16px 14px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.88);
  border-radius: 26px;
  color: #31232a;
  background:
    radial-gradient(85% 78% at 100% 0%, rgba(255, 198, 172, 0.58), transparent 62%),
    radial-gradient(62% 60% at 0% 100%, rgba(255, 224, 208, 0.68), transparent 72%),
    linear-gradient(150deg, rgba(255, 252, 249, 0.978), rgba(255, 244, 237, 0.958));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.94),
    0 0 0 1px rgba(148, 86, 70, 0.095),
    0 34px 72px -30px rgba(94, 44, 40, 0.46),
    0 16px 38px -19px rgba(94, 44, 40, 0.24);
  -webkit-backdrop-filter: blur(26px) saturate(146%);
  backdrop-filter: blur(26px) saturate(146%);
  font-family: inherit;
  text-align: left;
  outline: none;
  animation: isl-mc-arrive 0.2s cubic-bezier(0.2, 0.8, 0.2, 1) both;
}

@keyframes isl-mc-arrive {
  from { opacity: 0; transform: translateY(9px) scale(0.972); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes isl-mc-spin {
  to { transform: rotate(360deg); }
}

@keyframes isl-mc-breathe {
  0%, 100% { box-shadow: 0 0 0 0 rgba(225, 131, 103, 0.32); }
  50% { box-shadow: 0 0 0 4px rgba(225, 131, 103, 0); }
}

body[data-islands-ui] .isl-mcHead {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  min-height: 38px;
}

body[data-islands-ui] .isl-mcHeading {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

body[data-islands-ui] .isl-mcEyebrow {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #a2695e;
  font-size: 9px;
  font-weight: 700;
  line-height: 14px;
  letter-spacing: 0.155em;
  text-transform: uppercase;
}

body[data-islands-ui] .isl-mcPulse {
  display: inline-block;
  width: 5px;
  height: 5px;
  margin: 0 1px;
  border-radius: 50%;
  background: #e1886d;
  animation: isl-mc-breathe 2.2s ease-in-out infinite;
}

body[data-islands-ui] .isl-mcTitleRow {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

body[data-islands-ui] .isl-mcTitle {
  margin: 0;
  padding: 0;
  border: 0;
  color: #2e2027;
  background: none;
  font: inherit;
  font-size: 19px;
  font-weight: 650;
  line-height: 25px;
  letter-spacing: -0.025em;
}

body[data-islands-ui] .isl-mcCount {
  display: inline-flex;
  align-items: baseline;
  padding: 1px 7px;
  border: 1px solid rgba(160, 105, 88, 0.14);
  border-radius: 7px;
  color: #9d6a5d;
  background: rgba(255, 252, 250, 0.58);
  font-family: var(--dsh-font-family-code, "Cascadia Code", Consolas, monospace);
  font-size: 9.5px;
  font-weight: 600;
  line-height: 15px;
  letter-spacing: 0.02em;
}

body[data-islands-ui] .isl-mcCountSlash {
  color: #b7958b;
  font-weight: 400;
}

body[data-islands-ui] .isl-mcHeadRight {
  display: flex;
  align-items: center;
  gap: 9px;
  flex: none;
}

body[data-islands-ui] .isl-mcHint {
  color: #a88c86;
  font-size: 10px;
  font-weight: 450;
  line-height: 16px;
  letter-spacing: 0.035em;
  white-space: nowrap;
}

body[data-islands-ui] .isl-mcClose {
  box-sizing: border-box;
  display: grid;
  place-items: center;
  width: 27px;
  height: 27px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.78);
  border-radius: 50%;
  color: #896960;
  background: rgba(255, 250, 247, 0.55);
  box-shadow: 0 3px 8px -5px rgba(87, 49, 42, 0.28);
  font: inherit;
  cursor: pointer;
  appearance: none;
  transition: background-color 0.15s ease, color 0.15s ease, transform 0.15s ease;
}

body[data-islands-ui] .isl-mcClose:hover {
  color: #4d2f2b;
  background: rgba(255, 255, 255, 0.9);
  transform: rotate(5deg);
}

/* ---- The deck --------------------------------------------------------- */

body[data-islands-ui] .isl-mcCarousel {
  position: relative;
  height: 178px;
  margin: 5px -2px 0;
}

body[data-islands-ui] .isl-mcViewport {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  perspective: 1100px;
  perspective-origin: 50% 43%;
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}

body[data-islands-ui] .isl-mcViewport.is-dragging {
  cursor: grabbing;
}

body[data-islands-ui] .isl-mcViewport.is-busy {
  cursor: progress;
}

body[data-islands-ui] .isl-mcStage {
  position: absolute;
  inset: 0;
  transform-style: preserve-3d;
}

body[data-islands-ui] .isl-mcCard {
  position: absolute;
  left: 50%;
  top: 50%;
  box-sizing: border-box;
  width: 248px;
  height: 156px;
  margin: 0;
  padding: 15px 17px 14px;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid color-mix(in srgb, var(--mc-accent, #e38062) 23%, #ffffff);
  border-radius: 21px;
  color: #32222a;
  background: linear-gradient(148deg, #ffffff 0%, var(--mc-tint, #fff4ed) 100%);
  box-shadow:
    0 24px 38px -22px var(--mc-glow, rgba(227, 128, 98, 0.3)),
    0 11px 19px -14px rgba(55, 31, 35, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.96);
  font: inherit;
  text-align: left;
  cursor: pointer;
  appearance: none;
  user-select: none;
  -webkit-user-select: none;
  transform-origin: 50% 50%;
  backface-visibility: hidden;
  will-change: transform, opacity;
  transition:
    transform 0.46s cubic-bezier(0.22, 0.78, 0.23, 1),
    opacity 0.36s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

body[data-islands-ui] .isl-mcViewport.is-dragging .isl-mcCard {
  transition: none;
  cursor: grabbing;
}

body[data-islands-ui] .isl-mcCard::before {
  content: "";
  position: absolute;
  right: -34px;
  bottom: -42px;
  width: 138px;
  height: 138px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, color-mix(in srgb, var(--mc-accent, #e38062) 24%, transparent), transparent 68%);
  opacity: 0.76;
  pointer-events: none;
}

body[data-islands-ui] .isl-mcCard::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(115deg, rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0) 38%);
  opacity: 0.56;
  pointer-events: none;
}

body[data-islands-ui] .isl-mcCard.is-focus {
  border-color: color-mix(in srgb, var(--mc-accent, #e38062) 35%, #ffffff);
  box-shadow:
    0 29px 44px -21px var(--mc-glow, rgba(227, 128, 98, 0.34)),
    0 13px 23px -15px rgba(55, 31, 35, 0.18),
    inset 0 1px 0 #ffffff;
}

body[data-islands-ui] .isl-mcCard > span {
  position: relative;
  z-index: 1;
}

body[data-islands-ui] .isl-mcCardTop {
  display: flex;
  align-items: center;
  gap: 6px;
  min-height: 22px;
  flex: none;
}

body[data-islands-ui] .isl-mcCardMark {
  display: grid;
  place-items: center;
  flex: none;
  width: 22px;
  height: 22px;
  border-radius: 7px;
  color: #fff;
  background: linear-gradient(135deg, var(--mc-accent, #e38062), color-mix(in srgb, var(--mc-accent, #e38062) 64%, #ffd0ad));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.25), 0 4px 8px -4px var(--mc-glow, rgba(227, 128, 98, 0.4));
}

body[data-islands-ui] .isl-mcCardProvider {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: color-mix(in srgb, var(--mc-accent, #e38062) 56%, #4f3a3e);
  font-size: 8.5px;
  font-weight: 700;
  line-height: 16px;
  letter-spacing: 0.105em;
  white-space: nowrap;
  text-overflow: ellipsis;
  text-transform: uppercase;
}

body[data-islands-ui] .isl-mcBadge,
body[data-islands-ui] .isl-mcPrice {
  flex: none;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  height: 17px;
  padding: 0 6px;
  border-radius: 6px;
  font-size: 9px;
  font-weight: 650;
  line-height: 17px;
  letter-spacing: 0.015em;
  white-space: nowrap;
}

body[data-islands-ui] .isl-mcBadge {
  color: #4c659b;
  background: rgba(226, 237, 255, 0.86);
}

body[data-islands-ui] .isl-mcBadge[data-tone='warning'] {
  color: #955815;
  background: rgba(255, 235, 201, 0.88);
}

body[data-islands-ui] .isl-mcBadge[data-tone='success'] {
  color: #197458;
  background: rgba(214, 245, 233, 0.9);
}

body[data-islands-ui] .isl-mcBadge[data-tone='danger'] {
  color: #a13c4c;
  background: rgba(255, 227, 232, 0.9);
}

body[data-islands-ui] .isl-mcPrice {
  color: color-mix(in srgb, var(--mc-accent, #e38062) 75%, #5c3842);
  background: color-mix(in srgb, var(--mc-accent, #e38062) 10%, rgba(255, 255, 255, 0.82));
  font-family: var(--dsh-font-family-code, "Cascadia Code", Consolas, monospace);
  font-size: 9px;
  letter-spacing: -0.02em;
}

body[data-islands-ui] .isl-mcPrice.is-free {
  color: #15765a;
  background: rgba(209, 244, 230, 0.86);
}

body[data-islands-ui] .isl-mcCardBody {
  display: flex;
  align-items: center;
  flex: 1 1 auto;
  min-height: 0;
  padding: 3px 0 2px;
}

body[data-islands-ui] .isl-mcCardName {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  color: #2d2027;
  font-weight: 650;
  letter-spacing: -0.034em;
  overflow-wrap: anywhere;
  text-wrap: balance;
}

body[data-islands-ui] .isl-mcCardBottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-height: 17px;
  flex: none;
}

body[data-islands-ui] .isl-mcCardId {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  color: color-mix(in srgb, var(--mc-accent, #e38062) 42%, #806c6e);
  font-family: var(--dsh-font-family-code, "Cascadia Code", Consolas, monospace);
  font-size: 9.5px;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0.005em;
  white-space: nowrap;
  text-overflow: ellipsis;
}

body[data-islands-ui] .isl-mcArrow {
  position: absolute;
  top: 50%;
  z-index: 320;
  box-sizing: border-box;
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  margin-top: -15px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  color: #85635d;
  background: rgba(255, 251, 248, 0.78);
  box-shadow: 0 7px 16px -9px rgba(80, 46, 42, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.9);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  font: inherit;
  cursor: pointer;
  appearance: none;
  transition: background-color 0.16s ease, color 0.16s ease, transform 0.16s ease, opacity 0.16s ease;
}

body[data-islands-ui] .isl-mcArrow.is-left { left: 3px; }
body[data-islands-ui] .isl-mcArrow.is-right { right: 3px; }

body[data-islands-ui] .isl-mcArrow:hover:not(:disabled) {
  color: #c26750;
  background: rgba(255, 255, 255, 0.97);
  transform: scale(1.08);
}

body[data-islands-ui] .isl-mcArrow:active:not(:disabled) {
  transform: scale(0.95);
}

body[data-islands-ui] .isl-mcArrow:disabled {
  opacity: 0.27;
  cursor: default;
  box-shadow: none;
}

/* ---- The ruler under the deck ---------------------------------------- */

body[data-islands-ui] .isl-mcDial {
  position: relative;
  height: 33px;
  margin: -4px 27px 0;
  color: #b2887d;
}

body[data-islands-ui] .isl-mcDialTicks,
body[data-islands-ui] .isl-mcDialMajor {
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 17%, #000 83%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 17%, #000 83%, transparent 100%);
}

body[data-islands-ui] .isl-mcDialTicks {
  height: 13px;
  opacity: 0.42;
  background-image: repeating-linear-gradient(90deg, currentColor 0, currentColor 1px, transparent 1px, transparent 9px);
  background-repeat: repeat-x;
  -webkit-mask-position: 0 center;
  mask-position: 0 center;
}

body[data-islands-ui] .isl-mcDialMajor {
  height: 19px;
  opacity: 0.55;
  background-image: repeating-linear-gradient(90deg, currentColor 0, currentColor 1px, transparent 1px, transparent 45px);
  background-repeat: repeat-x;
}

body[data-islands-ui] .isl-mcDialNeedle {
  position: absolute;
  left: 50%;
  top: -2px;
  width: 2px;
  height: 21px;
  margin-left: -1px;
  border-radius: 2px;
  background: linear-gradient(180deg, #f09a7e, #d86a54);
  box-shadow: 0 0 9px rgba(226, 117, 90, 0.53);
  pointer-events: none;
}

body[data-islands-ui] .isl-mcDialNeedle::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -3px;
  width: 5px;
  height: 5px;
  margin-left: -2.5px;
  border-radius: 50%;
  background: #e68468;
  box-shadow: 0 0 0 2px rgba(255, 246, 240, 0.9);
}

body[data-islands-ui] .isl-mcDialIndex {
  position: absolute;
  left: 50%;
  top: 19px;
  transform: translateX(-50%);
  padding: 0 5px;
  border-radius: 5px;
  color: #956c61;
  background: rgba(255, 249, 245, 0.62);
  font-family: var(--dsh-font-family-code, "Cascadia Code", Consolas, monospace);
  font-size: 9.5px;
  font-weight: 600;
  line-height: 13px;
  letter-spacing: 0.08em;
  pointer-events: none;
}

/* ---- Current → chosen ------------------------------------------------- */

body[data-islands-ui] .isl-mcFoot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 4px;
}

body[data-islands-ui] .isl-mcNow {
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 1 1 auto;
  min-width: 0;
}

body[data-islands-ui] .isl-mcNowDot {
  flex: none;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  box-shadow: 0 0 0 3px rgba(226, 132, 103, 0.12);
}

body[data-islands-ui] .isl-mcNowText {
  display: flex;
  flex-direction: column;
  gap: 1px;
  min-width: 0;
}

body[data-islands-ui] .isl-mcNowLabel {
  color: #a1736a;
  font-size: 9px;
  font-weight: 650;
  line-height: 12px;
  letter-spacing: 0.115em;
  text-transform: uppercase;
}

body[data-islands-ui] .isl-mcNowName {
  max-width: 245px;
  overflow: hidden;
  color: #4b353a;
  font-size: 12.5px;
  font-weight: 550;
  line-height: 18px;
  white-space: nowrap;
  text-overflow: ellipsis;
}

body[data-islands-ui] .isl-mcApply {
  flex: none;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 36px;
  padding: 0 15px 0 13px;
  border: 0;
  border-radius: 999px;
  color: #ffffff;
  background: linear-gradient(135deg, #e9926d 0%, #df7d60 48%, #d86a61 100%);
  box-shadow:
    0 11px 21px -11px rgba(209, 99, 74, 0.78),
    inset 0 1px 0 rgba(255, 255, 255, 0.34);
  font: inherit;
  font-size: 12.5px;
  font-weight: 650;
  line-height: 18px;
  letter-spacing: 0.015em;
  white-space: nowrap;
  cursor: pointer;
  appearance: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease, filter 0.15s ease;
}

body[data-islands-ui] .isl-mcApply:hover:not(:disabled) {
  filter: brightness(1.035) saturate(1.04);
  transform: translateY(-1px);
  box-shadow:
    0 14px 24px -11px rgba(209, 99, 74, 0.82),
    inset 0 1px 0 rgba(255, 255, 255, 0.36);
}

body[data-islands-ui] .isl-mcApply:active:not(:disabled) {
  transform: translateY(0) scale(0.975);
}

body[data-islands-ui] .isl-mcApply:disabled,
body[data-islands-ui] .isl-mcApply.is-current {
  color: #96766d;
  background: rgba(255, 250, 247, 0.6);
  box-shadow: inset 0 0 0 1px rgba(137, 94, 82, 0.14);
  cursor: default;
  transform: none;
  filter: none;
}

body[data-islands-ui] .isl-mcApply.is-busy:disabled {
  color: #ffffff;
  background: linear-gradient(135deg, #e9926d 0%, #df7d60 48%, #d86a61 100%);
  box-shadow: 0 11px 21px -11px rgba(209, 99, 74, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.34);
  opacity: 0.8;
  cursor: progress;
}

body[data-islands-ui] .isl-mcSpinner {
  flex: none;
  display: inline-block;
  box-sizing: border-box;
  width: 13px;
  height: 13px;
  border: 1.5px solid rgba(255, 255, 255, 0.38);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: isl-mc-spin 0.72s linear infinite;
}

body[data-islands-ui] .isl-mcSpinner.is-ink {
  width: 17px;
  height: 17px;
  border-color: rgba(212, 112, 85, 0.2);
  border-top-color: #d87056;
}

body[data-islands-ui] .isl-mcError {
  margin: 4px 26px 0;
  padding: 7px 10px;
  border: 1px solid rgba(199, 74, 82, 0.16);
  border-radius: 10px;
  color: #9f343f;
  background: rgba(255, 228, 228, 0.78);
  font-size: 11.5px;
  line-height: 16px;
  word-break: break-word;
}

body[data-islands-ui] .isl-mcEmpty {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 9px;
  height: 178px;
  color: #9d776e;
  font-size: 12px;
  line-height: 18px;
}

/* ---- Dark mode: dusk velvet cards instead of ivory paper -------------- */

body[data-islands-ui][data-ds-dark-theme] .isl-mcPanel {
  color: #f8eee9;
  border-color: rgba(255, 255, 255, 0.11);
  background:
    radial-gradient(85% 78% at 100% 0%, rgba(226, 130, 107, 0.18), transparent 63%),
    radial-gradient(62% 60% at 0% 100%, rgba(183, 100, 90, 0.11), transparent 72%),
    linear-gradient(150deg, rgba(46, 38, 44, 0.978), rgba(32, 27, 34, 0.966));
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.085),
    0 0 0 1px rgba(255, 255, 255, 0.05),
    0 38px 76px -28px rgba(0, 0, 0, 0.72),
    0 18px 38px -18px rgba(0, 0, 0, 0.48);
}

body[data-islands-ui][data-ds-dark-theme] .isl-mcEyebrow { color: #dca99e; }
body[data-islands-ui][data-ds-dark-theme] .isl-mcTitle { color: #fff4ef; }
body[data-islands-ui][data-ds-dark-theme] .isl-mcCount {
  color: #e9c5ba;
  background: rgba(255, 255, 255, 0.065);
  border-color: rgba(255, 255, 255, 0.11);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcCountSlash { color: #b99b94; }
body[data-islands-ui][data-ds-dark-theme] .isl-mcHint { color: #b89b93; }
body[data-islands-ui][data-ds-dark-theme] .isl-mcClose {
  color: #eddcd7;
  background: rgba(255, 255, 255, 0.065);
  border-color: rgba(255, 255, 255, 0.1);
  box-shadow: none;
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcClose:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.13);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcCard {
  color: #fbf1ee;
  border-color: color-mix(in srgb, var(--mc-accent, #e38062) 36%, #5b515a);
  background: linear-gradient(
    148deg,
    color-mix(in srgb, var(--mc-accent, #e38062) 16%, #322a33) 0%,
    color-mix(in srgb, var(--mc-accent, #e38062) 6%, #201a22) 100%
  );
  box-shadow:
    0 26px 40px -22px rgba(0, 0, 0, 0.78),
    0 10px 20px -14px rgba(0, 0, 0, 0.46),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcCard.is-focus {
  border-color: color-mix(in srgb, var(--mc-accent, #e38062) 54%, #665961);
  box-shadow:
    0 29px 46px -20px rgba(0, 0, 0, 0.8),
    0 0 30px -15px var(--mc-glow, rgba(227, 128, 98, 0.3)),
    inset 0 1px 0 rgba(255, 255, 255, 0.17);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcCard::after {
  background: linear-gradient(115deg, rgba(255, 255, 255, 0.075), rgba(255, 255, 255, 0) 40%);
  opacity: 0.72;
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcCard::before { opacity: 0.62; }
body[data-islands-ui][data-ds-dark-theme] .isl-mcCardProvider {
  color: color-mix(in srgb, var(--mc-accent, #e38062) 48%, #d2c3c8);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcCardName { color: #fff6f2; }
body[data-islands-ui][data-ds-dark-theme] .isl-mcCardId {
  color: color-mix(in srgb, var(--mc-accent, #e38062) 45%, #c0b1b7);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcPrice {
  color: color-mix(in srgb, var(--mc-accent, #e38062) 36%, #fff8f4);
  background: rgba(255, 255, 255, 0.075);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcPrice.is-free {
  color: #91e3c0;
  background: rgba(43, 137, 107, 0.22);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcBadge { color: #b9d2ff; background: rgba(59, 98, 168, 0.28); }
body[data-islands-ui][data-ds-dark-theme] .isl-mcBadge[data-tone='warning'] { color: #ffd39b; background: rgba(157, 100, 34, 0.35); }
body[data-islands-ui][data-ds-dark-theme] .isl-mcBadge[data-tone='success'] { color: #9fe6cb; background: rgba(35, 130, 102, 0.32); }
body[data-islands-ui][data-ds-dark-theme] .isl-mcBadge[data-tone='danger'] { color: #ffc2cd; background: rgba(156, 58, 77, 0.36); }
body[data-islands-ui][data-ds-dark-theme] .isl-mcArrow {
  color: #d9bcb3;
  background: rgba(46, 37, 44, 0.82);
  border-color: rgba(255, 255, 255, 0.11);
  box-shadow: 0 8px 18px -10px rgba(0, 0, 0, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.08);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcArrow:hover:not(:disabled) {
  color: #ffd8c6;
  background: rgba(69, 54, 62, 0.97);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcDial { color: #b99b91; }
body[data-islands-ui][data-ds-dark-theme] .isl-mcDialIndex {
  color: #cfada3;
  background: rgba(255, 255, 255, 0.055);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcNowLabel { color: #c09b91; }
body[data-islands-ui][data-ds-dark-theme] .isl-mcNowName { color: #f0e3de; }
body[data-islands-ui][data-ds-dark-theme] .isl-mcApply:disabled,
body[data-islands-ui][data-ds-dark-theme] .isl-mcApply.is-current {
  color: #bca8a8;
  background: rgba(255, 255, 255, 0.06);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.085);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcApply.is-busy:disabled {
  color: #ffffff;
  background: linear-gradient(135deg, #e9926d 0%, #df7d60 48%, #d86a61 100%);
  box-shadow: 0 11px 21px -11px rgba(72, 25, 18, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.34);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcError {
  color: #ffc5ca;
  background: rgba(139, 46, 59, 0.34);
  border-color: rgba(255, 141, 151, 0.2);
}
body[data-islands-ui][data-ds-dark-theme] .isl-mcEmpty { color: #c7aaa3; }

/* ---- Compact vitrine: fitted to the composer after live feedback -------- */

body[data-islands-ui] .isl-mcPanel {
  padding: 12px 13px 11px;
  border-radius: 22px;
}

body[data-islands-ui] .isl-mcHead {
  min-height: 31px;
  gap: 10px;
}

body[data-islands-ui] .isl-mcHeading { gap: 0; }

body[data-islands-ui] .isl-mcEyebrow {
  gap: 5px;
  font-size: 8px;
  line-height: 12px;
}

body[data-islands-ui] .isl-mcPulse {
  width: 4px;
  height: 4px;
}

body[data-islands-ui] .isl-mcTitleRow { gap: 6px; }

body[data-islands-ui] .isl-mcTitle {
  font-size: 16px;
  line-height: 21px;
}

body[data-islands-ui] .isl-mcCount {
  padding: 0 6px;
  border-radius: 6px;
  font-size: 8.5px;
  line-height: 14px;
}

body[data-islands-ui] .isl-mcHeadRight { gap: 7px; }

body[data-islands-ui] .isl-mcHint {
  font-size: 9px;
  line-height: 14px;
  letter-spacing: 0.025em;
}

body[data-islands-ui] .isl-mcClose {
  width: 24px;
  height: 24px;
}

body[data-islands-ui] .isl-mcCarousel {
  height: 146px;
  margin: 3px -2px 0;
}

body[data-islands-ui] .isl-mcViewport {
  perspective: 1000px;
  perspective-origin: 50% 43%;
}

body[data-islands-ui] .isl-mcCard {
  width: 196px;
  height: 124px;
  padding: 11px 13px 10px;
  border-radius: 17px;
}

body[data-islands-ui] .isl-mcCard::before {
  right: -26px;
  bottom: -34px;
  width: 110px;
  height: 110px;
}

body[data-islands-ui] .isl-mcCardTop {
  gap: 5px;
  min-height: 18px;
}

body[data-islands-ui] .isl-mcCardMark {
  width: 18px;
  height: 18px;
  border-radius: 6px;
}

body[data-islands-ui] .isl-mcBadge,
body[data-islands-ui] .isl-mcPrice {
  height: 15px;
  padding: 0 5px;
  border-radius: 5px;
  font-size: 8px;
  line-height: 15px;
}

body[data-islands-ui] .isl-mcPrice { font-size: 8px; }

body[data-islands-ui] .isl-mcCardBody { padding: 2px 0 1px; }

body[data-islands-ui] .isl-mcCardBottom {
  gap: 6px;
  min-height: 14px;
}

body[data-islands-ui] .isl-mcCardId {
  font-size: 8.5px;
  line-height: 14px;
}

body[data-islands-ui] .isl-mcArrow {
  width: 26px;
  height: 26px;
  margin-top: -13px;
}

body[data-islands-ui] .isl-mcDial {
  height: 28px;
  margin: -3px 23px 0;
}

body[data-islands-ui] .isl-mcDialTicks { height: 11px; }
body[data-islands-ui] .isl-mcDialMajor { height: 16px; }

body[data-islands-ui] .isl-mcDialNeedle {
  top: -1px;
  height: 18px;
}

body[data-islands-ui] .isl-mcDialIndex {
  top: 16px;
  padding: 0 4px;
  font-size: 8.5px;
  line-height: 12px;
}

body[data-islands-ui] .isl-mcFoot {
  gap: 8px;
  margin-top: 2px;
}

body[data-islands-ui] .isl-mcNow { gap: 6px; }

body[data-islands-ui] .isl-mcNowDot {
  width: 6px;
  height: 6px;
}

body[data-islands-ui] .isl-mcNowLabel {
  font-size: 8px;
  line-height: 11px;
}

body[data-islands-ui] .isl-mcNowName {
  max-width: 210px;
  font-size: 11px;
  line-height: 16px;
}

body[data-islands-ui] .isl-mcApply {
  gap: 5px;
  height: 31px;
  padding: 0 12px 0 10px;
  font-size: 11.5px;
  line-height: 16px;
}

body[data-islands-ui] .isl-mcSpinner {
  width: 12px;
  height: 12px;
}

body[data-islands-ui] .isl-mcError {
  margin: 3px 22px 0;
  padding: 5px 8px;
  border-radius: 8px;
  font-size: 10.5px;
  line-height: 15px;
}

body[data-islands-ui] .isl-mcEmpty {
  gap: 7px;
  height: 146px;
  font-size: 11px;
  line-height: 16px;
}

/* ---- Pocket wheel: a tighter, collision-free sliding deck --------------
   The first compact pass kept perspective rotation and overlapping depth.
   This pass uses a flat track: a 140px hero plus 68%-wide shoulders, with a
   123.6px stride and a 6px minimum gap at every point of the snap. ------- */

body[data-islands-ui] .isl-mcPanel {
  padding: 8px 9px 7px;
  border-radius: 18px;
}

body[data-islands-ui] .isl-mcHead {
  align-items: center;
  min-height: 20px;
  gap: 8px;
}

body[data-islands-ui] .isl-mcEyebrow { display: none; }
body[data-islands-ui] .isl-mcTitleRow { gap: 5px; }

body[data-islands-ui] .isl-mcTitle {
  font-size: 15px;
  line-height: 19px;
  letter-spacing: -0.02em;
}

body[data-islands-ui] .isl-mcCount {
  padding: 0 4px;
  border-radius: 5px;
  font-size: 7.5px;
  line-height: 12px;
}

body[data-islands-ui] .isl-mcHeadRight { gap: 6px; }

body[data-islands-ui] .isl-mcHint {
  font-size: 8px;
  line-height: 12px;
  letter-spacing: 0.02em;
}

body[data-islands-ui] .isl-mcClose {
  width: 20px;
  height: 20px;
}

body[data-islands-ui] .isl-mcClose svg {
  width: 11px;
  height: 11px;
}

body[data-islands-ui] .isl-mcCarousel {
  height: 102px;
  margin: 1px -2px 0;
}

body[data-islands-ui] .isl-mcViewport {
  perspective: none;
}

body[data-islands-ui] .isl-mcStage {
  transform-style: flat;
}

body[data-islands-ui] .isl-mcCard {
  width: 140px;
  height: 90px;
  padding: 8px 10px 7px;
  border-radius: 14px;
  box-shadow:
    0 15px 26px -18px var(--mc-glow, rgba(227, 128, 98, 0.3)),
    0 6px 12px -9px rgba(55, 31, 35, 0.12),
    inset 0 1px 0 rgba(255, 255, 255, 0.96);
  transition:
    transform 0.36s cubic-bezier(0.2, 0.82, 0.24, 1),
    opacity 0.28s ease,
    box-shadow 0.24s ease,
    border-color 0.24s ease;
}

body[data-islands-ui] .isl-mcCard::before {
  right: -20px;
  bottom: -26px;
  width: 86px;
  height: 86px;
}

body[data-islands-ui] .isl-mcCard.is-focus {
  box-shadow:
    0 17px 28px -17px var(--mc-glow, rgba(227, 128, 98, 0.34)),
    0 7px 14px -9px rgba(55, 31, 35, 0.16),
    inset 0 1px 0 #ffffff;
}

body[data-islands-ui] .isl-mcCardTop {
  gap: 4px;
  min-height: 15px;
}

body[data-islands-ui] .isl-mcCardMark {
  width: 15px;
  height: 15px;
  border-radius: 5px;
}

body[data-islands-ui] .isl-mcCardMark svg {
  width: 10px;
  height: 10px;
}

body[data-islands-ui] .isl-mcCardProvider {
  font-size: 7px;
  line-height: 14px;
  letter-spacing: 0.075em;
}

body[data-islands-ui] .isl-mcBadge,
body[data-islands-ui] .isl-mcPrice {
  height: 12px;
  padding: 0 4px;
  border-radius: 4px;
  font-size: 7px;
  line-height: 12px;
  letter-spacing: 0.005em;
}

body[data-islands-ui] .isl-mcPrice { font-size: 7px; }
body[data-islands-ui] .isl-mcCardBody { padding: 1px 0 0; }

body[data-islands-ui] .isl-mcCardBottom {
  gap: 4px;
  min-height: 11px;
}

body[data-islands-ui] .isl-mcCardId {
  font-size: 7px;
  line-height: 11px;
}

/* Movement stays on the track; the redundant over-card arrows are removed
   from the pocket layout. Wheel, drag, card click and arrow keys all remain. */
body[data-islands-ui] .isl-mcArrow { display: none; }

body[data-islands-ui] .isl-mcDial {
  height: 22px;
  margin: -2px 18px 0;
}

body[data-islands-ui] .isl-mcDialTicks { height: 9px; opacity: 0.3; }
body[data-islands-ui] .isl-mcDialMajor { height: 14px; opacity: 0.44; }

body[data-islands-ui] .isl-mcDialNeedle {
  top: -1px;
  width: 1.5px;
  height: 15px;
  margin-left: -0.75px;
}

body[data-islands-ui] .isl-mcDialNeedle::after {
  bottom: -2px;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  box-shadow: 0 0 0 1.5px rgba(255, 246, 240, 0.9);
}

body[data-islands-ui] .isl-mcDialIndex {
  top: 12px;
  padding: 0 3px;
  border-radius: 4px;
  font-size: 7.5px;
  line-height: 10px;
  letter-spacing: 0.06em;
}

body[data-islands-ui] .isl-mcFoot {
  gap: 6px;
  margin-top: 2px;
}

body[data-islands-ui] .isl-mcNow { gap: 5px; }

body[data-islands-ui] .isl-mcNowDot {
  width: 5px;
  height: 5px;
  box-shadow: 0 0 0 2px rgba(226, 132, 103, 0.11);
}

body[data-islands-ui] .isl-mcNowLabel {
  font-size: 7px;
  line-height: 10px;
  letter-spacing: 0.08em;
}

body[data-islands-ui] .isl-mcNowName {
  max-width: 188px;
  font-size: 10px;
  line-height: 14px;
}

body[data-islands-ui] .isl-mcApply {
  gap: 4px;
  height: 24px;
  padding: 0 9px 0 8px;
  font-size: 10px;
  line-height: 14px;
}

body[data-islands-ui] .isl-mcApply svg {
  width: 11px;
  height: 11px;
}

body[data-islands-ui] .isl-mcSpinner {
  width: 10px;
  height: 10px;
  border-width: 1.3px;
}

body[data-islands-ui] .isl-mcError {
  margin: 2px 12px 0;
  padding: 4px 6px;
  border-radius: 7px;
  font-size: 10px;
  line-height: 14px;
}

body[data-islands-ui] .isl-mcEmpty {
  gap: 6px;
  height: 102px;
  font-size: 10.5px;
  line-height: 15px;
}

@media (max-width: 640px) {
  body[data-islands-ui] .isl-mcHint { display: none; }
}

@media (prefers-reduced-motion: reduce) {
  body[data-islands-ui] .isl-mcPanel { animation: none; }
  body[data-islands-ui] .isl-mcCard { transition-duration: 0.01ms; }
  body[data-islands-ui] .isl-mcPulse { animation: none; }
  body[data-islands-ui] .isl-mcSpinner { animation-duration: 1.6s; }
}

/* Center every text row inside the model cards. Scope to the model panel so
   the reasoning wheel, which shares the chassis class, keeps its own layout. */
body[data-islands-ui] #isl-mc-panel .isl-mcCard:not(.isl-rwCard) {
  text-align: center;
}

body[data-islands-ui] #isl-mc-panel .isl-mcCard:not(.isl-rwCard) .isl-mcCardTop {
  justify-content: center;
  text-align: center;
}

body[data-islands-ui] #isl-mc-panel .isl-mcCard:not(.isl-rwCard) .isl-mcCardProvider {
  flex: 0 1 auto;
  text-align: center;
}

body[data-islands-ui] #isl-mc-panel .isl-mcCard:not(.isl-rwCard) .isl-mcCardBody {
  justify-content: center;
  width: 100%;
  text-align: center;
}

body[data-islands-ui] #isl-mc-panel .isl-mcCard:not(.isl-rwCard) .isl-mcCardName {
  width: 100%;
  text-align: center;
}

body[data-islands-ui] #isl-mc-panel .isl-mcCard:not(.isl-rwCard) .isl-mcCardBottom {
  justify-content: center;
  text-align: center;
}

body[data-islands-ui] #isl-mc-panel .isl-mcCard:not(.isl-rwCard) .isl-mcCardId {
  flex: 0 1 auto;
  text-align: center;
}
`;

const ISL_REASONING_WHEEL_CSS = `/* ── 修道 · five coloured realms on the pocket-wheel chassis ──────────────
   Geometry, motion and collision-free spacing stay shared with the model
   wheel. Each reasoning card wears the vector mark picked for its realm above
   a centred realm label: 聚气 green, 灵泉 blue, 金珠 yellow, 莲胎
   purple, 游龙 red. One accent per realm and a quiet coloured wash on panel.
   Realm order → palette: 练气 green · 筑基 blue · 金丹 yellow · 元婴 purple
   · 化神 red. Text is centred both horizontally and vertically on each card. */

body[data-islands-ui] .isl-rwPanel {
  --rw-ui-font: var(--dsw-font-family, "Microsoft YaHei UI", "Microsoft YaHei", "Segoe UI", system-ui, sans-serif);
  border-color: color-mix(in srgb, var(--rw-accent, #d8a11a) 22%, #fffaf3);
  background:
    radial-gradient(86% 76% at 100% 0%, color-mix(in srgb, var(--rw-accent, #d8a11a) 14%, transparent), transparent 62%),
    radial-gradient(64% 62% at 0% 100%, rgba(255, 239, 215, 0.55), transparent 72%),
    linear-gradient(150deg, rgba(255, 253, 248, 0.985), rgba(253, 248, 239, 0.972));
}

body[data-islands-ui] .isl-rwPanel .isl-mcTitle {
  color: #342522;
  font-family: var(--rw-ui-font);
  font-size: 15px;
  font-weight: 650;
  line-height: 19px;
  letter-spacing: -0.02em;
}

body[data-islands-ui] .isl-rwPanel .isl-mcCount {
  color: color-mix(in srgb, var(--rw-deep, #805a00) 78%, #8f6e62);
  border-color: color-mix(in srgb, var(--rw-accent, #d8a11a) 20%, rgba(160, 105, 88, 0.12));
  background: color-mix(in srgb, var(--rw-accent, #d8a11a) 8%, rgba(255, 252, 248, 0.72));
}

body[data-islands-ui] .isl-rwPanel .isl-mcCountSlash {
  color: color-mix(in srgb, var(--rw-deep, #805a00) 34%, #b7958b);
}

/* Each realm gets a more saturated paper wash than the model cards so its
   colour is readable at a glance even on the 68%-scale shoulders. */
body[data-islands-ui] .isl-rwCard {
  padding: 8px 10px 7px;
  text-align: center;
  color: var(--rw-ink, #563b12);
  border-color: color-mix(in srgb, var(--mc-accent, #d8a11a) 40%, #fffdf8);
  background:
    radial-gradient(104% 96% at 50% 0%, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0) 66%),
    linear-gradient(
      148deg,
      #fffefa 0%,
      var(--mc-tint, #fff2c1) 56%,
      color-mix(in srgb, var(--mc-accent, #d8a11a) 21%, var(--mc-tint, #fff2c1)) 100%
    );
  box-shadow:
    0 15px 26px -17px var(--mc-glow, rgba(216, 161, 26, 0.4)),
    0 6px 12px -9px rgba(55, 31, 35, 0.13),
    inset 0 1px 0 rgba(255, 255, 255, 0.98);
}

body[data-islands-ui] .isl-rwCard::before {
  right: -17px;
  bottom: -28px;
  width: 94px;
  height: 94px;
  background: radial-gradient(
    circle at 38% 34%,
    color-mix(in srgb, var(--mc-accent, #d8a11a) 40%, transparent),
    transparent 66%
  );
  opacity: 0.82;
}

body[data-islands-ui] .isl-rwCard.is-focus {
  border-color: color-mix(in srgb, var(--mc-accent, #d8a11a) 70%, #ffffff);
  box-shadow:
    0 17px 28px -15px var(--mc-glow, rgba(216, 161, 26, 0.4)),
    0 7px 14px -8px rgba(55, 31, 35, 0.18),
    inset 0 1px 0 #ffffff,
    inset 0 0 0 1px color-mix(in srgb, var(--mc-accent, #d8a11a) 23%, transparent);
}

body[data-islands-ui] .isl-rwBody {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  padding: 0;
  text-align: center;
}

/* The picked glyph is the card's hero: a 46px art box whose drawn strokes
   read clearly on the 140×90 centre card and stay crisp at 68% on a shoulder.
   Tint follows the realm accent, with a little deep ink for light-background
   contrast and a faint coloured lift instead of a hard icon tile. */
body[data-islands-ui] .isl-rwIcon {
  display: block;
  flex: none;
  width: 46px;
  height: 46px;
  color: color-mix(in srgb, var(--mc-accent, #d8a11a) 84%, var(--rw-deep, #805a00));
  filter: drop-shadow(0 2px 3px color-mix(in srgb, var(--mc-accent, #d8a11a) 22%, transparent));
}

body[data-islands-ui] .isl-rwIcon svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

body[data-islands-ui] .isl-rwName {
  display: block;
  box-sizing: border-box;
  width: 100%;
  padding: 0 0 0 0.04em;
  overflow: visible;
  color: var(--rw-ink, #563b12);
  font-family: var(--rw-ui-font);
  font-size: 16px;
  font-weight: 600;
  line-height: 22px;
  letter-spacing: 0.04em;
  text-align: center;
  white-space: nowrap;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.72);
  -webkit-line-clamp: unset;
}

/* The needle, current dot and enter button borrow the focused realm's hue. */
body[data-islands-ui] .isl-rwPanel .isl-mcDial {
  color: color-mix(in srgb, var(--rw-deep, #805a00) 36%, #c7afa3);
}

body[data-islands-ui] .isl-rwPanel .isl-mcDialNeedle {
  background: linear-gradient(180deg, color-mix(in srgb, var(--rw-accent, #d8a11a) 68%, #ffffff), var(--rw-deep, #805a00));
  box-shadow: 0 0 9px color-mix(in srgb, var(--rw-accent, #d8a11a) 52%, transparent);
}

body[data-islands-ui] .isl-rwPanel .isl-mcDialNeedle::after {
  background: var(--rw-accent, #d8a11a);
  box-shadow: 0 0 0 1.5px rgba(255, 248, 240, 0.94);
}

body[data-islands-ui] .isl-rwPanel .isl-mcNowDot {
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--mc-accent, #d8a11a) 20%, transparent);
}

body[data-islands-ui] .isl-rwPanel .isl-mcApply:not(:disabled),
body[data-islands-ui] .isl-rwPanel .isl-mcApply.is-busy:disabled {
  color: #ffffff;
  background: linear-gradient(
    135deg,
    color-mix(in srgb, var(--rw-deep, #805a00) 84%, var(--rw-accent, #d8a11a)) 0%,
    var(--rw-deep, #805a00) 52%,
    color-mix(in srgb, var(--rw-deep, #805a00) 84%, #000000) 100%
  );
  box-shadow:
    0 11px 21px -11px color-mix(in srgb, var(--rw-deep, #805a00) 74%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.28);
}

body[data-islands-ui] .isl-rwPanel .isl-mcApply:hover:not(:disabled) {
  filter: brightness(1.065) saturate(1.04);
  box-shadow:
    0 14px 24px -11px color-mix(in srgb, var(--rw-deep, #805a00) 78%, transparent),
    inset 0 1px 0 rgba(255, 255, 255, 0.32);
}

/* Dusk mode keeps the ink-and-paper metaphor with deeper, saturated washes. */
body[data-islands-ui][data-ds-dark-theme] .isl-rwPanel {
  border-color: color-mix(in srgb, var(--rw-accent, #d8a11a) 24%, rgba(255, 255, 255, 0.11));
  background:
    radial-gradient(85% 78% at 100% 0%, color-mix(in srgb, var(--rw-accent, #d8a11a) 18%, transparent), transparent 63%),
    radial-gradient(62% 60% at 0% 100%, rgba(183, 100, 90, 0.10), transparent 72%),
    linear-gradient(150deg, rgba(44, 37, 43, 0.982), rgba(30, 26, 32, 0.972));
}

body[data-islands-ui][data-ds-dark-theme] .isl-rwPanel .isl-mcTitle { color: #fff4ec; }
body[data-islands-ui][data-ds-dark-theme] .isl-rwPanel .isl-mcCount {
  color: color-mix(in srgb, var(--rw-accent, #d8a11a) 36%, #f1e4dc);
  border-color: rgba(255, 255, 255, 0.11);
  background: rgba(255, 255, 255, 0.065);
}
body[data-islands-ui][data-ds-dark-theme] .isl-rwPanel .isl-mcCountSlash { color: #b99b94; }

body[data-islands-ui][data-ds-dark-theme] .isl-rwCard {
  border-color: color-mix(in srgb, var(--mc-accent, #d8a11a) 54%, #514651);
  background: linear-gradient(
    148deg,
    color-mix(in srgb, var(--mc-accent, #d8a11a) 29%, #332a35) 0%,
    color-mix(in srgb, var(--mc-accent, #d8a11a) 12%, #201a23) 100%
  );
  box-shadow:
    0 17px 27px -17px var(--mc-glow, rgba(216, 161, 26, 0.4)),
    0 6px 13px -9px rgba(0, 0, 0, 0.56),
    inset 0 1px 0 rgba(255, 255, 255, 0.12);
}

body[data-islands-ui][data-ds-dark-theme] .isl-rwCard.is-focus {
  border-color: color-mix(in srgb, var(--mc-accent, #d8a11a) 72%, #665961);
  box-shadow:
    0 18px 30px -16px var(--mc-glow, rgba(216, 161, 26, 0.4)),
    0 0 30px -15px var(--mc-glow, rgba(216, 161, 26, 0.4)),
    inset 0 1px 0 rgba(255, 255, 255, 0.19),
    inset 0 0 0 1px color-mix(in srgb, var(--mc-accent, #d8a11a) 27%, transparent);
}

body[data-islands-ui][data-ds-dark-theme] .isl-rwCard::before { opacity: 0.74; }

body[data-islands-ui][data-ds-dark-theme] .isl-rwIcon {
  color: color-mix(in srgb, var(--mc-accent, #d8a11a) 76%, #fff8ef);
  filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.3));
}

body[data-islands-ui][data-ds-dark-theme] .isl-rwName {
  color: color-mix(in srgb, var(--mc-accent, #d8a11a) 46%, #fff8ef);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.28);
}

@media (prefers-reduced-motion: reduce) {
  body[data-islands-ui] .isl-rwCard {
    transition-duration: 0.01ms;
  }
}

/* Taiji seal inside the realm trigger: a small, quiet mark ahead of 修道.
   The dark fish inherits the pill ink; the paper fish stays pale in the
   light theme and turns to a muted slate on the dark glass. */
body[data-islands-ui] .isl-effortPillTaiji {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  pointer-events: none;
}

body[data-islands-ui] .isl-effortPillTaiji svg {
  display: block;
  width: 100%;
  height: 100%;
  overflow: visible;
}

body[data-islands-ui] .isl-rwTaijiDark {
  fill: currentColor;
}

body[data-islands-ui] .isl-rwTaijiPaper {
  fill: var(--isl-rw-taiji-paper, #fbfffd);
}

body[data-islands-ui] .isl-rwTaijiRing {
  fill: none;
  stroke: currentColor;
  stroke-width: 1.25;
}

body[data-islands-ui][data-ds-dark-theme] .isl-effortPillTaiji {
  --isl-rw-taiji-paper: #33454b;
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.22));
}
`;

const ISL_WHEEL_THEME_CSS = `/* ── 随主题换装：模型选择与修道境界的底色 ─────────────────────────────────
   The two wheels were first painted with fixed peach / ivory paper. This
   final layer derives every surface from the live Islands theme instead:
   --isl-surface* supplies the paper, --isl-accent supplies its tint. The
   palette controller already updates those variables for every light/dark
   palette and the custom accent picker updates --isl-accent in place.

   Identity stays where it belongs: provider marks keep their own gradients
   on the model wheel; the five realms keep their green / blue / yellow /
   purple / red borders, brush names, icons, needle and enter button. Only
   the stage behind them changes with the theme.

   The :is(...) below matches both modes while carrying dark-mode-level
   specificity, so this later sheet wins over both earlier rule sets without
   !important. Dark token values are supplied separately underneath. */

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) {
  --isl-wh-ink: color-mix(in srgb, var(--isl-accent) 24%, #222832);
  --isl-wh-ink-strong: color-mix(in srgb, var(--isl-accent) 16%, #151a22);
  --isl-wh-ink-soft: color-mix(in srgb, var(--isl-accent) 22%, #65707b);
  --isl-wh-ink-faint: color-mix(in srgb, var(--isl-accent) 18%, #7d8894);
  --isl-wh-accent-ink: color-mix(in srgb, var(--isl-accent) 72%, #16212a);
  --isl-wh-line: color-mix(in srgb, var(--isl-accent) 18%, var(--isl-border-strong, rgba(25, 35, 45, 0.17)));
  --isl-wh-edge: color-mix(in srgb, var(--isl-accent) 40%, var(--isl-surface));
  --isl-wh-edge-strong: color-mix(in srgb, var(--isl-accent) 58%, var(--isl-surface));
  --isl-wh-glow: color-mix(in srgb, var(--isl-accent) 18%, transparent);
  --isl-wh-shadow: color-mix(in srgb, var(--isl-accent) 8%, rgba(25, 32, 42, 0.24));
  --isl-wh-inset: rgba(255, 255, 255, 0.76);
  --isl-wh-glass: color-mix(in srgb, var(--isl-surface) 84%, transparent);
  --isl-wh-glass-strong: color-mix(in srgb, var(--isl-surface) 94%, var(--isl-accent));
  --isl-wh-panel-top: color-mix(in srgb, var(--isl-surface) 92%, #ffffff);
  --isl-wh-panel-bottom: color-mix(in srgb, var(--isl-surface-muted) 94%, var(--isl-accent));
  --isl-wh-card-top: color-mix(in srgb, var(--isl-surface) 94%, #ffffff);
  --isl-wh-card-bottom: color-mix(in srgb, var(--isl-surface-muted) 95%, var(--isl-accent));
  --isl-wh-card-focus-top: color-mix(in srgb, var(--isl-surface) 92%, #ffffff);
  --isl-wh-card-focus-bottom: color-mix(in srgb, var(--isl-surface-muted) 90%, var(--isl-accent));
  --isl-wh-card-sheen: color-mix(in srgb, var(--isl-surface) 90%, #ffffff);
  --isl-wh-button-hi: color-mix(in srgb, var(--isl-accent) 76%, #17212b);
  --isl-wh-button-mid: color-mix(in srgb, var(--isl-accent) 88%, #101820);
  --isl-wh-button-lo: color-mix(in srgb, var(--isl-accent) 68%, #0d1620);
}

body[data-islands-ui][data-ds-dark-theme] {
  --isl-wh-ink: color-mix(in srgb, var(--isl-accent) 24%, #e8eef5);
  --isl-wh-ink-strong: color-mix(in srgb, var(--isl-accent) 16%, #ffffff);
  --isl-wh-ink-soft: color-mix(in srgb, var(--isl-accent) 26%, #b4c0cd);
  --isl-wh-ink-faint: color-mix(in srgb, var(--isl-accent) 22%, #94a3b8);
  --isl-wh-accent-ink: color-mix(in srgb, var(--isl-accent) 44%, #f8fafc);
  --isl-wh-line: color-mix(in srgb, var(--isl-accent) 18%, var(--isl-border-strong, rgba(205, 214, 228, 0.17)));
  --isl-wh-edge: color-mix(in srgb, var(--isl-accent) 38%, var(--isl-surface-muted));
  --isl-wh-edge-strong: color-mix(in srgb, var(--isl-accent) 52%, var(--isl-surface-muted));
  --isl-wh-glow: color-mix(in srgb, var(--isl-accent) 16%, transparent);
  --isl-wh-shadow: color-mix(in srgb, var(--isl-accent) 6%, rgba(0, 0, 0, 0.62));
  --isl-wh-inset: rgba(255, 255, 255, 0.10);
  --isl-wh-glass: color-mix(in srgb, var(--isl-surface-muted) 86%, transparent);
  --isl-wh-glass-strong: color-mix(in srgb, var(--isl-surface-muted) 94%, var(--isl-accent));
  --isl-wh-panel-top: color-mix(in srgb, var(--isl-surface) 96%, #ffffff);
  --isl-wh-panel-bottom: color-mix(in srgb, var(--isl-surface-sunken) 94%, var(--isl-accent));
  --isl-wh-card-top: color-mix(in srgb, var(--isl-surface-muted) 94%, var(--isl-accent));
  --isl-wh-card-bottom: color-mix(in srgb, var(--isl-surface-sunken) 94%, var(--isl-accent));
  --isl-wh-card-focus-top: color-mix(in srgb, var(--isl-surface-muted) 90%, var(--isl-accent));
  --isl-wh-card-focus-bottom: color-mix(in srgb, var(--isl-surface-sunken) 88%, var(--isl-accent));
  --isl-wh-card-sheen: color-mix(in srgb, var(--isl-surface) 90%, var(--isl-accent));
}

/* ── Shared glass stage and chrome ─────────────────────────────────────── */

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel {
  color: var(--isl-wh-ink);
  border-color: var(--isl-wh-line);
  background:
    radial-gradient(85% 78% at 100% 0%, color-mix(in srgb, var(--isl-accent) 8%, transparent), transparent 66%),
    radial-gradient(62% 60% at 0% 100%, color-mix(in srgb, var(--isl-accent) 3%, transparent), transparent 72%),
    linear-gradient(150deg, var(--isl-wh-panel-top), var(--isl-wh-panel-bottom));
  box-shadow:
    inset 0 1px 0 var(--isl-wh-inset),
    0 0 0 1px color-mix(in srgb, var(--isl-accent) 8%, transparent),
    0 30px 64px -34px var(--isl-wh-shadow),
    0 14px 32px -22px color-mix(in srgb, var(--isl-accent) 6%, rgba(20, 28, 38, 0.16));
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcEyebrow {
  color: var(--isl-wh-accent-ink);
}

@keyframes isl-wh-breathe {
  0%, 100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--isl-accent) 38%, transparent); }
  50% { box-shadow: 0 0 0 4px color-mix(in srgb, var(--isl-accent) 0%, transparent); }
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcPulse {
  background: var(--isl-accent);
  animation-name: isl-wh-breathe;
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcTitle {
  color: var(--isl-wh-ink-strong);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcCount {
  color: var(--isl-wh-accent-ink);
  border-color: color-mix(in srgb, var(--isl-accent) 26%, var(--isl-wh-line));
  background: color-mix(in srgb, var(--isl-surface) 62%, transparent);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcCountSlash {
  color: var(--isl-wh-ink-faint);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcHint {
  color: var(--isl-wh-ink-soft);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcClose {
  color: var(--isl-wh-accent-ink);
  border-color: var(--isl-wh-line);
  background: var(--isl-wh-glass);
  box-shadow: 0 3px 8px -5px var(--isl-wh-shadow);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcClose:hover {
  color: var(--isl-wh-ink-strong);
  background: var(--isl-wh-glass-strong);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcTrigger[aria-expanded='true'] {
  color: var(--isl-wh-ink-strong);
  background: color-mix(in srgb, var(--isl-surface-muted) 72%, var(--isl-accent));
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 34%, transparent);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcArrow {
  color: var(--isl-wh-accent-ink);
  border-color: var(--isl-wh-line);
  background: var(--isl-wh-glass);
  box-shadow: 0 7px 16px -9px var(--isl-wh-shadow), inset 0 1px 0 var(--isl-wh-inset);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcArrow:hover:not(:disabled) {
  color: var(--isl-wh-ink-strong);
  background: var(--isl-wh-glass-strong);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcNowLabel {
  color: var(--isl-wh-ink-soft);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcNowName {
  color: var(--isl-wh-ink);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel .isl-mcEmpty {
  color: var(--isl-wh-ink-soft);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcSpinner.is-ink {
  border-color: color-mix(in srgb, var(--isl-accent) 20%, transparent);
  border-top-color: var(--isl-accent);
}

/* ── Model wheel: theme-paper cards, provider colour stays on the mark ──── */

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcCard {
  color: var(--isl-wh-ink-strong);
  border-color: var(--isl-wh-line);
  background: linear-gradient(148deg, var(--isl-wh-card-top) 0%, var(--isl-wh-card-bottom) 100%);
  box-shadow:
    0 24px 38px -22px var(--isl-wh-glow),
    0 11px 19px -14px var(--isl-wh-shadow),
    inset 0 1px 0 var(--isl-wh-inset);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcCard::before {
  background: radial-gradient(circle at 35% 35%, color-mix(in srgb, var(--isl-accent) 18%, transparent), transparent 68%);
  opacity: 0.42;
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcCard.is-focus {
  border-color: var(--isl-wh-edge-strong);
  background: linear-gradient(148deg, var(--isl-wh-card-focus-top) 0%, var(--isl-wh-card-focus-bottom) 100%);
  box-shadow:
    0 29px 44px -21px var(--isl-wh-glow),
    0 13px 23px -15px var(--isl-wh-shadow),
    inset 0 1px 0 var(--isl-wh-inset);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcCardProvider {
  color: var(--isl-wh-accent-ink);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcCardName {
  color: var(--isl-wh-ink-strong);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcCardId {
  color: var(--isl-wh-ink-faint);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcPrice:not(.is-free) {
  color: var(--isl-wh-accent-ink);
  background: color-mix(in srgb, var(--isl-surface) 90%, var(--isl-accent));
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcDial {
  color: var(--isl-wh-ink-faint);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcDialNeedle {
  background: linear-gradient(180deg, var(--isl-wh-button-hi), var(--isl-wh-button-lo));
  box-shadow: 0 0 9px color-mix(in srgb, var(--isl-accent) 48%, transparent);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcDialNeedle::after {
  background: var(--isl-accent);
  box-shadow: 0 0 0 2px color-mix(in srgb, var(--isl-surface) 86%, transparent);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcDialIndex {
  color: var(--isl-wh-accent-ink);
  background: color-mix(in srgb, var(--isl-surface) 62%, transparent);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcNowDot {
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--isl-accent) 18%, transparent);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcApply:not(:disabled),
body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcApply.is-busy:disabled {
  color: #ffffff;
  background: linear-gradient(135deg, var(--isl-wh-button-hi) 0%, var(--isl-wh-button-mid) 48%, var(--isl-wh-button-lo) 100%);
  box-shadow:
    0 11px 21px -11px var(--isl-wh-glow),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcApply:disabled,
body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-mcPanel:not(.isl-rwPanel) .isl-mcApply.is-current {
  color: var(--isl-wh-ink-faint);
  background: color-mix(in srgb, var(--isl-surface) 68%, transparent);
  box-shadow: inset 0 0 0 1px var(--isl-wh-line);
}

/* ── 修道 wheel: one theme-painted stage, five realm-coloured identities ── */

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-rwPanel .isl-rwCard {
  border-color: color-mix(in srgb, var(--mc-accent, #d8a11a) 44%, var(--isl-wh-line));
  background:
    radial-gradient(104% 96% at 50% 0%, var(--isl-wh-card-sheen) 0%, transparent 66%),
    linear-gradient(148deg, var(--isl-wh-card-top) 0%, var(--isl-wh-card-bottom) 100%);
  box-shadow:
    0 15px 26px -17px var(--isl-wh-glow),
    0 6px 12px -9px var(--isl-wh-shadow),
    inset 0 1px 0 var(--isl-wh-inset);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-rwPanel .isl-rwCard.is-focus {
  border-color: color-mix(in srgb, var(--mc-accent, #d8a11a) 62%, var(--isl-surface));
  background:
    radial-gradient(104% 96% at 50% 0%, var(--isl-wh-card-sheen) 0%, transparent 66%),
    linear-gradient(148deg, var(--isl-wh-card-focus-top) 0%, var(--isl-wh-card-focus-bottom) 100%);
  box-shadow:
    0 17px 28px -15px var(--isl-wh-glow),
    0 7px 14px -8px var(--isl-wh-shadow),
    inset 0 1px 0 var(--isl-wh-inset),
    inset 0 0 0 1px color-mix(in srgb, var(--mc-accent, #d8a11a) 20%, transparent);
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-rwPanel .isl-rwCard::before {
  background: radial-gradient(
    circle at 38% 34%,
    color-mix(in srgb, var(--mc-accent, #d8a11a) 18%, transparent),
    transparent 68%
  );
  opacity: 0.30;
}

body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-rwPanel .isl-mcApply:disabled:not(.is-busy),
body[data-islands-ui]:is([data-ds-dark-theme], :not([data-ds-dark-theme])) .isl-rwPanel .isl-mcApply.is-current {
  color: var(--isl-wh-ink-soft);
  background: color-mix(in srgb, var(--isl-surface) 64%, transparent);
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 22%, var(--isl-wh-line));
}
`;

const ISL_ATTACHMENT_PREVIEW_CSS = `/* Draft image previews: 176px wide, the same 187px rendered height as the model selector. */
body[data-islands-ui] [data-composer-card] ._0YAFHa_item {
  width: 176px !important;
  height: 187px !important;
}

body[data-islands-ui] [data-composer-card] .lJRbOW_imageItem {
  width: 176px !important;
  height: 187px !important;
}

body[data-islands-ui] [data-composer-card] button.lJRbOW_thumbnail {
  width: 176px !important;
  height: 187px !important;
  box-sizing: border-box;
  border-radius: 18px;
}

body[data-islands-ui] [data-composer-card] button.lJRbOW_thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Keep the remove control legible and comfortably clickable on the larger preview. */
body[data-islands-ui] [data-composer-card] .lJRbOW_remove {
  top: 8px;
  right: 8px;
  width: 24px;
  height: 24px;
}

/* Sent multi-image messages use the same preview size as the draft, so an image no longer
   collapses back to a tiny tile when the message is sent. */
body[data-islands-ui] [data-message-attachments] ._4fDIfq_frame[data-variant="tile"] {
  width: 176px !important;
  min-width: 176px !important;
  height: 187px !important;
  min-height: 187px !important;
  box-sizing: border-box;
  border-radius: 18px;
}
`;

const ISL_PERMISSION_MENU_CSS = `/* Permission chooser: keep the 2x2 panel centred over its composer trigger.
   The host menu is already anchored to the trigger button, so anchor(center)
   tracks that button as its label changes or the window is resized. */
body[data-islands-ui] [data-menu-material]:not([style*='--dsh-model-anchor']):not(:has([class*='yDjupa_'])):has(> [role='presentation'] > div:nth-child(4):last-child) {
  left: calc(anchor(center) - 134px) !important;
  right: auto !important;
}
`;

const ISL_CAPTION_SURFACE_CSS = `/* Native Windows title bar · give Electron the colour the page actually shows.
   Glass paints the caption strip as the fill token (a translucent surface) over
   the accent-washed canvas. Chromium composites those layers into an opaque
   colour; Electron reads the probe's RGBA fill directly when it sets the native
   titleBarOverlay, so the window buttons ended up brighter than the strip.
   Resolve the same wash into an opaque token and use it for both surfaces.
   Classic has no wash and already uses the opaque surface token. */
body[data-islands-ui][data-islands-glass] {
  --isl-caption-fill: color-mix(in srgb,
    var(--isl-surface) 58%,
    color-mix(in srgb, var(--isl-accent) 15%, var(--isl-canvas)));
}
body[data-islands-ui]:not([data-islands-glass]) {
  --isl-caption-fill: var(--isl-surface);
}
body[data-islands-ui] [data-islands-part~='layout-frame']::before {
  --dsw-specific-sidebar-fill: var(--isl-caption-fill) !important;
  background-color: var(--isl-caption-fill) !important;
}
body[data-islands-ui] > span[style*="background-color: var(--dsw-specific-sidebar-fill)"] {
  --dsw-specific-sidebar-fill: var(--isl-caption-fill) !important;
  background-color: var(--isl-caption-fill) !important;
}
`;

const ISL_CREDIT_PANEL_CSS = `/* Credit balance popover: centre it horizontally on the WB balance button.
   The widget normally pins the 248px panel to the trigger's left edge. Bind the
   trigger as a CSS anchor so the panel follows its width and position. */
body[data-islands-ui] button.dsm-workbuddy-composer-credits-trigger {
  anchor-name: --isl-credit-trigger;
}

body[data-islands-ui] .dsm-workbuddy-composer-panel[role='dialog'] {
  position-anchor: --isl-credit-trigger;
  left: max(12px, calc(anchor(center) - 124px)) !important;
  right: auto !important;
}
`;

const ISL_COMPOSER_FIT_CSS = `/* Composer footer · keep the six island capsules in one quiet row.

   At the default 672px card width the host's 12px gaps and the extra gap around
   the zero-width activity seat make the trailing group wrap below + / permission.
   Tighten only this footer's spacing and icon-button padding, and remove the
   empty activity seat from the flex layout. Its slot selector is semantic, so
   real activity content still renders (and participates in flex layout). */
body[data-islands-ui] [data-composer-card] > div:has(.isl-mcTriggerWrap) {
  column-gap: 6px !important;
}

body[data-islands-ui] [data-composer-card] > div:has(.isl-mcTriggerWrap) > :first-child,
body[data-islands-ui] [data-composer-card] > div:has(.isl-mcTriggerWrap) > div:has(.isl-mcTriggerWrap),
body[data-islands-ui] [data-composer-card] > div:has(.isl-mcTriggerWrap) > div:has(.isl-mcTriggerWrap) > div:has(.isl-effortPillWrap) {
  gap: 6px !important;
}

body[data-islands-ui] [data-composer-card] > div:has(.isl-mcTriggerWrap) > div:has(.isl-mcTriggerWrap) > div:has(> [data-slot='conversation.input.activity']:empty) {
  display: none !important;
}

body[data-islands-ui] [data-composer-card] > div:has(.isl-mcTriggerWrap) > :first-child > button:first-of-type {
  min-width: 0 !important;
  padding-left: 7px !important;
  padding-right: 7px !important;
}

body[data-islands-ui] [data-composer-card] > div:has(.isl-mcTriggerWrap) > :first-child > div button {
  padding-left: 7px !important;
  padding-right: 7px !important;
}

body[data-islands-ui] [data-composer-card] .dsm-workbuddy-composer-credits-trigger {
  padding-left: 6px !important;
  padding-right: 6px !important;
}

/* The balance trigger also contains a dim "· 跟随全局" session-mode span.
   It is easy to miss at 12px, but still reserves roughly a third of the pill,
   leaving a conspicuous empty tail. Keep the compact composer capsule limited
   to the balance readout; the full session mode remains in the credits dialog. */
body[data-islands-ui] [data-composer-card] .dsm-workbuddy-composer-credits-mode {
  display: none !important;
}

body[data-islands-ui] [data-composer-card] .isl-effortPill {
  padding-left: 6px !important;
  padding-right: 3px !important;
}

body[data-islands-ui] [data-composer-card] .isl-mcTrigger {
  padding-left: 3px !important;
  padding-right: 3px !important;
}
`;

const ISL_MODEL_TRIGGER_GLASS_CSS = `/* Model trigger · join the same liquid-glass material as its three neighbours.

   IslandsModelCarousel seats its own .isl-mcTrigger button (aria-haspopup=dialog)
   in the model seat. The shared glass recipe targets the host model button,
   which is no longer rendered, so this trigger kept its flat fallback paint.
   Match the reasoning pill's wash and the shared glass edge/blur, only while
   the liquid-glass material is active. Classic material is handled below. */

body[data-islands-ui][data-islands-glass] [data-composer-card] button.isl-mcTrigger {
  border: 0 !important;
  background-color: transparent !important;
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 9%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 16%, #e9edf5) 100%) !important;
  -webkit-backdrop-filter: blur(16px) saturate(150%) !important;
  backdrop-filter: blur(16px) saturate(150%) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.92),
    inset 0 0 0 1px rgba(255, 255, 255, 0.55),
    inset 0 -7px 11px -10px rgba(17, 24, 39, 0.20),
    0 1px 2px -1px rgba(17, 24, 39, 0.10) !important;
  transition: background-image 0.14s ease, box-shadow 0.14s ease, color 0.14s ease !important;
}

body[data-islands-ui][data-islands-glass] [data-composer-card] button.isl-mcTrigger:hover,
body[data-islands-ui][data-islands-glass] [data-composer-card] button.isl-mcTrigger[aria-expanded='true'] {
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 9%, #ffffff) 0%, color-mix(in srgb, var(--isl-accent) 18%, #e4e9f4) 100%) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.96),
    inset 0 0 0 1px rgba(255, 255, 255, 0.62),
    inset 0 -7px 11px -10px rgba(17, 24, 39, 0.24),
    0 2px 5px -2px rgba(17, 24, 39, 0.16) !important;
}

body[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-composer-card] button.isl-mcTrigger {
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 17%, rgba(255, 255, 255, 0.16)) 0%, color-mix(in srgb, var(--isl-accent) 28%, rgba(255, 255, 255, 0.04)) 100%) !important;
  -webkit-backdrop-filter: blur(18px) saturate(140%) !important;
  backdrop-filter: blur(18px) saturate(140%) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    inset 0 0 0 1px rgba(255, 255, 255, 0.11),
    inset 0 -8px 12px -10px rgba(0, 0, 0, 0.55),
    0 1px 2px -1px rgba(0, 0, 0, 0.52) !important;
}

body[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-composer-card] button.isl-mcTrigger:hover,
body[data-islands-ui][data-islands-glass][data-ds-dark-theme] [data-composer-card] button.isl-mcTrigger[aria-expanded='true'] {
  background-image: linear-gradient(180deg, color-mix(in srgb, var(--isl-accent) 18%, rgba(255, 255, 255, 0.20)) 0%, color-mix(in srgb, var(--isl-accent) 32%, rgba(255, 255, 255, 0.05)) 100%) !important;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.22),
    inset 0 0 0 1px rgba(255, 255, 255, 0.16),
    inset 0 -8px 12px -10px rgba(0, 0, 0, 0.58),
    0 2px 6px -2px rgba(0, 0, 0, 0.58) !important;
}

/* Classic material: keep the model chip on the same flat tinted recipe as
   the other composer chips when liquid glass is switched off. */
body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button.isl-mcTrigger {
  border: 0 !important;
  background-image: none !important;
  background-color: color-mix(in srgb, var(--isl-accent) 9%, var(--isl-surface)) !important;
  -webkit-backdrop-filter: none !important;
  backdrop-filter: none !important;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 8%, transparent) !important;
  transition: background-color 0.14s ease, box-shadow 0.14s ease, color 0.14s ease !important;
}

body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button.isl-mcTrigger:hover,
body[data-islands-ui]:not([data-islands-glass]) [data-composer-card] button.isl-mcTrigger[aria-expanded='true'] {
  background-color: color-mix(in srgb, var(--isl-accent) 15%, var(--isl-surface)) !important;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 16%, transparent) !important;
}

body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button.isl-mcTrigger {
  background-color: color-mix(in srgb, var(--isl-accent) 18%, var(--isl-surface)) !important;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 22%, transparent) !important;
}

body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button.isl-mcTrigger:hover,
body[data-islands-ui]:not([data-islands-glass])[data-ds-dark-theme] [data-composer-card] button.isl-mcTrigger[aria-expanded='true'] {
  background-color: color-mix(in srgb, var(--isl-accent) 26%, var(--isl-surface)) !important;
  box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--isl-accent) 32%, transparent) !important;
}

/* Keep the model name in the same quiet grey ink as the reasoning pill in
   every state. The native model pill darkened on hover and when active; its
   replacement inherited that on hover/focus, then jumped to a darker night ink
   when opened. State changes now happen on the glass itself, not the letters. */
body[data-islands-ui] [data-composer-card] button.isl-mcTrigger {
  color: color-mix(in srgb, var(--dsw-alias-label-secondary) 58%, var(--dsw-alias-label-caption)) !important;
}

body[data-islands-ui][data-ds-dark-theme] [data-composer-card] button.isl-mcTrigger {
  color: color-mix(in srgb, var(--dsw-alias-label-primary) 82%, transparent) !important;
}
`;

const ISL_SLASH_MENU_CSS = `/* Slash-command suggestions open above the composer, directly across the
   welcome activity card. Clear that card only while the menu exists: it keeps
   its measured layout, so the composer stays put, and returns when the menu
   closes. */
body[data-islands-ui]:has([data-trigger-menu]) .isl-activity[data-isl-activity="1"] {
  visibility: hidden !important;
  opacity: 0 !important;
  pointer-events: none !important;
}
`;

const ISL_STATUS_POPOVER_CSS = `/* Center the session-stats and token-usage popovers on their own triggers.
   The host panels are 300px wide and already reference their trigger through
   position-anchor, so anchor(center) follows whichever pill opened the panel. */
body[data-islands-ui] .-nJfIa_panel[role="dialog"][aria-label="会话统计"],
body[data-islands-ui] .-nJfIa_panel[role="dialog"][aria-label="Token 用量"] {
  left: clamp(12px, calc(anchor(center) - 150px), calc(100vw - 312px)) !important;
  right: auto !important;
}
`;

    /* ───────────────────────────────────────────────────────────────────────
       Model wheel · a sliding replacement for conversation.input.model
       A single horizontal deck spans every provider the host advertises.
       Drag, wheel, fling-free snap, arrows, and keyboard all move the same
       focus. Applying is explicit: browsing past a card never changes the
       running model until the reader clicks the centre card or the apply pill.
       Host state remains owned by modelDirectories; this component keeps only
       open/position/busy view state.
       ─────────────────────────────────────────────────────────────────────── */
    const ISL_MC_COPY = Object.freeze({
      zh: Object.freeze({
        eyebrow: 'MODEL WHEEL',
        title: '选择模型',
        hint: '滚轮 · 拖动 · 方向键',
        close: '关闭',
        previous: '上一个模型',
        next: '下一个模型',
        list: '可选模型',
        choose: '切换到此模型',
        using: '当前正在使用',
        busy: '正在切换…',
        current: '当前模型',
        loading: '正在加载模型…',
        empty: '暂时没有可选的模型',
        failed: '切换失败，请稍后重试',
        model: '模型',
        drag: '左右滑动卡片',
      }),
      en: Object.freeze({
        eyebrow: 'MODEL WHEEL',
        title: 'Choose a model',
        hint: 'WHEEL · DRAG · ARROWS',
        close: 'Close',
        previous: 'Previous model',
        next: 'Next model',
        list: 'Available models',
        choose: 'Switch to this model',
        using: 'Currently in use',
        busy: 'Switching…',
        current: 'Current model',
        loading: 'Loading models…',
        empty: 'No models are available right now',
        failed: 'Could not switch models. Please try again.',
        model: 'Model',
        drag: 'Swipe the cards left or right',
      }),
    });

    const ISL_MC_PALETTE = Object.freeze({
      'deepseek-account': Object.freeze({ accent: '#4478e8', tint: '#edf4ff', glow: 'rgba(68, 120, 232, 0.30)' }),
      workbuddy: Object.freeze({ accent: '#e38062', tint: '#fff3ea', glow: 'rgba(227, 128, 98, 0.32)' }),
      'workbuddy-global': Object.freeze({ accent: '#7d6be0', tint: '#f2efff', glow: 'rgba(125, 107, 224, 0.29)' }),
      'modlens-deepseek-account': Object.freeze({ accent: '#d45f8d', tint: '#fff0f6', glow: 'rgba(212, 95, 141, 0.28)' }),
      'our-free-model': Object.freeze({ accent: '#249d81', tint: '#eaf9f3', glow: 'rgba(36, 157, 129, 0.28)' }),
      default: Object.freeze({ accent: '#6f7c98', tint: '#eff2f8', glow: 'rgba(111, 124, 152, 0.27)' }),
    });

    const ISL_MC_PROVIDERS = Object.freeze({
      'deepseek-account': 'DEEPSEEK ACCOUNT',
      workbuddy: 'WORKBUDDY',
      'workbuddy-global': 'WORKBUDDY GLOBAL',
      'modlens-deepseek-account': 'MODLENS VISION',
      'our-free-model': 'OPEN MODEL COLLECTION',
    });

    function islMcPalette(provider) {
      return ISL_MC_PALETTE[String(provider ?? '')] ?? ISL_MC_PALETTE.default;
    }

    function islMcProvider(entry) {
      const id = String(entry?.group?.id ?? '');
      return ISL_MC_PROVIDERS[id] ?? String(entry?.group?.name ?? 'MODELS').toUpperCase();
    }

    function islMcSplitName(raw) {
      const value = String(raw ?? '').trim();
      const priced = value.match(/\s*·\s*(x[0-9.]+)\s*$/iu);
      if (priced === null) return { name: value, price: '' };
      return { name: value.slice(0, priced.index).trim(), price: String(priced[1]) };
    }

    function islMcTitleSize(name) {
      const n = String(name).length;
      if (n <= 9) return 17.5;
      if (n <= 13) return 15.5;
      if (n <= 17) return 13.5;
      if (n <= 21) return 12.5;
      return 11.5;
    }

    function islMcPad(number) {
      return String(Math.max(0, Math.floor(number))).padStart(2, '0');
    }

    function IslMcGlyph({ size = 16 }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true, focusable: 'false' },
        h('path', {
          d: 'M10 1.5 12.2 7.8 18.5 10 12.2 12.2 10 18.5 7.8 12.2 1.5 10 7.8 7.8Z',
          fill: 'currentColor',
        }),
        h('circle', { cx: 15.4, cy: 4.6, r: 1.25, fill: 'currentColor', opacity: 0.55 }),
      );
    }

    function IslMcChevron({ direction = 'right', size = 18 }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 20 20', fill: 'none', 'aria-hidden': true, focusable: 'false' },
        h('path', {
          d: direction === 'left' ? 'M12.3 4.1 6.4 10l5.9 5.9' : 'M7.7 4.1 13.6 10l-5.9 5.9',
          stroke: 'currentColor',
          strokeWidth: 1.8,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      );
    }

    function IslMcCheckGlyph({ size = 13 }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true, focusable: 'false' },
        h('path', {
          d: 'm3.2 8.3 3.1 3.1 6.5-6.6',
          stroke: 'currentColor',
          strokeWidth: 1.7,
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
        }),
      );
    }

    function IslandsModelCarousel({ sessionId, locked }) {
      const activeLocale = useLocale() ?? 'en';
      const copy = String(activeLocale).toLowerCase().startsWith('zh') ? ISL_MC_COPY.zh : ISL_MC_COPY.en;
      const directory = React.useMemo(() => {
        try {
          return modelDirectories !== undefined && sessionId !== undefined
            ? modelDirectories.directoryFor(sessionId)
            : null;
        } catch {
          return null;
        }
      }, [sessionId]);
      const subscribe = React.useCallback(
        (listener) => (directory === null ? () => {} : directory.store.subscribe(listener)),
        [directory],
      );
      const getSnapshot = React.useCallback(
        () => (directory === null ? EMPTY_MENU_STATE : directory.store.getSnapshot()),
        [directory],
      );
      const state = React.useSyncExternalStore(subscribe, getSnapshot);
      const [open, setOpen] = React.useState(false);
      const [position, setPosition] = React.useState(null);
      const [pos, setPos] = React.useState(0);
      const [focus, setFocus] = React.useState(0);
      const [dragging, setDragging] = React.useState(false);
      const [busy, setBusy] = React.useState(false);
      const [error, setError] = React.useState('');
      const rootRef = React.useRef(null);
      const triggerRef = React.useRef(null);
      const panelRef = React.useRef(null);
      const viewportRef = React.useRef(null);
      const posRef = React.useRef(0);
      const focusRef = React.useRef(0);
      const dragRef = React.useRef(null);
      // A drag ends with a browser-generated click on whichever card is under
      // the pointer at release. Keep that click from applying a model; a fresh
      // pointerdown clears the guard, so a normal click or tap works at once.
      const suppressClickUntilRef = React.useRef(0);
      const busyRef = React.useRef(false);
      const modelsLenRef = React.useRef(0);

      React.useEffect(() => {
        if (directory === null) return undefined;
        let live = true;
        Promise.resolve()
          .then(() => directory.load())
          .catch(() => {});
        return () => {
          live = false;
        };
      }, [directory]);

      const groups = Array.isArray(state.groups) ? state.groups : [];
      const models = [];
      for (const group of groups) {
        const entries = Array.isArray(group?.models) ? group.models : [];
        for (const model of entries) {
          models.push({ index: models.length, group, model });
        }
      }
      const current = state.current ?? null;
      const currentEntry =
        current === null
          ? undefined
          : models.find((entry) => entry.group.id === current.provider && entry.model.id === current.model);
      const currentName =
        currentEntry !== undefined
          ? islMcSplitName(currentEntry.model.name ?? currentEntry.model.id).name
          : current !== null
            ? islMcSplitName(current.model).name
            : '';
      const currentProvider = currentEntry !== undefined ? islMcProvider(currentEntry) : String(current?.provider ?? '').toUpperCase();
      const currentPalette = islMcPalette(current?.provider);
      const ready = current !== null && models.length > 0;
      const focused = models.length === 0 ? null : models[Math.max(0, Math.min(models.length - 1, focus))];
      const sameCurrent =
        focused !== null &&
        current !== null &&
        focused.group.id === current.provider &&
        focused.model.id === current.model;
      const focusedName =
        focused === null ? '' : islMcSplitName(focused.model.name ?? focused.model.id).name;
      modelsLenRef.current = models.length;
      busyRef.current = busy;

      const measure = React.useCallback(() => {
        const rect = triggerRef.current?.getBoundingClientRect();
        if (rect === undefined) return;
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const width = Math.min(360, viewportWidth - 24);
        const idealLeft = rect.left + rect.width / 2 - width / 2;
        const left = Math.max(12, Math.min(viewportWidth - width - 12, idealLeft));
        const bottom = Math.max(12, viewportHeight - rect.top + 9);
        setPosition({
          left: Math.round(left),
          bottom: Math.round(bottom),
          width: Math.max(240, Math.round(width)),
        });
      }, []);

      const moveTo = (index) => {
        if (busyRef.current || modelsLenRef.current === 0) return;
        const next = Math.max(0, Math.min(modelsLenRef.current - 1, index));
        posRef.current = next;
        focusRef.current = next;
        setFocus(next);
        setPos(next);
      };

      const close = (refocus) => {
        if (dragRef.current !== null) {
          dragRef.current = null;
          setDragging(false);
        }
        setOpen(false);
        setError('');
        if (refocus === true) {
          try {
            triggerRef.current?.focus?.({ preventScroll: true });
          } catch {
            triggerRef.current?.focus?.();
          }
        }
      };

      const openMenu = () => {
        if (locked === true || busyRef.current || directory === null || modelsLenRef.current === 0) return;
        measure();
        let index = 0;
        if (current !== null) {
          const found = models.findIndex(
            (entry) => entry.group.id === current.provider && entry.model.id === current.model,
          );
          if (found >= 0) index = found;
        }
        posRef.current = index;
        focusRef.current = index;
        setPos(index);
        setFocus(index);
        setError('');
        setOpen(true);
      };

      const commit = () => {
        if (busyRef.current || directory === null) return;
        const number = Math.max(0, Math.min(modelsLenRef.current - 1, focusRef.current));
        const target = models.length === 0 ? null : models[number];
        if (target === null) return;
        if (
          current !== null &&
          target.group.id === current.provider &&
          target.model.id === current.model
        ) {
          close(true);
          return;
        }
        busyRef.current = true;
        setBusy(true);
        setError('');
        Promise.resolve()
          .then(() => directory.select({ provider: target.group.id, model: target.model.id }))
          .then((result) => {
            busyRef.current = false;
            setBusy(false);
            if (result?.ok === true) {
              close(true);
            } else {
              setError(result?.error?.message ?? copy.failed);
            }
          })
          .catch((problem) => {
            busyRef.current = false;
            setBusy(false);
            setError(String(problem?.message ?? problem));
          });
      };

      React.useEffect(() => {
        if (!open) return undefined;
        const onResize = () => measure();
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
      }, [open, measure]);

      React.useEffect(() => {
        if (!open) return undefined;
        const frame = window.requestAnimationFrame(() => {
          try {
            panelRef.current?.focus?.({ preventScroll: true });
          } catch {
            /* the dialog can still be driven by its buttons */
          }
        });
        return () => window.cancelAnimationFrame(frame);
      }, [open]);

      React.useEffect(() => {
        if (!open) return undefined;
        const onDown = (event) => {
          if (rootRef.current?.contains(event.target) === true) return;
          if (panelRef.current?.contains(event.target) === true) return;
          close(false);
        };
        const onKey = (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          close(true);
        };
        document.addEventListener('mousedown', onDown, true);
        document.addEventListener('keydown', onKey, true);
        return () => {
          document.removeEventListener('mousedown', onDown, true);
          document.removeEventListener('keydown', onKey, true);
        };
      }, [open]);

      React.useEffect(() => {
        if (!open) return undefined;
        const element = viewportRef.current;
        if (element === null) return undefined;
        let accumulated = 0;
        let lastTime = 0;
        const onWheel = (event) => {
          if (busyRef.current || dragRef.current !== null) return;
          const vertical = Math.abs(event.deltaY);
          const horizontal = Math.abs(event.deltaX);
          const dominant = horizontal > vertical ? event.deltaX : event.deltaY;
          if (Math.abs(dominant) < 0.01) return;
          event.preventDefault();
          let delta = dominant;
          if (event.deltaMode === 1) delta *= 16;
          else if (event.deltaMode === 2) delta *= window.innerHeight;
          const now = performance.now();
          if (now - lastTime > 220) accumulated = 0;
          lastTime = now;
          accumulated += delta;
          const threshold = 22;
          if (Math.abs(accumulated) < threshold) return;
          const direction = accumulated > 0 ? 1 : -1;
          accumulated = 0;
          const length = modelsLenRef.current;
          if (length === 0) return;
          const next = Math.max(0, Math.min(length - 1, focusRef.current + direction));
          if (next === focusRef.current) return;
          posRef.current = next;
          focusRef.current = next;
          setFocus(next);
          setPos(next);
        };
        element.addEventListener('wheel', onWheel, { passive: false });
        return () => element.removeEventListener('wheel', onWheel);
      }, [open]);

      const onPointerDown = (event) => {
        if (busyRef.current || modelsLenRef.current === 0) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        dragRef.current = {
          id: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          startPos: posRef.current,
          moved: false,
          captured: false,
        };
        suppressClickUntilRef.current = 0;
        setDragging(true);
      };

      const onPointerMove = (event) => {
        const drag = dragRef.current;
        if (drag === null || drag.id !== event.pointerId) return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved) {
          if (Math.abs(dx) < 5) return;
          if (Math.abs(dy) > Math.abs(dx) * 1.15) return;
          drag.moved = true;
          suppressClickUntilRef.current = Date.now() + 520;
          // Capture only once this is a real drag. Capturing on pointerdown
          // retargets the click to the viewport, so tapping a shoulder card
          // would focus its button without running its click action.
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.captured = true;
          } catch {
            /* synthetic pointers may not own a capture target */
          }
        }
        const raw = drag.startPos - dx / 96;
        const upper = modelsLenRef.current - 1;
        const nextPos = Math.max(-0.44, Math.min(upper + 0.44, raw));
        const nearest = Math.max(0, Math.min(upper, Math.round(nextPos)));
        posRef.current = nextPos;
        if (nearest !== focusRef.current) {
          focusRef.current = nearest;
          setFocus(nearest);
        }
        setPos(nextPos);
      };

      const finishPointer = (event, cancelled) => {
        const drag = dragRef.current;
        if (drag === null || drag.id !== event.pointerId) return;
        dragRef.current = null;
        if (drag.captured) {
          try {
            event.currentTarget.releasePointerCapture(event.pointerId);
          } catch {
            /* the pointer may already have released its capture */
          }
        }
        setDragging(false);
        if (drag.moved) {
          const upper = modelsLenRef.current - 1;
          const next = Math.max(0, Math.min(upper, Math.round(posRef.current)));
          posRef.current = next;
          focusRef.current = next;
          setFocus(next);
          setPos(next);
          window.requestAnimationFrame(() => {
            try {
              document.getElementById('isl-mc-card-' + next)?.focus({ preventScroll: true });
            } catch {
              /* the listbox still exposes the focused option through aria-activedescendant */
            }
          });
        } else {
          suppressClickUntilRef.current = 0;
        }
        void cancelled;
      };

      const onCardClick = (event, index) => {
        if (Date.now() < suppressClickUntilRef.current) {
          suppressClickUntilRef.current = 0;
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (busyRef.current) return;
        if (index === focusRef.current) {
          commit();
        } else {
          moveTo(index);
        }
      };

      const onPanelKey = (event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          moveTo(focusRef.current - 1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          moveTo(focusRef.current + 1);
        } else if (event.key === 'Home') {
          event.preventDefault();
          moveTo(0);
        } else if (event.key === 'End') {
          event.preventDefault();
          moveTo(modelsLenRef.current - 1);
        } else if (
          (event.key === 'Enter' || event.key === ' ') &&
          (event.target === panelRef.current || event.target?.classList?.contains('isl-mcCard') === true)
        ) {
          event.preventDefault();
          commit();
        }
      };

      const triggerLabel = ready ? currentName : copy.loading;
      const trigger = h(
        'button',
        {
          ref: triggerRef,
          type: 'button',
          className: 'isl-mcTrigger',
          'aria-haspopup': 'dialog',
          'aria-expanded': open,
          'aria-controls': open ? 'isl-mc-panel' : undefined,
          'aria-label': ready ? copy.model + ': ' + currentName : copy.loading,
          'aria-busy': busy ? 'true' : undefined,
          title: ready ? currentName + ' · ' + currentProvider : copy.loading,
          disabled: locked === true || busy || !ready,
          onClick: () => (open ? close(true) : openMenu()),
        },
        h(
          'span',
          {
            className: 'isl-mcTriggerGlyph',
            'aria-hidden': true,
            style: { '--mc-accent': currentPalette.accent, '--mc-glow': currentPalette.glow },
          },
          busy ? h('span', { className: 'isl-mcSpinner' }) : h(IslMcGlyph, { size: 12 }),
        ),
        h('span', { className: 'isl-mcTriggerLabel' }, triggerLabel),
        h(
          'span',
          { className: 'isl-mcTriggerChevron' + (open ? ' is-open' : ''), 'aria-hidden': true },
          h(IslMcChevron, { direction: 'right', size: 11 }),
        ),
      );

      let panel = null;
      if (open && position !== null && directory !== null) {
        const cards = [];
        for (const entry of models) {
          const offset = entry.index - pos;
          const distance = Math.abs(offset);
          // Keep one invisible card beyond either shoulder mounted so that it
          // enters and leaves with a real transition instead of popping in.
          if (distance > 2.05) continue;
          const palette = islMcPalette(entry.group.id);
          const parts = islMcSplitName(entry.model.name ?? entry.model.id);
          const badgeText =
            entry.model.badge === undefined ? '' : readLocalized(entry.model.badge.text, activeLocale);
          const badgeTone = String(entry.model.badge?.tone ?? 'info').replace(/[^a-z]/g, '') || 'info';
          const isFocused = entry.index === focus;
          const isCurrent = current !== null && entry.group.id === current.provider && entry.model.id === current.model;
          const modelId = String(entry.model.id ?? '');
          const titleSize = islMcTitleSize(parts.name);
          const description =
            parts.name +
            ', ' +
            entry.group.name +
            (badgeText === '' ? '' : ', ' + badgeText) +
            (parts.price === '' ? '' : ', ' + parts.price) +
            (isCurrent ? ', ' + copy.current : '');
          // Pocket deck: a flat, collision-free track. The 140px hero shrinks
          // linearly by 32% of its width per slot. The 123.6px travel is wider
          // than half of any adjacent pair, so a gap remains not only at rest
          // but also at every fractional position during drag and snap.
          const trackShift = offset * 123.6;
          const sideDrop = Math.min(distance, 1) * 1.2;
          const scale = Math.max(0.16, 1 - distance * 0.32);
          const transform =
            'translate3d(calc(-50% ' +
            (trackShift < 0 ? '- ' : '+ ') +
            Math.abs(trackShift).toFixed(3) +
            'px), calc(-50% + ' +
            sideDrop.toFixed(2) +
            'px), 0) scale(' +
            scale.toFixed(4) +
            ')';
          // The next card is waiting at zero opacity two slots away and fades
          // up as it approaches the shoulder. Cards beyond it are not painted.
          const opacity =
            distance <= 1
              ? 1 - distance * 0.08
              : Math.max(0, (1 - (distance - 1) / 0.85) * 0.92);
          const cardStyle = {
            '--mc-accent': palette.accent,
            '--mc-tint': palette.tint,
            '--mc-glow': palette.glow,
            transform,
            opacity,
            zIndex: Math.max(0, Math.round(140 - distance * 12)),
            pointerEvents: distance > 1.9 ? 'none' : 'auto',
          };
          const showTopPrice = badgeText === '' && parts.price !== '';
          const showBottomPrice = badgeText !== '' && parts.price !== '';
          const priceNode = (price) =>
            h(
              'span',
              { className: 'isl-mcPrice' + (/^x0+(?:\.0+)?$/iu.test(price) ? ' is-free' : '') },
              price.toUpperCase(),
            );
          cards.push(
            h(
              'button',
              {
                key: entry.group.id + '::' + entry.model.id,
                id: 'isl-mc-card-' + entry.index,
                type: 'button',
                role: 'option',
                className: 'isl-mcCard' + (isFocused ? ' is-focus' : '') + (isCurrent ? ' is-current' : ''),
                'aria-selected': isFocused,
                'aria-label': description,
                'data-focus': isFocused ? 'true' : 'false',
                'data-current': isCurrent ? 'true' : 'false',
                'data-provider': entry.group.id,
                tabIndex: isFocused ? 0 : -1,
                style: cardStyle,
                onClick: (event) => onCardClick(event, entry.index),
              },
              h(
                'span',
                { className: 'isl-mcCardTop' },
                h('span', { className: 'isl-mcCardMark', 'aria-hidden': true }, h(IslMcGlyph, { size: 12 })),
                h('span', { className: 'isl-mcCardProvider' }, islMcProvider(entry)),
                badgeText === ''
                  ? null
                  : h('span', { className: 'isl-mcBadge', 'data-tone': badgeTone }, badgeText),
                showTopPrice ? priceNode(parts.price) : null,
              ),
              h(
                'span',
                { className: 'isl-mcCardBody' },
                h(
                  'span',
                  {
                    className: 'isl-mcCardName',
                    style: { fontSize: String(titleSize) + 'px', lineHeight: String(Math.round(titleSize * 1.19)) + 'px' },
                  },
                  parts.name,
                ),
              ),
              h(
                'span',
                { className: 'isl-mcCardBottom' },
                h('span', { className: 'isl-mcCardId', title: modelId }, modelId),
                showBottomPrice ? priceNode(parts.price) : null,
              ),
            ),
          );
        }

        const leftDisabled = busy || focus <= 0;
        const rightDisabled = busy || focus >= models.length - 1;
        const content =
          models.length === 0
            ? h(
                'div',
                { className: 'isl-mcEmpty' },
                h('span', { className: 'isl-mcSpinner is-ink', 'aria-hidden': true }),
                h('span', null, state.status === 'loading' ? copy.loading : copy.empty),
              )
            : h(
                React.Fragment,
                null,
                h(
                  'div',
                  { className: 'isl-mcCarousel' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'isl-mcArrow is-left',
                      'aria-label': copy.previous,
                      disabled: leftDisabled,
                      onClick: () => moveTo(focusRef.current - 1),
                    },
                    h(IslMcChevron, { direction: 'left', size: 16 }),
                  ),
                  h(
                    'div',
                    {
                      ref: viewportRef,
                      className:
                        'isl-mcViewport' + (dragging ? ' is-dragging' : '') + (busy ? ' is-busy' : ''),
                      role: 'listbox',
                      'aria-label': copy.list,
                      'aria-orientation': 'horizontal',
                      'aria-activedescendant': focused === null ? undefined : 'isl-mc-card-' + focused.index,
                      onPointerDown,
                      onPointerMove,
                      onPointerUp: (event) => finishPointer(event, false),
                      onPointerCancel: (event) => finishPointer(event, true),
                    },
                    h('div', { className: 'isl-mcStage' }, cards),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'isl-mcArrow is-right',
                      'aria-label': copy.next,
                      disabled: rightDisabled,
                      onClick: () => moveTo(focusRef.current + 1),
                    },
                    h(IslMcChevron, { direction: 'right', size: 16 }),
                  ),
                ),
                h(
                  'div',
                  { className: 'isl-mcDial', 'aria-hidden': true },
                  h('div', {
                    className: 'isl-mcDialTicks',
                    style: { backgroundPositionX: (-pos * 9).toFixed(2) + 'px' },
                  }),
                  h('div', {
                    className: 'isl-mcDialMajor',
                    style: { backgroundPositionX: (-pos * 45).toFixed(2) + 'px' },
                  }),
                  h('span', { className: 'isl-mcDialNeedle' }),
                  h('span', { className: 'isl-mcDialIndex' }, islMcPad(focus + 1)),
                ),
                error === ''
                  ? null
                  : h('div', { className: 'isl-mcError', role: 'alert' }, error),
                h(
                  'div',
                  { className: 'isl-mcFoot' },
                  h(
                    'div',
                    { className: 'isl-mcNow' },
                    h('span', {
                      className: 'isl-mcNowDot',
                      'aria-hidden': true,
                      style: { background: currentPalette.accent },
                    }),
                    h(
                      'div',
                      { className: 'isl-mcNowText' },
                      h('span', { className: 'isl-mcNowLabel' }, copy.current),
                      h('span', { className: 'isl-mcNowName', title: currentName }, currentName),
                    ),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className:
                        'isl-mcApply' + (sameCurrent ? ' is-current' : '') + (busy ? ' is-busy' : ''),
                      disabled: busy || sameCurrent,
                      onClick: commit,
                    },
                    busy
                      ? h('span', { className: 'isl-mcSpinner', 'aria-hidden': true })
                      : sameCurrent
                        ? h(IslMcCheckGlyph, { size: 13 })
                        : h(IslMcGlyph, { size: 13 }),
                    h('span', null, busy ? copy.busy : sameCurrent ? copy.using : copy.choose),
                    busy || sameCurrent ? null : h(IslMcChevron, { direction: 'right', size: 14 }),
                  ),
                ),
              );

        panel = ReactDOM.createPortal(
          h(
            'div',
            {
              ref: panelRef,
              id: 'isl-mc-panel',
              className: 'isl-mcPanel',
              role: 'dialog',
              'aria-modal': 'false',
              'aria-label': copy.title,
              tabIndex: -1,
              style: { left: position.left, bottom: position.bottom, width: position.width },
              onKeyDown: onPanelKey,
              'data-current-name': focusedName,
            },
            h(
              'div',
              { className: 'isl-mcHead' },
              h(
                'div',
                { className: 'isl-mcHeading' },
                h(
                  'span',
                  { className: 'isl-mcEyebrow' },
                  h('span', { className: 'isl-mcPulse', 'aria-hidden': true }),
                  copy.eyebrow,
                ),
                h(
                  'div',
                  { className: 'isl-mcTitleRow' },
                  h('h2', { className: 'isl-mcTitle' }, copy.title),
                  models.length === 0
                    ? null
                    : h(
                        'span',
                        { className: 'isl-mcCount', 'aria-hidden': true },
                        islMcPad(focus + 1),
                        h('span', { className: 'isl-mcCountSlash' }, ' / ' + islMcPad(models.length)),
                      ),
                ),
              ),
              h(
                'div',
                { className: 'isl-mcHeadRight' },
                h('span', { className: 'isl-mcHint' }, copy.hint),
              ),
            ),
            content,
          ),
          document.body,
        );
      }

      return h('div', { className: 'isl-mcTriggerWrap', ref: rootRef }, trigger, panel);
    }

    /* 修道五境 · card art: 03 聚气(green) · 08 灵泉(blue) · 09 金珠(yellow)
       · 31 坐忘(purple, 元婴仙姿十相) · 20 周天(red, 灵纹二十式).
       Inner artwork is copied verbatim from the selected source SVG; every stroke/
       fill reads currentColor, so each card tints its own glyph. Decorative only:
       the parent option already announces the realm, ordinal and colour. */
    const ISL_RW_ART = Object.freeze({
      qi: Object.freeze({ no: '03', name: '聚气', slug: 'juqi', svg: '<g fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="60" cy="60" r="18" opacity=".32" stroke-width="4.5"/><circle cx="60" cy="60" r="9" fill="currentColor" stroke="none"/><g><path d="M104 54 C96 46 86 46 77 53"/><path d="M86 44 L75 53 L87 60"/></g><g transform="rotate(120 60 60)"><path d="M104 54 C96 46 86 46 77 53"/><path d="M86 44 L75 53 L87 60"/></g><g transform="rotate(240 60 60)"><path d="M104 54 C96 46 86 46 77 53"/><path d="M86 44 L75 53 L87 60"/></g></g>' }),
      foundation: Object.freeze({ no: '08', name: '灵泉', slug: 'lingquan', svg: '<g fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="60" cy="79" rx="46" ry="21" fill="currentColor" fill-opacity=".10"/><ellipse cx="60" cy="79" rx="28" ry="11" opacity=".62" stroke-width="5"/><path d="M60 19 C53 30 45 40 45 49 C45 58 52 65 60 65 C68 65 75 58 75 49 C75 40 67 30 60 19 Z" fill="currentColor" fill-opacity=".22"/><path d="M53 49 Q53 55 58 57" stroke-width="4" opacity=".55"/></g>' }),
      core: Object.freeze({ no: '09', name: '金珠', slug: 'jinzhu', svg: '<g fill="none" stroke="currentColor" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="60" cy="60" r="44" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-dasharray=".1 12" opacity=".58"/><circle cx="60" cy="60" r="30" fill="currentColor" fill-opacity=".13"/><circle cx="60" cy="60" r="14" fill="currentColor" stroke="none"/><path d="M43 48 C48 40 57 36 66 36" stroke-width="4.5" opacity=".62"/></g>' }),
      soul: Object.freeze({ no: '31', name: '坐忘', slug: 'zuo_wang', svg: "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"4.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"> <circle cx=\"60\" cy=\"55\" r=\"46\" fill=\"currentColor\" fill-opacity=\".045\" stroke=\"none\"/> <circle cx=\"60\" cy=\"55\" r=\"46\" stroke-width=\"2.8\" opacity=\".2\"/> <circle cx=\"60\" cy=\"55\" r=\"41\" stroke-width=\"1.8\" opacity=\".34\" stroke-dasharray=\"12 7\"/> <path d=\"M23 30 C24.5 36 27 38.5 33 40 C27 41.5 24.5 44 23 50 C21.5 44 19 41.5 13 40 C19 38.5 21.5 36 23 30 Z\" fill=\"currentColor\" stroke=\"none\" opacity=\".55\"/> <path d=\"M98 25 C99.2 30 101 32 106 33 C101 34.2 99.2 36 98 41 C96.8 36 95 34.2 90 33 C95 32 96.8 30 98 25 Z\" fill=\"currentColor\" stroke=\"none\" opacity=\".48\"/> <!-- high bun with jade hairpin --> <path d=\"M55 30 C49 25 51 16 60 9 C61 16 68 18 69 25 C70 29 65 32 62 31 Z\" fill=\"currentColor\" fill-opacity=\".88\" stroke-width=\"3.6\"/> <path d=\"M48 20 L73 16\" stroke-width=\"2.8\" opacity=\".85\"/> <circle cx=\"47\" cy=\"20.2\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/> <circle cx=\"74\" cy=\"15.8\" r=\"2\" fill=\"currentColor\" stroke=\"none\"/> <!-- face and centre-parted hair --> <ellipse cx=\"60\" cy=\"39\" rx=\"12.4\" ry=\"13.2\" fill=\"currentColor\" fill-opacity=\".085\" stroke-width=\"4.2\"/> <path d=\"M47.8 42 C46 31 51 24.5 60 24.5 C69 24.5 74 31 72.2 42 C70.3 35.5 66 31.3 60 30 C54 31.3 49.7 35.5 47.8 42 Z\" fill=\"currentColor\" fill-opacity=\".9\" stroke=\"none\"/> <path d=\"M48.3 35 C45.8 41 46.2 47 49.2 51.2 C47.3 46.5 48.2 41 50.6 36.2 Z\" fill=\"currentColor\" stroke=\"none\" opacity=\".86\"/> <path d=\"M71.7 35 C74.2 41 73.8 47 70.8 51.2 C72.7 46.5 71.8 41 69.4 36.2 Z\" fill=\"currentColor\" stroke=\"none\" opacity=\".86\"/> <path d=\"M52.2 39 Q54.6 41.3 57 39 M63 39 Q65.4 41.3 67.8 39\" stroke-width=\"2.2\" opacity=\".8\"/> <path d=\"M60 32 C61 33.5 60.8 34.8 60 35.6 C59.2 34.8 59 33.5 60 32 Z\" fill=\"currentColor\" stroke=\"none\" opacity=\".68\"/> <path d=\"M58.9 44.3 Q60 45.3 61.1 44.3\" stroke-width=\"1.7\" opacity=\".58\"/> <!-- crossed collar and upper robe --> <path d=\"M55.5 51 V55 M64.5 51 V55\" stroke-width=\"3.4\" opacity=\".72\"/> <path d=\"M52 54 C49 59 49 66 52 72 L68 72 C71 66 71 59 68 54 C64 58 56 58 52 54 Z\" fill=\"currentColor\" fill-opacity=\".17\" stroke-width=\"4.1\"/> <path d=\"M54.5 55 C56 60 60 66 65 71 M65.5 55 C63.5 61 61 66 57.5 71\" stroke-width=\"2.5\" opacity=\".62\"/> <!-- pooled skirt --> <path d=\"M51 74 C44 78 32 88 27 97 C29 103 38 105 48 102 C52 106 56 106 60 105 C64 106 68 106 72 102 C82 105 91 103 93 97 C88 88 76 78 69 74 Z\" fill=\"currentColor\" fill-opacity=\".15\" stroke-width=\"4.2\"/> <path d=\"M54 78 C48 85 40 93 36 99 M66 78 C72 85 80 93 84 99 M60 79 C59 86 58 94 56 102\" stroke-width=\"2.4\" opacity=\".42\"/> <!-- sash and knotted ribbons --> <path d=\"M51 69 Q60 73 69 69 L68 75 Q60 79 52 75 Z\" fill=\"currentColor\" fill-opacity=\".82\" stroke=\"none\"/> <path d=\"M60 73 C57 80 54 86 53 92 M60 73 C63 80 66 86 68 92\" stroke-width=\"2.2\" opacity=\".55\"/> <circle cx=\"60\" cy=\"73\" r=\"2.1\" fill=\"currentColor\" stroke=\"none\"/> <!-- draped wide sleeves and hands in lap --> <path d=\"M52 55 C44 60 39 70 37 82 C38 88 47 89 55 84 C51 80 49 76 50 70 C50 64 51 59 53 56 Z\" fill=\"currentColor\" fill-opacity=\".2\" stroke-width=\"4\"/> <path d=\"M68 55 C76 60 81 70 83 82 C82 88 73 89 65 84 C69 80 71 76 70 70 C70 64 69 59 67 56 Z\" fill=\"currentColor\" fill-opacity=\".2\" stroke-width=\"4\"/> <path d=\"M42 79 C45 82 49 83 54 82 M78 79 C75 82 71 83 66 82\" stroke-width=\"2.2\" opacity=\".48\"/> <ellipse cx=\"57.4\" cy=\"82.3\" rx=\"3.2\" ry=\"2.1\" fill=\"currentColor\" stroke=\"none\" opacity=\".75\"/> <ellipse cx=\"62.6\" cy=\"82.3\" rx=\"3.2\" ry=\"2.1\" fill=\"currentColor\" stroke=\"none\" opacity=\".75\"/> </g>" }),
      spirit: Object.freeze({ no: '20', name: '周天', slug: 'zhoutian', svg: "<g fill=\"none\" stroke=\"currentColor\" stroke-width=\"6.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"> <circle cx=\"60\" cy=\"60\" r=\"45\" stroke-width=\"4.2\" opacity=\".36\" stroke-dasharray=\"1 8\"/> <circle cx=\"60\" cy=\"60\" r=\"36\" stroke-width=\"6\"/> <ellipse cx=\"60\" cy=\"60\" rx=\"51\" ry=\"19\" transform=\"rotate(35 60 60)\" stroke-width=\"5.2\"/> <ellipse cx=\"60\" cy=\"60\" rx=\"51\" ry=\"19\" transform=\"rotate(-35 60 60)\" stroke-width=\"5.2\" opacity=\".68\"/> <circle cx=\"60\" cy=\"60\" r=\"8.5\" fill=\"currentColor\" stroke=\"none\"/> <circle cx=\"60\" cy=\"60\" r=\"15\" stroke-width=\"3.8\" opacity=\".6\"/> <circle cx=\"102\" cy=\"28\" r=\"3.5\" fill=\"currentColor\" stroke=\"none\" opacity=\".72\"/> <circle cx=\"18\" cy=\"91\" r=\"3\" fill=\"currentColor\" stroke=\"none\" opacity=\".6\"/> </g>" }),
    });


    /* ───────────────────────────────────────────────────────────────────────
       修道 · a cultivation deck sized to the active model's real effort tiers
       Lives in conversation.input.right behind the same pill. Only one realm
       is shown per reasoningEffort advertised by the active model (at most
       five). Models with fewer tiers expose fewer cards; hidden realms never
       appear in the wheel, counter, footer or trigger. Every visible realm
       maps to a real, distinct provider tier. The chosen realm is remembered
       per provider/model.
       Browsing only turns the wheel; the footer or centre card commits.
       ─────────────────────────────────────────────────────────────────────── */
    const ISL_RW_COPY = Object.freeze({
      zh: Object.freeze({
        title: '选择修为',
        hint: '滚轮 · 拖动 · 方向键',
        close: '关闭',
        previous: '上一境界',
        next: '下一境界',
        list: '修为境界',
        choose: '切换至此境界',
        using: '已在此境',
        busy: '正在入境…',
        current: '当前境界',
        failed: '入境失败，请稍后重试',
        effort: '修道境界',
        effortShort: '修道',
        drag: '左右滑动境界卡片',
      }),
      en: Object.freeze({
        title: 'Cultivation',
        hint: 'WHEEL · DRAG · ARROWS',
        close: 'Close',
        previous: 'Previous realm',
        next: 'Next realm',
        list: 'Cultivation realms',
        choose: 'Enter this realm',
        using: 'In this realm',
        busy: 'Entering…',
        current: 'Current realm',
        failed: 'Could not enter this realm. Please try again.',
        effort: 'Cultivation realm',
        effortShort: 'Cultivation',
        drag: 'Swipe the realm cards left or right',
      }),
    });

    // The five realms are intentionally ordered from the first threshold to
    // the last. Their colours are the classic five: green, blue, yellow,
    // purple, cinnabar red. The ink field keeps the centred realm labels
    // readable on tinted paper; the brighter accent drives borders and glow.
    const ISL_RW_REALMS = Object.freeze([
      Object.freeze({
        id: 'qi', name: '练气', roman: 'Qi Refining', ordinal: '第一境',
        color: '绿色', accent: '#2d9d70', tint: '#e2f7eb', glow: 'rgba(45, 157, 112, 0.38)',
        ink: '#145f41', deep: '#187650',
      }),
      Object.freeze({
        id: 'foundation', name: '筑基', roman: 'Foundation', ordinal: '第二境',
        color: '蓝色', accent: '#3681dd', tint: '#e5f0ff', glow: 'rgba(54, 129, 221, 0.36)',
        ink: '#1d4e9a', deep: '#225fb8',
      }),
      Object.freeze({
        id: 'core', name: '金丹', roman: 'Golden Core', ordinal: '第三境',
        color: '黄色', accent: '#d8a11a', tint: '#fff2c1', glow: 'rgba(216, 161, 26, 0.40)',
        ink: '#795500', deep: '#956b08',
      }),
      Object.freeze({
        id: 'soul', name: '元婴', roman: 'Nascent Soul', ordinal: '第四境',
        color: '紫色', accent: '#8a5bd8', tint: '#f0e8ff', glow: 'rgba(138, 91, 216, 0.37)',
        ink: '#4f2b96', deep: '#5f35b0',
      }),
      Object.freeze({
        id: 'spirit', name: '化神', roman: 'Spirit Transformation', ordinal: '第五境',
        color: '红色', accent: '#df5353', tint: '#ffe7e5', glow: 'rgba(223, 83, 83, 0.36)',
        ink: '#952b35', deep: '#a8323b',
      }),
    ]);

    const ISL_RW_REALM_KEY = 'isl.cultivation.realm.v2:';

    // Pick evenly spaced realms from the five-stage progression. A three-tier
    // model shows 练气 / 金丹 / 化神 (one per real effort); the other two are
    // not rendered at all. One tier shows 练气, two show 练气 / 化神, four
    // show 练气 / 筑基 / 元婴 / 化神, and five show the complete deck.
    const ISL_RW_SPREAD = Object.freeze([
      Object.freeze([]),
      Object.freeze([0]),
      Object.freeze([0, 4]),
      Object.freeze([0, 2, 4]),
      Object.freeze([0, 1, 3, 4]),
      Object.freeze([0, 1, 2, 3, 4]),
    ]);

    function islRwRealmIndices(effortCount) {
      const count = Math.max(0, Math.min(ISL_RW_REALMS.length, Math.floor(effortCount)));
      return ISL_RW_SPREAD[count];
    }

    // Each visible slot maps one-to-one onto a real advertised effort tier.
    // Providers with more than five tiers keep the five realms and sample the
    // provider's full range, endpoints included. Never invent an effort id.
    function islRwRealmEffortIndex(slotIndex, effortCount) {
      const count = Math.min(effortCount, ISL_RW_REALMS.length);
      if (effortCount <= 0 || slotIndex < 0 || slotIndex >= count) return -1;
      if (effortCount <= ISL_RW_REALMS.length) return slotIndex;
      return Math.round((slotIndex * (effortCount - 1)) / (ISL_RW_REALMS.length - 1));
    }

    // Resolve an active backend effort to its visible realm slot. For <= 5
    // tiers the slot equals the effort index. With more tiers, choose the
    // nearest displayed endpoint when the active tier lies between samples.
    function islRwCanonicalRealm(effortIndex, effortCount) {
      const count = Math.min(effortCount, ISL_RW_REALMS.length);
      if (count <= 0 || effortIndex < 0) return -1;
      if (effortCount <= ISL_RW_REALMS.length) return Math.min(count - 1, effortIndex);
      let best = 0;
      let distance = Infinity;
      for (let slot = 0; slot < count; slot += 1) {
        const gap = Math.abs(islRwRealmEffortIndex(slot, effortCount) - effortIndex);
        if (gap < distance) {
          best = slot;
          distance = gap;
        }
      }
      return best;
    }

    function islRwRealmStorageKey(current) {
      return ISL_RW_REALM_KEY + String(current?.provider ?? '') + ':' + String(current?.model ?? '');
    }

    function islRwReadRealm(key, effortCount, effortIndex) {
      if (key === '' || effortCount <= 0 || effortIndex < 0) return -1;
      try {
        const id = window.localStorage.getItem(key);
        if (id === null || id === '') return -1;
        const slot = islRwRealmIndices(effortCount).findIndex(
          (realmIndex) => ISL_RW_REALMS[realmIndex].id === id,
        );
        return slot >= 0 && islRwRealmEffortIndex(slot, effortCount) === effortIndex ? slot : -1;
      } catch {
        return -1;
      }
    }

    function islRwRememberRealm(key, id) {
      if (key === '' || id === '') return;
      try {
        window.localStorage.setItem(key, id);
      } catch {
        /* the current session still remembers the selected realm in state */
      }
    }

    // A compact yin-yang seal that rides inside the realm trigger. The two
    // halves share one S-curved boundary, and each carries the other's dot.
    // The quiet ink comes from the pill; the paper half is theme-aware.
    function IslRwTaijiGlyph() {
      return h(
        'svg',
        {
          width: 16,
          height: 16,
          viewBox: '0 0 24 24',
          fill: 'none',
          'aria-hidden': true,
          focusable: 'false',
        },
        h('circle', { className: 'isl-rwTaijiPaper', cx: 12, cy: 12, r: 10.5 }),
        h('path', {
          className: 'isl-rwTaijiDark',
          d: 'M12 1.5a10.5 10.5 0 0 1 0 21 5.25 5.25 0 0 1 0-10.5 5.25 5.25 0 0 0 0-10.5Z',
        }),
        h('circle', { className: 'isl-rwTaijiPaper', cx: 12, cy: 17.25, r: 2 }),
        h('circle', { className: 'isl-rwTaijiDark', cx: 12, cy: 6.75, r: 2 }),
        h('circle', { className: 'isl-rwTaijiRing', cx: 12, cy: 12, r: 10.5 }),
      );
    }

    function IslandsReasoningWheel({ sessionId, locked }) {
      const activeLocale = useLocale() ?? 'en';
      const zh = String(activeLocale).toLowerCase().startsWith('zh');
      const copy = zh ? ISL_RW_COPY.zh : ISL_RW_COPY.en;
      const directory = React.useMemo(() => {
        try {
          return modelDirectories !== undefined && sessionId !== undefined
            ? modelDirectories.directoryFor(sessionId)
            : null;
        } catch {
          return null;
        }
      }, [sessionId]);
      const subscribe = React.useCallback(
        (listener) => (directory === null ? () => {} : directory.store.subscribe(listener)),
        [directory],
      );
      const getSnapshot = React.useCallback(
        () => (directory === null ? EMPTY_MENU_STATE : directory.store.getSnapshot()),
        [directory],
      );
      const state = React.useSyncExternalStore(subscribe, getSnapshot);
      const [open, setOpen] = React.useState(false);
      const [position, setPosition] = React.useState(null);
      const [pos, setPos] = React.useState(0);
      const [focus, setFocus] = React.useState(0);
      const [dragging, setDragging] = React.useState(false);
      const [busy, setBusy] = React.useState(false);
      const [error, setError] = React.useState('');
      // Remembers the chosen realm id for this provider/model. It is only a
      // display preference; the backend effort always comes from a real tier.
      const [chosenRealm, setChosenRealm] = React.useState({ key: '', id: '' });
      const rootRef = React.useRef(null);
      const triggerRef = React.useRef(null);
      const panelRef = React.useRef(null);
      const viewportRef = React.useRef(null);
      const posRef = React.useRef(0);
      const focusRef = React.useRef(0);
      const dragRef = React.useRef(null);
      // A release after a drag can dispatch a click on whichever card sits
      // beneath the pointer. Suppress only that synthetic follow-up click.
      const suppressClickUntilRef = React.useRef(0);
      const busyRef = React.useRef(false);
      const levelsLenRef = React.useRef(0);

      React.useEffect(() => {
        if (directory === null) return undefined;
        Promise.resolve()
          .then(() => directory.load())
          .catch(() => {});
        return undefined;
      }, [directory]);

      const current = state.current ?? null;
      const reasoning =
        current !== null && directory !== null ? directory.catalog.reasoningFor(current) : undefined;
      const efforts = Array.isArray(reasoning?.efforts) ? reasoning.efforts : [];
      const effective = current?.reasoningEffort ?? reasoning?.defaultEffort;
      const activeIndex = efforts.findIndex((level) => level.id === effective);
      const retainedIndex =
        state.retainedEffort === undefined
          ? -1
          : efforts.findIndex((level) => level.id === state.retainedEffort);
      const effortCount = efforts.length;
      const effectiveEffortIndex = activeIndex >= 0 ? activeIndex : retainedIndex >= 0 ? retainedIndex : -1;
      const visibleIndices = current !== null && effortCount > 0 ? islRwRealmIndices(effortCount) : ISL_RW_SPREAD[0];
      const visibleRealms = visibleIndices.map((realmIndex) => ISL_RW_REALMS[realmIndex]);
      const realmCount = visibleRealms.length;
      const modelKey = current === null ? '' : String(current.provider) + ':' + String(current.model);
      const realmStorageKey = current === null ? '' : islRwRealmStorageKey(current);
      const savedRealm = React.useMemo(
        () => islRwReadRealm(realmStorageKey, effortCount, effectiveEffortIndex),
        [realmStorageKey, effortCount, effectiveEffortIndex],
      );
      const chainedRealm =
        chosenRealm.key === modelKey ? visibleRealms.findIndex((realm) => realm.id === chosenRealm.id) : -1;
      const chainedEffort =
        chainedRealm >= 0 ? islRwRealmEffortIndex(chainedRealm, effortCount) : -1;
      const validChainedRealm = chainedEffort === effectiveEffortIndex ? chainedRealm : -1;
      const canonicalRealm = islRwCanonicalRealm(effectiveEffortIndex, effortCount);
      const currentRealmIndex =
        validChainedRealm >= 0 && validChainedRealm < realmCount
          ? validChainedRealm
          : savedRealm >= 0
            ? savedRealm
            : canonicalRealm;
      const currentRealm =
        currentRealmIndex >= 0 && currentRealmIndex < realmCount ? visibleRealms[currentRealmIndex] : null;
      const realmName = currentRealm === null ? '' : currentRealm.name;
      const currentDisplay = realmName;
      const ready = current !== null && effortCount > 0;
      const focusedIndex = realmCount === 0 ? -1 : Math.max(0, Math.min(realmCount - 1, focus));
      const focusedRealm = focusedIndex < 0 ? null : visibleRealms[focusedIndex];
      const sameCurrent = focusedIndex >= 0 && focusedIndex === currentRealmIndex;
      const currentPalette = currentRealm ?? ISL_RW_REALMS[0];
      levelsLenRef.current = realmCount;
      busyRef.current = busy;

      const measure = React.useCallback(() => {
        const rect = triggerRef.current?.getBoundingClientRect();
        if (rect === undefined) return;
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const width = Math.min(360, viewportWidth - 24);
        const idealLeft = rect.left + rect.width / 2 - width / 2;
        const left = Math.max(12, Math.min(viewportWidth - width - 12, idealLeft));
        const bottom = Math.max(12, viewportHeight - rect.top + 9);
        setPosition({
          left: Math.round(left),
          bottom: Math.round(bottom),
          width: Math.max(240, Math.round(width)),
        });
      }, []);

      const moveTo = (index) => {
        if (busyRef.current || levelsLenRef.current === 0) return;
        const next = Math.max(0, Math.min(levelsLenRef.current - 1, index));
        posRef.current = next;
        focusRef.current = next;
        setFocus(next);
        setPos(next);
      };

      const close = (refocus) => {
        if (dragRef.current !== null) {
          dragRef.current = null;
          setDragging(false);
        }
        setOpen(false);
        setError('');
        if (refocus === true) {
          try {
            triggerRef.current?.focus?.({ preventScroll: true });
          } catch {
            triggerRef.current?.focus?.();
          }
        }
      };

      const openMenu = () => {
        if (locked === true || busyRef.current || directory === null || levelsLenRef.current === 0) return;
        const opening = currentRealmIndex < 0 ? 0 : currentRealmIndex;
        measure();
        posRef.current = opening;
        focusRef.current = opening;
        setPos(opening);
        setFocus(opening);
        setError('');
        setOpen(true);
      };

      const commit = () => {
        if (busyRef.current || directory === null || current === null) return;
        const number = Math.max(0, Math.min(realmCount - 1, focusRef.current));
        const chosen = visibleRealms[number];
        if (chosen === undefined) return;
        const targetEffortIndex = islRwRealmEffortIndex(number, effortCount);
        const target = targetEffortIndex < 0 ? null : efforts[targetEffortIndex];
        if (target === null || target === undefined) return;
        const remember = () => {
          setChosenRealm({ key: modelKey, id: chosen.id });
          islRwRememberRealm(realmStorageKey, chosen.id);
        };
        if (number === currentRealmIndex) {
          close(true);
          return;
        }
        busyRef.current = true;
        setBusy(true);
        setError('');
        Promise.resolve()
          .then(() =>
            directory.select({
              provider: current.provider,
              model: current.model,
              reasoningEffort: target.id,
            }),
          )
          .then((result) => {
            busyRef.current = false;
            setBusy(false);
            if (result?.ok === true) {
              remember();
              close(true);
            } else {
              setError(result?.error?.message ?? copy.failed);
            }
          })
          .catch((problem) => {
            busyRef.current = false;
            setBusy(false);
            setError(String(problem?.message ?? problem));
          });
      };

      React.useEffect(() => {
        if (!open) return undefined;
        const onResize = () => measure();
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
      }, [open, measure]);

      React.useEffect(() => {
        if (!open) return undefined;
        const frame = window.requestAnimationFrame(() => {
          try {
            panelRef.current?.focus?.({ preventScroll: true });
          } catch {
            /* the dialog can still be driven by its buttons */
          }
        });
        return () => window.cancelAnimationFrame(frame);
      }, [open]);

      React.useEffect(() => {
        if (!open) return undefined;
        const onDown = (event) => {
          if (rootRef.current?.contains(event.target) === true) return;
          if (panelRef.current?.contains(event.target) === true) return;
          close(false);
        };
        const onKey = (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          close(true);
        };
        document.addEventListener('mousedown', onDown, true);
        document.addEventListener('keydown', onKey, true);
        return () => {
          document.removeEventListener('mousedown', onDown, true);
          document.removeEventListener('keydown', onKey, true);
        };
      }, [open]);

      React.useEffect(() => {
        if (!open) return undefined;
        const element = viewportRef.current;
        if (element === null) return undefined;
        let accumulated = 0;
        let lastTime = 0;
        const onWheel = (event) => {
          if (busyRef.current || dragRef.current !== null) return;
          const vertical = Math.abs(event.deltaY);
          const horizontal = Math.abs(event.deltaX);
          const dominant = horizontal > vertical ? event.deltaX : event.deltaY;
          if (Math.abs(dominant) < 0.01) return;
          event.preventDefault();
          let delta = dominant;
          if (event.deltaMode === 1) delta *= 16;
          else if (event.deltaMode === 2) delta *= window.innerHeight;
          const now = performance.now();
          if (now - lastTime > 220) accumulated = 0;
          lastTime = now;
          accumulated += delta;
          if (Math.abs(accumulated) < 22) return;
          const direction = accumulated > 0 ? 1 : -1;
          accumulated = 0;
          const length = levelsLenRef.current;
          if (length === 0) return;
          const next = Math.max(0, Math.min(length - 1, focusRef.current + direction));
          if (next === focusRef.current) return;
          posRef.current = next;
          focusRef.current = next;
          setFocus(next);
          setPos(next);
        };
        element.addEventListener('wheel', onWheel, { passive: false });
        return () => element.removeEventListener('wheel', onWheel);
      }, [open]);

      const onPointerDown = (event) => {
        if (busyRef.current || levelsLenRef.current === 0) return;
        if (event.pointerType === 'mouse' && event.button !== 0) return;
        dragRef.current = {
          id: event.pointerId,
          startX: event.clientX,
          startY: event.clientY,
          startPos: posRef.current,
          moved: false,
          captured: false,
        };
        suppressClickUntilRef.current = 0;
        setDragging(true);
      };

      const onPointerMove = (event) => {
        const drag = dragRef.current;
        if (drag === null || drag.id !== event.pointerId) return;
        const dx = event.clientX - drag.startX;
        const dy = event.clientY - drag.startY;
        if (!drag.moved) {
          if (Math.abs(dx) < 5) return;
          if (Math.abs(dy) > Math.abs(dx) * 1.15) return;
          drag.moved = true;
          suppressClickUntilRef.current = Date.now() + 520;
          // Capture only once this is a real drag. Capturing on pointerdown
          // retargets the click to the viewport, so tapping a shoulder card
          // would focus its button without running its click action.
          try {
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.captured = true;
          } catch {
            /* synthetic pointers may not own a capture target */
          }
        }
        const raw = drag.startPos - dx / 96;
        const upper = levelsLenRef.current - 1;
        const nextPos = Math.max(-0.44, Math.min(upper + 0.44, raw));
        const nearest = Math.max(0, Math.min(upper, Math.round(nextPos)));
        posRef.current = nextPos;
        if (nearest !== focusRef.current) {
          focusRef.current = nearest;
          setFocus(nearest);
        }
        setPos(nextPos);
      };

      const finishPointer = (event, cancelled) => {
        const drag = dragRef.current;
        if (drag === null || drag.id !== event.pointerId) return;
        dragRef.current = null;
        if (drag.captured) {
          try {
            event.currentTarget.releasePointerCapture(event.pointerId);
          } catch {
            /* the pointer may already have released its capture */
          }
        }
        setDragging(false);
        if (drag.moved) {
          const upper = levelsLenRef.current - 1;
          const next = Math.max(0, Math.min(upper, Math.round(posRef.current)));
          posRef.current = next;
          focusRef.current = next;
          setFocus(next);
          setPos(next);
          window.requestAnimationFrame(() => {
            try {
              document.getElementById('isl-rw-card-' + next)?.focus({ preventScroll: true });
            } catch {
              /* the listbox still exposes focus through aria-activedescendant */
            }
          });
        } else {
          suppressClickUntilRef.current = 0;
        }
        void cancelled;
      };

      const onCardClick = (event, index) => {
        if (Date.now() < suppressClickUntilRef.current) {
          suppressClickUntilRef.current = 0;
          event.preventDefault();
          event.stopPropagation();
          return;
        }
        if (busyRef.current) return;
        if (index === focusRef.current) {
          commit();
        } else {
          moveTo(index);
        }
      };

      const onPanelKey = (event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          moveTo(focusRef.current - 1);
        } else if (event.key === 'ArrowRight') {
          event.preventDefault();
          moveTo(focusRef.current + 1);
        } else if (event.key === 'Home') {
          event.preventDefault();
          moveTo(0);
        } else if (event.key === 'End') {
          event.preventDefault();
          moveTo(levelsLenRef.current - 1);
        } else if (
          (event.key === 'Enter' || event.key === ' ') &&
          (event.target === panelRef.current || event.target?.classList?.contains('isl-mcCard') === true)
        ) {
          event.preventDefault();
          commit();
        }
      };

      const triggerLabel =
        realmName === '' ? copy.effortShort : copy.effortShort + '\uFF1A' + realmName;
      const trigger = h(
        'button',
        {
          ref: triggerRef,
          type: 'button',
          className: 'isl-effortPill',
          'aria-haspopup': 'dialog',
          'aria-expanded': open,
          'aria-controls': open ? 'isl-rw-panel' : undefined,
          'aria-label':
            realmName === '' ? copy.effort : copy.effort + '\uFF1A' + realmName,
          'aria-busy': busy ? 'true' : undefined,
          title: copy.effort,
          disabled: locked === true || busy || !ready,
          onClick: () => (open ? close(true) : openMenu()),
        },
        h(
          'span',
          { className: 'isl-effortPillTaiji', 'aria-hidden': true },
          h(IslRwTaijiGlyph),
        ),
        h('span', { className: 'isl-effortPillLabel' }, triggerLabel),
        h(
          'span',
          { className: 'isl-effortPillChevron' + (open ? ' is-open' : ''), 'aria-hidden': true },
          h(ChevronGlyph),
        ),
      );

      let panel = null;
      if (open && position !== null && directory !== null) {
        const cards = [];
        for (let index = 0; index < realmCount; index += 1) {
          const realm = visibleRealms[index];
          const art = ISL_RW_ART[realm.id];
          const offset = index - pos;
          const distance = Math.abs(offset);
          // Mount one zero-opacity card beyond each shoulder for a smooth entry.
          if (distance > 2.05) continue;
          const label = realm.name;
          const isFocused = index === focus;
          const isCurrent = index === currentRealmIndex;
          const description = zh
            ? label + '，' + realm.ordinal + '，' + realm.color + (isCurrent ? '，' + copy.current : '')
            : label + ', ' + realm.roman + (isCurrent ? ', ' + copy.current : '');
          // Identical pocket-wheel metric: the 140px hero shrinks by 32% per
          // slot and travels 123.6px per slot. At every fractional drag or snap
          // position adjacent widths sum to less than the stride, so cards never
          // overlap. No rotateY or perspective projection is involved.
          const trackShift = offset * 123.6;
          const sideDrop = Math.min(distance, 1) * 1.2;
          const scale = Math.max(0.16, 1 - distance * 0.32);
          const transform =
            'translate3d(calc(-50% ' +
            (trackShift < 0 ? '- ' : '+ ') +
            Math.abs(trackShift).toFixed(3) +
            'px), calc(-50% + ' +
            sideDrop.toFixed(2) +
            'px), 0) scale(' +
            scale.toFixed(4) +
            ')';
          const opacity =
            distance <= 1
              ? 1 - distance * 0.08
              : Math.max(0, (1 - (distance - 1) / 0.85) * 0.92);
          const cardStyle = {
            '--mc-accent': realm.accent,
            '--mc-tint': realm.tint,
            '--mc-glow': realm.glow,
            '--rw-ink': realm.ink,
            '--rw-deep': realm.deep,
            transform,
            opacity,
            zIndex: Math.max(0, Math.round(140 - distance * 12)),
            pointerEvents: distance > 1.9 ? 'none' : 'auto',
          };
          cards.push(
            h(
              'button',
              {
                key: realm.id + '::' + index,
                id: 'isl-rw-card-' + index,
                type: 'button',
                role: 'option',
                className:
                  'isl-mcCard isl-rwCard' +
                  (isFocused ? ' is-focus' : '') +
                  (isCurrent ? ' is-current' : ''),
                'aria-selected': isFocused,
                'aria-label': description,
                'data-focus': isFocused ? 'true' : 'false',
                'data-current': isCurrent ? 'true' : 'false',
                'data-realm': realm.id,
                'data-color': realm.color,
                tabIndex: isFocused ? 0 : -1,
                style: cardStyle,
                onClick: (event) => onCardClick(event, index),
              },
              h(
                'span',
                { className: 'isl-rwBody' },
                h(
                  'span',
                  {
                    className: 'isl-rwIcon',
                    'data-icon': art.slug,
                    'aria-hidden': true,
                  },
                  h('svg', {
                    xmlns: 'http://www.w3.org/2000/svg',
                    viewBox: '0 0 120 120',
                    focusable: 'false',
                    dangerouslySetInnerHTML: { __html: art.svg },
                  }),
                ),
                h('span', { className: 'isl-rwName' }, label),
              ),
            ),
          );
        }

        const leftDisabled = busy || focus <= 0;
        const rightDisabled = busy || focus >= realmCount - 1;
        const content =
          realmCount === 0
            ? h('div', { className: 'isl-mcEmpty' }, h('span', null, '—'))
            : h(
                React.Fragment,
                null,
                h(
                  'div',
                  { className: 'isl-mcCarousel' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'isl-mcArrow is-left',
                      'aria-label': copy.previous,
                      disabled: leftDisabled,
                      onClick: () => moveTo(focusRef.current - 1),
                    },
                    h(IslMcChevron, { direction: 'left', size: 16 }),
                  ),
                  h(
                    'div',
                    {
                      ref: viewportRef,
                      className:
                        'isl-mcViewport' + (dragging ? ' is-dragging' : '') + (busy ? ' is-busy' : ''),
                      role: 'listbox',
                      'aria-label': copy.list,
                      'aria-orientation': 'horizontal',
                      'aria-activedescendant': focusedRealm === null ? undefined : 'isl-rw-card-' + focusedIndex,
                      onPointerDown,
                      onPointerMove,
                      onPointerUp: (event) => finishPointer(event, false),
                      onPointerCancel: (event) => finishPointer(event, true),
                    },
                    h('div', { className: 'isl-mcStage' }, cards),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'isl-mcArrow is-right',
                      'aria-label': copy.next,
                      disabled: rightDisabled,
                      onClick: () => moveTo(focusRef.current + 1),
                    },
                    h(IslMcChevron, { direction: 'right', size: 16 }),
                  ),
                ),
                h(
                  'div',
                  { className: 'isl-mcDial', 'aria-hidden': true },
                  h('div', {
                    className: 'isl-mcDialTicks',
                    style: { backgroundPositionX: (-pos * 9).toFixed(2) + 'px' },
                  }),
                  h('div', {
                    className: 'isl-mcDialMajor',
                    style: { backgroundPositionX: (-pos * 45).toFixed(2) + 'px' },
                  }),
                  h('span', { className: 'isl-mcDialNeedle' }),
                  h('span', { className: 'isl-mcDialIndex' }, islMcPad(focus + 1)),
                ),
                error === ''
                  ? null
                  : h('div', { className: 'isl-mcError', role: 'alert' }, error),
                h(
                  'div',
                  { className: 'isl-mcFoot' },
                  h(
                    'div',
                    { className: 'isl-mcNow' },
                    h('span', {
                      className: 'isl-mcNowDot',
                      'aria-hidden': true,
                      style: { background: currentPalette.accent },
                    }),
                    h(
                      'div',
                      { className: 'isl-mcNowText' },
                      h('span', { className: 'isl-mcNowLabel' }, copy.current),
                      h(
                        'span',
                        { className: 'isl-mcNowName', title: currentDisplay },
                        currentDisplay === '' ? '—' : currentDisplay,
                      ),
                    ),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className:
                        'isl-mcApply' + (sameCurrent ? ' is-current' : '') + (busy ? ' is-busy' : ''),
                      disabled: busy || sameCurrent || focusedRealm === null,
                      onClick: commit,
                    },
                    busy
                      ? h('span', { className: 'isl-mcSpinner', 'aria-hidden': true })
                      : sameCurrent
                        ? h(IslMcCheckGlyph, { size: 13 })
                        : h(IslMcGlyph, { size: 13 }),
                    h('span', null, busy ? copy.busy : sameCurrent ? copy.using : copy.choose),
                    busy || sameCurrent ? null : h(IslMcChevron, { direction: 'right', size: 14 }),
                  ),
                ),
              );

        panel = ReactDOM.createPortal(
          h(
            'div',
            {
              ref: panelRef,
              id: 'isl-rw-panel',
              className: 'isl-mcPanel isl-rwPanel',
              role: 'dialog',
              'aria-modal': 'false',
              'aria-label': copy.title,
              'aria-describedby': 'isl-rw-hint',
              tabIndex: -1,
              style: {
                left: position.left,
                bottom: position.bottom,
                width: position.width,
                '--rw-accent': (focusedRealm ?? currentPalette).accent,
                '--rw-deep': (focusedRealm ?? currentPalette).deep,
                '--rw-ink': (focusedRealm ?? currentPalette).ink,
              },
              onKeyDown: onPanelKey,
              'data-focused-realm': focusedRealm === null ? '' : focusedRealm.id,
              'data-current-realm': currentRealm === null ? '' : currentRealm.id,
            },
            h(
              'div',
              { className: 'isl-mcHead' },
              h(
                'div',
                { className: 'isl-mcHeading' },
                h(
                  'div',
                  { className: 'isl-mcTitleRow' },
                  h('h2', { className: 'isl-mcTitle' }, copy.title),
                  h(
                    'span',
                    { className: 'isl-mcCount', 'aria-hidden': true },
                    islMcPad(focus + 1),
                    h('span', { className: 'isl-mcCountSlash' }, ' / ' + islMcPad(realmCount)),
                  ),
                ),
              ),
              h(
                'div',
                { className: 'isl-mcHeadRight' },
                h('span', { id: 'isl-rw-hint', className: 'isl-mcHint' }, copy.hint),
              ),
            ),
            content,
          ),
          document.body,
        );
      }

      return h('div', { className: 'isl-effortPillWrap', ref: rootRef }, trigger, panel);
    }

    const EMPTY_MENU_STATE = Object.freeze({ current: null, groups: [], status: 'idle', retainedEffort: undefined, error: null });

    function modelIn(groups, selection) {
      for (const group of groups) {
        if (group.id !== selection.provider) continue;
        const model = group.models.find((entry) => entry.id === selection.model);
        if (model !== undefined) return model;
      }
      return undefined;
    }

    /**
     * Composer model + reasoning picker. Replaces the shipped two-level menu:
     * the trigger is a chip, the menu opens straight onto the model list, and
     * reasoning effort lives on a stepped slider.
     */
    /**
     * Reasoning slider seated inside the shipped model popup.
     *
     * The popup's own effort row only text-switches between levels. This puts
     * the same stepped slider the card offers directly under that row, so the
     * gesture is identical whichever picker a session happens to show. It sits
     * in the popup's own options slot, which is why it works with the shipped
     * selector and needs no override switch.
     */
    /** 每个模型一句话，和截图里的说明行一致。宿主只给英文描述，中文在这里补。 */
    const MODEL_SUMMARY = {
      'deepseek-v4-pro': { zh: '旗舰深度推理与代码', en: 'Flagship deep reasoning and code' },
      'deepseek-v4.1-flash': { zh: '原生多模态极速响应', en: 'Native multimodal, fast response' },
      'deepseek-flash': { zh: '原生多模态极速响应', en: 'Native multimodal, fast response' },
      'deepseek-ocr-2': { zh: '视觉与超长文档解析', en: 'Vision and long-document parsing' },
    };

    /** 本地化文本既可能是字符串，也可能是 { en, zh, ... }。 */
    function readLocalized(value, locale) {
      if (typeof value === 'string') return value;
      if (value === null || typeof value !== 'object') return '';
      const tag = String(locale ?? 'en').toLowerCase();
      const short = tag.split('-')[0];
      const hit = value[tag] ?? value[short] ?? value.en;
      return typeof hit === 'string' ? hit : '';
    }

    /** 说明行：先查表，再按 id 猜家族，最后退回宿主给的英文描述。 */
    function modelSummary(model, zh) {
      const id = String(model?.id ?? '');
      const known = MODEL_SUMMARY[id];
      if (known !== undefined) return zh ? known.zh : known.en;
      const family = id.includes('ocr')
        ? 'deepseek-ocr-2'
        : id.includes('flash')
          ? 'deepseek-flash'
          : id.includes('pro')
            ? 'deepseek-v4-pro'
            : '';
      if (family !== '') return zh ? MODEL_SUMMARY[family].zh : MODEL_SUMMARY[family].en;
      return zh ? '' : readLocalized(model?.description, 'en');
    }

    /**
     * conversation.input.model.label —— 宿主问皮肤"这个模型怎么写"的唯一入口。
     * 列表里给两行（名称 + 一句说明），输入框按钮和根菜单的当前值行保持单行，
     * 否则底部那颗按钮会被撑高。徽标跟着名称走，不丢信息。
     */
    function ModelLabelCard({ provider, model, placement }) {
      const active = useLocale() ?? 'en';
      const zh = String(active).toLowerCase().startsWith('zh');
      const name = String(model?.name ?? model?.id ?? '');
      const badge = model?.badge;
      const badgeText = badge === undefined ? '' : readLocalized(badge.text, active);
      const badgeNode =
        badgeText === ''
          ? null
          : h(
              'span',
              { className: 'isl-mdlBadge', 'data-tone': badge.tone ?? 'neutral' },
              badgeText,
            );
      if (placement !== 'option') {
        return h(
          'span',
          { className: 'isl-mdlInline', title: name },
          h('span', { className: 'isl-mdlInlineName' }, name),
          badgeNode,
        );
      }
      const summary = modelSummary(model, zh);
      // 参考图里说明行是 "一句中文 · 模型 id"，id 用等宽一点的字重压住。
      const descText =
        summary === ''
          ? String(model?.id ?? '')
          : summary + ' · ' + String(model?.id ?? '');
      return h(
        'span',
        { className: 'isl-mdlRow', title: name + ' — ' + descText },
        h('span', { className: 'isl-mdlTop' }, h('span', { className: 'isl-mdlName' }, name), badgeNode),
        h('span', { className: 'isl-mdlDesc' }, descText),
      );
    }

    /**
     * The reasoning level as a pill of its own.
     *
     * The shipped model button packs the model name and the level into one hit
     * target, so the two cannot be clicked apart. This seat renders beside it
     * (conversation.input.right) and owns the level: same 28px rhythm and
     * radius as the model pill, one tint step lighter, so the row reads as two
     * controls instead of one long one.
     */
    const EFFORT_LABELS_ZH = Object.freeze({
      off: '关闭',
      low: '低',
      medium: '中',
      mid: '中',
      high: '高',
      max: 'Max · 无限算力',
    });
    const EFFORT_LABELS_EN = Object.freeze({
      off: 'Off',
      low: 'Low',
      medium: 'Mid',
      mid: 'Mid',
      high: 'High',
      max: 'Max · Unlimited',
    });
    const effortLabelFor = (level, zh) => {
      const key = String(level?.id ?? '').toLowerCase().replace(/[^a-z]/g, '');
      const table = zh ? EFFORT_LABELS_ZH : EFFORT_LABELS_EN;
      if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
      return String(level?.name ?? key);
    };
    const EFFORT_SHORT_ZH = Object.freeze({
      off: '\u5173\u95ED',
      low: '\u4F4E',
      medium: '\u4E2D',
      mid: '\u4E2D',
      high: '\u9AD8',
      max: 'Max',
    });
    const EFFORT_SHORT_EN = Object.freeze({
      off: 'Off',
      low: 'Low',
      medium: 'Mid',
      mid: 'Mid',
      high: 'High',
      max: 'Max',
    });
    const effortShortFor = (level, zh) => {
      const key = String(level?.id ?? '')
        .toLowerCase()
        .replace(/[^a-z]/gu, '');
      const table = zh ? EFFORT_SHORT_ZH : EFFORT_SHORT_EN;
      if (key in table) return table[key];
      return String(level?.name ?? '');
    };
    const effortHasMax = (list) => list.some((level) => /max/i.test(String(level?.id ?? '')));

    function EffortPill({ sessionId, locked }) {
      const active = useLocale() ?? 'en';
      const copy = String(active).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
      const directory = React.useMemo(() => {
        try {
          return modelDirectories !== undefined && sessionId !== undefined
            ? modelDirectories.directoryFor(sessionId)
            : null;
        } catch {
          return null;
        }
      }, [sessionId]);
      const subscribe = React.useCallback(
        (listener) => (directory === null ? () => {} : directory.store.subscribe(listener)),
        [directory],
      );
      const getSnapshot = React.useCallback(
        () => (directory === null ? EMPTY_MENU_STATE : directory.store.getSnapshot()),
        [directory],
      );
      const state = React.useSyncExternalStore(subscribe, getSnapshot);
      const [open, setOpen] = React.useState(false);
      const [position, setPosition] = React.useState(null);
      const [busy, setBusy] = React.useState(false);
      const [error, setError] = React.useState('');
      const rootRef = React.useRef(null);
      const triggerRef = React.useRef(null);
      const panelRef = React.useRef(null);

      React.useEffect(() => {
        if (directory !== null) directory.load().catch(() => {});
      }, [directory]);

      const current = state.current ?? null;
      const reasoning =
        current !== null && directory !== null ? directory.catalog.reasoningFor(current) : undefined;
      const efforts = Array.isArray(reasoning?.efforts) ? reasoning.efforts : [];
      const effective = current?.reasoningEffort ?? reasoning?.defaultEffort;
      const activeLevel = efforts.find((level) => level.id === effective);
      const levelName =
        activeLevel !== undefined
          ? effortShortFor(activeLevel, copy === COPY.zh)
          : state.retainedEffort ?? '';
      const groups = Array.isArray(state.groups) ? state.groups : [];
      const modelName =
        current === null
          ? ''
          : String(modelIn(groups, current)?.name ?? current.model).replace(
              /\s*\u00B7\s*x[0-9.]+\s*$/iu,
              '',
            );
      const zh = copy === COPY.zh;
      const hasMax = effortHasMax(efforts);

      const close = () => {
        setOpen(false);
        setError('');
      };

      const openMenu = () => {
        if (locked === true || directory === null) return;
        const rect = triggerRef.current?.getBoundingClientRect();
        if (rect === undefined) return;
        setPosition({
          bottom: Math.max(8, window.innerHeight - rect.top + 8),
          right: Math.max(8, window.innerWidth - rect.right),
        });
        setError('');
        setOpen(true);
      };

      React.useEffect(() => {
        if (!open) return;
        const onDown = (event) => {
          if (rootRef.current?.contains(event.target) === true) return;
          if (panelRef.current?.contains(event.target) === true) return;
          close();
        };
        const onKey = (event) => {
          if (event.key !== 'Escape') return;
          event.stopPropagation();
          close();
        };
        document.addEventListener('mousedown', onDown, true);
        document.addEventListener('keydown', onKey, true);
        return () => {
          document.removeEventListener('mousedown', onDown, true);
          document.removeEventListener('keydown', onKey, true);
        };
      }, [open]);

      if (directory === null || current === null || efforts.length < 2) return null;

      const choose = (effortId) => {
        if (busy || effortId === undefined || effortId === effective) {
          close();
          return;
        }
        setBusy(true);
        setError('');
        directory
          .select({ provider: current.provider, model: current.model, reasoningEffort: effortId })
          .then((result) => {
            setBusy(false);
            if (result.ok) close();
            else setError(result.error?.message ?? copy.failed);
          })
          .catch((problem) => {
            setBusy(false);
            setError(String(problem?.message ?? problem));
          });
      };

      const trigger = h(
        'button',
        {
          ref: triggerRef,
          type: 'button',
          className: 'isl-effortPill',
          'aria-haspopup': 'menu',
          'aria-expanded': open,
          'aria-label': levelName === '' ? copy.effort : copy.effort + '\uFF1A' + levelName,
          title: copy.effort,
          disabled: locked === true || busy,
          onClick: () => (open ? close() : openMenu()),
        },
        h('span', { className: 'isl-effortPillLabel' }, levelName === '' ? copy.effortShort : copy.effortShort + '\uFF1A' + levelName),
        h('span', { className: 'isl-effortPillChevron' + (open ? ' is-open' : '') }, h(ChevronGlyph)),
      );

      const panel =
        open && position !== null
          ? ReactDOM.createPortal(
              h(
                'div',
                {
                  ref: panelRef,
                  className: 'isl-effortCard',
                  role: 'dialog',
                  'aria-modal': 'false',
                  'aria-label': copy.effortStrength,
                  style: { right: position.right, bottom: position.bottom },
                },
                h(
                  'div',
                  { className: 'isl-effortCardHead' },
                  h('span', { className: 'isl-effortCardTitle' }, copy.effortStrength),
                  modelName === ''
                    ? null
                    : h(
                        'span',
                        { className: 'isl-effortCardNote' },
                        hasMax ? modelName + ' ' + copy.unlocked : modelName,
                      ),
                ),
                h(
                  'div',
                  { className: 'isl-effortSegments' },
                  efforts.map((level) =>
                    h(
                      'button',
                      {
                        type: 'button',
                        role: 'menuitemradio',
                        key: level.id,
                        'aria-checked': level.id === effective,
                        title: level.name,
                        className:
                          'isl-effortSegment' + (level.id === effective ? ' is-selected' : ''),
                        onClick: () => choose(level.id),
                      },
                      h(
                        'span',
                        { className: 'isl-effortSegmentName' },
                        effortLabelFor(level, zh),
                      ),
                    ),
                  ),
                ),
                hasMax ? h('div', { className: 'isl-effortHint' }, copy.hintMax) : null,
                error === '' ? null : h('div', { className: 'isl-modelError' }, error),
              ),
              document.body,
            )
          : null;

      return h('div', { className: 'isl-effortPillWrap', ref: rootRef }, trigger, panel);
    }

    function NativeEffortSlider({ sessionId, locked }) {
      const active = useLocale() ?? 'en';
      const copy = String(active).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
      const directory = React.useMemo(() => {
        try {
          return modelDirectories !== undefined && sessionId !== undefined
            ? modelDirectories.directoryFor(sessionId)
            : null;
        } catch {
          return null;
        }
      }, [sessionId]);
      const subscribe = React.useCallback(
        (listener) => (directory === null ? () => {} : directory.store.subscribe(listener)),
        [directory],
      );
      const getSnapshot = React.useCallback(
        () => (directory === null ? EMPTY_MENU_STATE : directory.store.getSnapshot()),
        [directory],
      );
      const state = React.useSyncExternalStore(subscribe, getSnapshot);
      const [draft, setDraft] = React.useState(null);
      const [busy, setBusy] = React.useState(false);
      const [error, setError] = React.useState('');

      const current = state.current ?? null;
      const reasoning =
        current !== null && directory !== null ? directory.catalog.reasoningFor(current) : undefined;
      const efforts = Array.isArray(reasoning?.efforts) ? reasoning.efforts : [];
      const effective = current?.reasoningEffort ?? reasoning?.defaultEffort;
      const sliderId = draft ?? effective;
      const sliderIndex = Math.max(0, efforts.findIndex((level) => level.id === sliderId));
      const ratio = efforts.length > 1 ? sliderIndex / (efforts.length - 1) : 0;

      if (directory === null || current === null || efforts.length < 2) return null;

      const commit = (effortId) => {
        if (busy || effortId === undefined || effortId === effective) return;
        setBusy(true);
        setError('');
        directory
          .select({ provider: current.provider, model: current.model, reasoningEffort: effortId })
          .then((result) => {
            setBusy(false);
            if (result.ok) setDraft(null);
            else setError(result.error?.message ?? copy.failed);
          })
          .catch((problem) => {
            setBusy(false);
            setError(String(problem?.message ?? problem));
          });
      };

      const levelName = efforts[sliderIndex]?.name ?? '';

      return h(
        'div',
        { className: 'isl-nativeEffort', 'data-islands-effort-slider': '' },
        h(
          'div',
          { className: 'isl-effortSliderWrap' },
          h('input', {
            type: 'range',
            className: 'isl-effortSlider',
            min: 0,
            max: Math.max(0, efforts.length - 1),
            step: 1,
            value: sliderIndex,
            disabled: locked === true || busy,
            'aria-label': copy.effort,
            'aria-valuetext': levelName,
            style: { '--isl-ratio': String(ratio) },
            onChange: (event) => setDraft(efforts[Number(event.target.value)]?.id),
            onPointerUp: () => commit(draft ?? undefined),
            onKeyUp: (event) => {
              const key = event.key;
              if (key === 'ArrowLeft' || key === 'ArrowRight' || key === 'Home' || key === 'End') {
                commit(draft ?? undefined);
              }
            },
          }),
        ),
        error === ''
          ? null
          : h('div', { className: 'isl-nativeEffortError', role: 'alert' }, error),
      );
    }

    /** Live open/closed state of the native right sidebar, read from its attribute. */
    function useRightPanelOpen() {
      const [open, setOpen] = React.useState(false);
      React.useEffect(() => {
        const read = () => setOpen(document.querySelector(HOST.RIGHT_PANEL_OPEN) !== null);
        read();
        const observer = new MutationObserver(read);
        // The pane can mount already open (restored layout), in which case no
        // attribute mutation for its open state is ever observed. Watch for
        // insertion too, not only later attribute flips.
        observer.observe(document.getElementById('root') ?? document.body, {
          subtree: true,
          childList: true,
          attributes: true,
          attributeFilter: ['data-sidebar-right-open'],
        });
        return () => observer.disconnect();
      }, []);
      return open;
    }

    function rightPanelOpenNow() {
      return document.querySelector(HOST.RIGHT_PANEL_OPEN) !== null;
    }

    /**
     * The shipped control is a button that the skin hides and DSH can disable
     * (it is `disabled` whenever the layout already counts the pane as open),
     * so clicking it is not a dependable contract. Ask the layout service
     * first and only fall back to the control when the service ignored us.
     */
    function toggleRightPanel() {
      const wantOpen = !rightPanelOpenNow();
      try {
        if (wantOpen) layoutService?.openRightbar?.(true, false);
        else layoutService?.closeRightbar?.();
      } catch {
        /* fall through to the shipped control */
      }
      window.setTimeout(() => {
        if (rightPanelOpenNow() === wantOpen) {
          // The pane can be mounted with its width preference already set;
          // republish so a collapsed workspace gets the right grid track.
          if (wantOpen) publishRightbarWidth?.();
          return;
        }
        const selector = wantOpen ? '[data-sidebar-right-expand]' : '[data-sidebar-right-toggle]';
        const target = document.querySelector(selector);
        if (target instanceof HTMLElement) target.click();
      }, 120);
    }

    /**
     * Always-visible right sidebar toggle; drives the native open/collapse actions.
     *
     * Rendered into `document.body`, not into the top bar: the frame's overlay
     * layer is z-index 20, while the workbench panel host (dsh-better-sidebar)
     * is a full-viewport fixed layer at z-index 25 and re-enables pointer
     * events on its dock strip — the same top-right band the native expand
     * button used to occupy. Anything painted inside the frame therefore sits
     * UNDER that strip: the toggle still renders (the strip is transparent
     * there) but never sees hover or clicks. A body-level portal escapes both
     * stacking contexts; the stylesheet keeps it above the workbench
     * (25/40/60/90) and below the app's menus and dialogs (1000+).
     */
    function RightPanelToggle() {
      const open = useRightPanelOpen();
      const active = useLocale() ?? 'en';
      const copy = String(active).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
      const label = open ? copy.closeRight : copy.openRight;
      return ReactDOM.createPortal(
        h(
          'button',
          {
            type: 'button',
            className: 'isl-rightToggle',
            'aria-label': withShortcut(label, 'sidebar.right.toggle'),
            title: withShortcut(label, 'sidebar.right.toggle'),
            'aria-pressed': open,
            onClick: toggleRightPanel,
          },
          h(RightPanelGlyph),
        ),
        document.body,
      );
    }

    /** Animation length shared with the host's own sidebar transition. */
    const WORKSPACE_ANIMATION_MS = 360;

    /** The focus target used when the hidden workspace owned the focus. */
    function workspaceFocusTarget() {
      const toggle = document.querySelector('[data-islands-topbar-toggle]');
      if (toggle instanceof HTMLElement && toggle.getClientRects().length > 0) return toggle;
      const home = document.querySelector('[data-rail-id="workspace"]');
      return home instanceof HTMLElement ? home : null;
    }

    /**
     * Publish the skin's collapse state. This is the single write point: the
     * host's `data-sidebar-collapsed` is only a transient mirror (the
     * conversion restores it), and the top bar listens to this event so the
     * toggle carries `aria-expanded` and an accurate label.
     */
    function setWorkspaceCollapsed(collapsed) {
      const next = collapsed === true;
      const root = document.querySelector(partSelector('sidebar-root'));
      const seat = document.querySelector('[data-islands-part~="settings-area"]');
      const active = document.activeElement;
      const wasCollapsed = document.body.hasAttribute(WORKSPACE_ATTR);
      if (next) document.body.setAttribute(WORKSPACE_ATTR, '');
      else document.body.removeAttribute(WORKSPACE_ATTR);
      window.dispatchEvent(new CustomEvent('islands:workspace-collapsed', { detail: next }));
      if (!next || wasCollapsed) return;
      // Hiding the workspace removes the focused row from the layout; the host
      // only restores focus for its own collapse, so the skin does it here.
      if (!(active instanceof HTMLElement)) return;
      if (!(root instanceof HTMLElement) || !root.contains(active)) return;
      if (active.closest('[data-islands-rail], [data-islands-topbar]') !== null) return;
      if (seat instanceof HTMLElement && seat.contains(active)) return;
      window.requestAnimationFrame(() => workspaceFocusTarget()?.focus({ preventScroll: true }));
    }

    /**
     * Collapse the workspace island without asking DSH to swap the sidebar for
     * its rail-only render tree. The expanded rail stays mounted, the workspace
     * column is hidden, and the frame track shrinks to the rail width.
     */
    function toggleWorkspace() {
      const frame = document.querySelector(FRAME);
      if (frame !== null && frame.hasAttribute('data-sidebar-drawer')) {
        // Narrow layout: the workspace is a drawer, owned by DSH's native
        // narrow expansion state. The rail's home button and the shortcut both
        // open/close it here.
        layoutService?.toggleSidebar();
        return;
      }
      if (frame !== null && frame.hasAttribute('data-sidebar-collapsed')) {
        // A host collapse is in flight (the conversion will mirror it into the
        // skin state); expand the host and show the workspace.
        layoutService?.toggleSidebar();
        setWorkspaceCollapsed(false);
        return;
      }
      setWorkspaceCollapsed(!document.body.hasAttribute(WORKSPACE_ATTR));
      if (frame !== null) {
        frame.setAttribute('data-islands-animating', '');
        window.clearTimeout(animateTimer);
        animateTimer = window.setTimeout(() => {
          frame.removeAttribute('data-islands-animating');
        }, WORKSPACE_ANIMATION_MS);
      }
    }

    const ISL_ACT_WEEKS = 26;
    const ISL_ACT_UNGROUPED = '__isl_ungrouped__';
    const ISL_ACT_TABS = [{ id: 'overview' }, { id: 'trend' }];
    const ISL_ACT_RANGES = [{ id: 'all' }, { id: '30d' }, { id: '7d' }];
    const ISL_ACTIVITY_TEXT = {
      zh: {
        region: '本地活动概览',
        views: '统计视图',
        overview: '概览',
        trend: '趋势',
        project: '按项目筛选',
        allProjects: '全部项目',
        ungrouped: '未分组',
        range: '统计时间范围',
        allRange: '全部',
        thirtyDays: '30天',
        sevenDays: '7天',
        sessions: '会话数',
        activeDays: '活跃天数',
        activeWorkspaces: '活跃工作区',
        heatmap: '近 26 周活动热图',
        heatmapAria: function (n) { return '近 26 周活动热图，当前范围内共 ' + n + ' 天有会话'; },
        footnoteHeat: '按最后更新时间统计 · 热图显示近 26 周。',
        footnoteTrend: '按最后更新时间统计 · 按本地时间汇总；全部范围仅展示近 26 周。',
        trendWeekly: '近 26 周 · 每周活跃会话',
        trend30: '近 30 天 · 每日活跃会话',
        trend7: '近 7 天 · 每日活跃会话',
        peak: '峰值',
        total: '合计',
        outside: '不在当前时间范围',
        noSessions: '无会话',
        countUnit: function (n) { return n + ' 个会话'; },
        trendAria: function (title, peak, total) { return title + '，峰值 ' + peak + '，合计 ' + total + ' 个会话'; },
      },
      en: {
        region: 'Local activity overview',
        views: 'Statistics view',
        overview: 'Overview',
        trend: 'Trend',
        project: 'Filter by project',
        allProjects: 'All projects',
        ungrouped: 'Ungrouped',
        range: 'Statistics range',
        allRange: 'All',
        thirtyDays: '30 days',
        sevenDays: '7 days',
        sessions: 'Sessions',
        activeDays: 'Active days',
        activeWorkspaces: 'Workspaces',
        heatmap: 'Activity heatmap for the last 26 weeks',
        heatmapAria: function (n) { return 'Activity heatmap for the last 26 weeks; ' + n + ' active days in this range'; },
        footnoteHeat: 'By last update · 26-week heatmap.',
        footnoteTrend: 'By last update · Local days; All charts the last 26 weeks.',
        trendWeekly: 'Last 26 weeks · Active sessions per week',
        trend30: 'Last 30 days · Active sessions per day',
        trend7: 'Last 7 days · Active sessions per day',
        peak: 'Peak',
        total: 'Total',
        outside: 'Outside the selected range',
        noSessions: 'No sessions',
        countUnit: function (n) { return n + (n === 1 ? ' session' : ' sessions'); },
        trendAria: function (title, peak, total) { return title + '; peak ' + peak + ', total ' + total + ' sessions'; },
      },
    };

    /* Local-calendar helpers. Day boundaries are rebuilt from (year, month,
       day) instead of adding 86,400,000 ms, so DST changes cannot drift the
       heatmap or shift a session into an adjacent day. */
    function islActDayStart(ms) {
      const n = Number(ms);
      if (!Number.isFinite(n)) return NaN;
      const date = new Date(n);
      if (Number.isNaN(date.getTime())) return NaN;
      return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
    }

    function islActAddDays(dayMs, delta) {
      const date = new Date(Number(dayMs));
      if (Number.isNaN(date.getTime())) return NaN;
      return new Date(date.getFullYear(), date.getMonth(), date.getDate() + delta).getTime();
    }

    function islActWeekStart(dayMs) {
      const date = new Date(Number(dayMs));
      if (Number.isNaN(date.getTime())) return NaN;
      return islActAddDays(dayMs, -((date.getDay() + 6) % 7));
    }

    function islActShortDate(dayMs) {
      const date = new Date(Number(dayMs));
      if (Number.isNaN(date.getTime())) return '';
      return (date.getMonth() + 1) + '/' + date.getDate();
    }

    function islActFullDate(dayMs) {
      const date = new Date(Number(dayMs));
      if (Number.isNaN(date.getTime())) return '';
      return date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate();
    }

    function islActFormatNumber(value) {
      const n = Number.isFinite(Number(value)) ? Number(value) : 0;
      try { return n.toLocaleString('en-US'); } catch (error) { return String(n); }
    }

    function islActTimestamp(value) {
      const raw = Number(value);
      if (!Number.isFinite(raw) || raw <= 0) return NaN;
      // The controller publishes milliseconds. Accept epoch seconds too so a
      // host-side format change degrades to a correct date instead of 1970.
      return raw < 100000000000 ? raw * 1000 : raw;
    }

    /**
     * Pure projection from host session/workspace snapshots to the card model.
     * Only IDs listed by the host count as sessions; byId may also contain
     * retained subagent rows that never belonged in the user's totals.
     * Blank drafts are not sessions yet. A missing/retired selected project
     * falls back to "all" without mutating the menu state.
     */
    function islBuildActivityModel(input) {
      const source = input && typeof input === 'object' ? input : {};
      const ids = Array.isArray(source.ids) ? source.ids : [];
      const byId = source.byId && typeof source.byId === 'object' ? source.byId : {};
      const workspaces = Array.isArray(source.workspaces) ? source.workspaces : [];
      const copy = source.copy && typeof source.copy === 'object' ? source.copy : ISL_ACTIVITY_TEXT.zh;
      const nowMs = Number.isFinite(Number(source.nowMs)) ? Number(source.nowMs) : Date.now();
      const today = islActDayStart(nowMs);
      const tomorrow = islActAddDays(today, 1);
      const rangeDays = source.range === '7d' ? 7 : source.range === '30d' ? 30 : null;
      const rangeStart = rangeDays === null ? -Infinity : islActAddDays(today, -(rangeDays - 1));

      const listed = [];
      const listedKeys = new Set();
      for (let i = 0; i < ids.length; i += 1) {
        const key = ids[i] === undefined || ids[i] === null ? '' : String(ids[i]);
        if (key === '' || listedKeys.has(key)) continue;
        const row = byId[key] !== undefined ? byId[key] : byId[ids[i]];
        if (row === null || row === undefined || typeof row !== 'object' || row.blank === true) continue;
        listedKeys.add(key);
        listed.push({ key: key, row: row });
      }

      const membership = new Map();
      const projectOptions = [];
      for (let i = 0; i < workspaces.length; i += 1) {
        const item = workspaces[i];
        if (item === null || item === undefined || typeof item !== 'object') continue;
        const rawId = item.workspaceId;
        const wid = rawId === undefined || rawId === null ? '' : String(rawId);
        if (wid === '') continue;
        const members = Array.isArray(item.sessionIds) ? item.sessionIds : [];
        const activeMembers = [];
        for (let j = 0; j < members.length; j += 1) {
          const skey = members[j] === undefined || members[j] === null ? '' : String(members[j]);
          if (skey !== '' && listedKeys.has(skey)) activeMembers.push(skey);
        }
        if (activeMembers.length === 0) continue;
        for (let j = 0; j < activeMembers.length; j += 1) {
          if (!membership.has(activeMembers[j])) membership.set(activeMembers[j], wid);
        }
        let title = typeof item.title === 'string' ? item.title.trim() : '';
        if (title === '' && typeof item.path === 'string') {
          const parts = item.path.split(/[\\/]/).filter(Boolean);
          title = parts.length > 0 ? parts[parts.length - 1] : '';
        }
        if (title === '') title = wid;
        projectOptions.push({ id: wid, label: title });
      }

      const rows = listed.map(function (entry) {
        const row = entry.row;
        const ts = islActTimestamp(row.updatedAt);
        const day = Number.isFinite(ts) ? islActDayStart(ts) : NaN;
        return {
          id: entry.key,
          ts: ts,
          day: day,
          workspaceId: membership.has(entry.key) ? membership.get(entry.key) : null,
        };
      });
      let hasUngrouped = false;
      for (let i = 0; i < rows.length; i += 1) {
        if (rows[i].workspaceId === null) { hasUngrouped = true; break; }
      }
      if (hasUngrouped) projectOptions.push({ id: ISL_ACT_UNGROUPED, label: copy.ungrouped || 'Ungrouped' });
      const requestedProject = source.project === undefined || source.project === null ? 'all' : String(source.project);
      let effectiveProject = 'all';
      if (requestedProject !== 'all') {
        for (let i = 0; i < projectOptions.length; i += 1) {
          if (projectOptions[i].id === requestedProject) { effectiveProject = requestedProject; break; }
        }
      }
      const inProject = function (row) {
        if (effectiveProject === 'all') return true;
        if (effectiveProject === ISL_ACT_UNGROUPED) return row.workspaceId === null;
        return row.workspaceId === effectiveProject;
      };
      const inWindow = function (row) {
        return Number.isFinite(row.ts) && row.ts >= rangeStart && row.ts < tomorrow;
      };
      const scoped = rows.filter(function (row) { return inProject(row) && inWindow(row); });

      const days = new Set();
      const activeWorkspaceIds = new Set();
      for (let i = 0; i < scoped.length; i += 1) {
        if (Number.isFinite(scoped[i].day)) days.add(scoped[i].day);
        if (scoped[i].workspaceId !== null) activeWorkspaceIds.add(scoped[i].workspaceId);
      }

      // The heatmap keeps its fixed 26-week calendar context. Other ranges
      // shade cells outside the selected window, including earlier activity,
      // while counts in view still come only from the current project.
      const weekStart = islActWeekStart(today);
      const gridStart = islActAddDays(weekStart, -(ISL_ACT_WEEKS - 1) * 7);
      const countsByDay = new Map();
      for (let i = 0; i < rows.length; i += 1) {
        const row = rows[i];
        if (!inProject(row) || !Number.isFinite(row.day)) continue;
        if (row.day < gridStart || row.day >= tomorrow) continue;
        countsByDay.set(row.day, (countsByDay.get(row.day) || 0) + 1);
      }
      const rawCells = [];
      let maxDayCount = 0;
      let activeHeatDays = 0;
      for (let i = 0; i < ISL_ACT_WEEKS * 7; i += 1) {
        const day = islActAddDays(gridStart, i);
        const future = day > today;
        const visible = !future && (rangeDays === null || day >= rangeStart);
        const count = future ? 0 : countsByDay.get(day) || 0;
        if (visible && count > 0) {
          activeHeatDays += 1;
          if (count > maxDayCount) maxDayCount = count;
          rawCells.push({ day: day, count: count, visible: true });
        } else {
          rawCells.push({ day: day, count: count, visible: false });
        }
      }
      const cells = rawCells.map(function (cell) {
        let level = 0;
        if (cell.visible && cell.count > 0 && maxDayCount > 0) {
          level = Math.min(4, Math.max(1, Math.ceil((cell.count / maxDayCount) * 4)));
        }
        let title = islActFullDate(cell.day) + ' · ';
        if (!cell.visible) title += cell.count > 0 ? copy.outside || 'Outside the selected range' : copy.outside || 'Outside the selected range';
        else title += cell.count > 0 ? (copy.countUnit || function (n) { return n + ' sessions'; })(cell.count) : copy.noSessions || 'No sessions';
        return {
          key: String(cell.day), level: level, muted: !cell.visible, title: title, count: cell.count, day: cell.day,
        };
      });

      let buckets = [];
      if (rangeDays === null) {
        for (let i = 0; i < ISL_ACT_WEEKS; i += 1) {
          const start = islActAddDays(weekStart, -(ISL_ACT_WEEKS - 1 - i) * 7);
          const end = islActAddDays(start, 7);
          let count = 0;
          for (let j = 0; j < scoped.length; j += 1) {
            if (scoped[j].ts >= start && scoped[j].ts < end) count += 1;
          }
          const label = islActShortDate(start) + ' – ' + islActShortDate(islActAddDays(start, 6));
          buckets.push({ key: String(start), start: start, count: count, short: islActShortDate(start), title: label + ' · ' + (copy.countUnit || String)(count) });
        }
      } else {
        const daily = new Map();
        for (let i = 0; i < scoped.length; i += 1) {
          if (Number.isFinite(scoped[i].day)) daily.set(scoped[i].day, (daily.get(scoped[i].day) || 0) + 1);
        }
        for (let i = 0; i < rangeDays; i += 1) {
          const start = islActAddDays(rangeStart, i);
          const count = daily.get(start) || 0;
          const label = islActShortDate(start);
          buckets.push({ key: String(start), start: start, count: count, short: label, title: islActFullDate(start) + ' · ' + (copy.countUnit || String)(count) });
        }
      }
      let peak = 0;
      let trendTotal = 0;
      for (let i = 0; i < buckets.length; i += 1) {
        if (buckets[i].count > peak) peak = buckets[i].count;
        trendTotal += buckets[i].count;
      }
      const trendTitle = rangeDays === null
        ? copy.trendWeekly || 'Last 26 weeks'
        : rangeDays === 30 ? copy.trend30 || 'Last 30 days' : copy.trend7 || 'Last 7 days';
      return {
        effectiveProject: effectiveProject,
        options: projectOptions,
        counts: { sessions: scoped.length, activeDays: days.size, activeWorkspaces: activeWorkspaceIds.size },
        heat: { cells: cells, activeDays: activeHeatDays, maxDayCount: maxDayCount },
        trend: { buckets: buckets, peak: peak, total: trendTotal, title: trendTitle },
      };
    }

    function IslActGlyph(props) {
      const name = props && props.name ? props.name : 'sessions';
      const shared = {
        width: props && props.size ? props.size : 12, height: props && props.size ? props.size : 12,
        viewBox: '0 0 16 16', fill: 'none', stroke: 'currentColor', strokeWidth: 1.45,
        strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false,
      };
      if (name === 'sessions') {
        return h('svg', shared,
          h('path', { d: 'M2.8 3.3h10.4v7.1H7.1l-2.9 2.1v-2.1H2.8z' }),
          h('path', { d: 'M5.2 6.1h5.6M5.2 8.2h3.4' }));
      }
      if (name === 'days') {
        return h('svg', shared,
          h('rect', { x: 2.4, y: 3.3, width: 11.2, height: 10, rx: 2.1 }),
          h('path', { d: 'M5.1 2.3v2.2M10.9 2.3v2.2M2.6 6.3h10.8' }),
          h('path', { d: 'M8 8.2v2.5l1.6 1', strokeWidth: 1.25 }));
      }
      if (name === 'workspaces') {
        return h('svg', shared,
          h('path', { d: 'M2.4 5.1c0-.8.6-1.4 1.4-1.4h3l1.4 1.7h4c.8 0 1.4.6 1.4 1.4v4.7c0 .8-.6 1.4-1.4 1.4H3.8c-.8 0-1.4-.6-1.4-1.4z' }),
          h('path', { d: 'M2.7 7.6h10.8' }));
      }
      if (name === 'folder') {
        return h('svg', shared,
          h('path', { d: 'M2.2 4.5c0-.6.5-1.1 1.1-1.1h3.1l1.4 1.5h4.9c.6 0 1.1.5 1.1 1.1v5.1c0 .8-.6 1.4-1.4 1.4H3.6c-.8 0-1.4-.6-1.4-1.4z' }));
      }
      if (name === 'chevron') {
        return h('svg', { width: 10, height: 10, viewBox: '0 0 10 10', fill: 'none', 'aria-hidden': true, focusable: false },
          h('path', { d: 'M2.1 3.8 5 6.7l2.9-2.9', stroke: 'currentColor', strokeWidth: 1.25, strokeLinecap: 'round', strokeLinejoin: 'round' }));
      }
      return null;
    }

    const ISL_ACT_CARD_GAP = { compact: 16, comfortable: 18 };
    const ISL_ACT_CARD_ESTIMATE = { compact: 299, comfortable: 321 };
    const ISL_ACT_CARD_HEIGHT = new Map();
    let islActBound = null;
    let islActToken = 0;

    function islActReleaseHost() {
      const bound = islActBound;
      if (bound === null) return;
      islActBound = null;
      try {
        bound.host.removeAttribute('data-isl-act-ready');
        bound.seat.removeAttribute('data-isl-act-seat');
        bound.seat.style.removeProperty('--isl-act-push');
        bound.seat.style.removeProperty('--isl-act-shift');
        bound.brand.removeAttribute('data-isl-act-brand');
        bound.hero.removeAttribute('data-isl-act-hero');
      } catch (error) { /* the host may already have been detached */ }
    }

    function islActCardEstimate(density) {
      // Overview and trend share one responsive outer size. Keep one measured
      // height per density too: switching tabs must never move the welcome stack.
      if (ISL_ACT_CARD_HEIGHT.has(density)) return ISL_ACT_CARD_HEIGHT.get(density);
      return ISL_ACT_CARD_ESTIMATE[density] || ISL_ACT_CARD_ESTIMATE.compact;
    }

    function islActRememberCardHeight(density, measured) {
      if ((density !== 'compact' && density !== 'comfortable')
        || !Number.isFinite(measured) || !(measured > 0)) return false;
      if (ISL_ACT_CARD_HEIGHT.has(density)
        && Math.abs(ISL_ACT_CARD_HEIGHT.get(density) - measured) < 0.1) return false;
      ISL_ACT_CARD_HEIGHT.set(density, measured);
      return true;
    }

    /**
     * Composes the welcome screen as one centred group: activity card, a calm
     * gap, then the real workspace row + composer stack. The decorative
     * "explore" brand row is only hidden while the card is actually mounted.
     * The host's flex-centred seat is nudged with margin-top, never transform.
     * A margin of card+gap makes its flex outer box exactly as tall as the
     * combined composition. That host rectangle starts below the app chrome,
     * so its own centre sits lower than the window's centre. Shift both the
     * card and the real seat by the same relative offset to balance the air
     * against the viewport; keep it clamped inside the host on short windows.
     */
    function islReadActivityLayout(tab) {
      if (typeof document === 'undefined') return null;
      const hosts = document.querySelectorAll('[data-conversation-content][data-content-phase="hero"]');
      let host = null;
      let rect = null;
      for (let i = 0; i < hosts.length; i += 1) {
        const candidate = hosts[i];
        const box = candidate.getBoundingClientRect();
        if (box.width > 0 && box.height > 0) { host = candidate; rect = box; break; }
      }
      if (host === null || rect === null || !(rect.width > 0) || !(rect.height > 0)) { islActReleaseHost(); return null; }
      const seat = host.querySelector('[data-composer-seat]');
      const hero = seat === null ? null : seat.querySelector('[class*="composerHero"]');
      const headline = hero === null ? null : hero.querySelector('[class*="headline"]');
      const brand = headline === null ? null : headline.parentElement && headline.parentElement.parentElement;
      const card = seat === null ? null : seat.querySelector('[data-composer-card]');
      const cardRect = card === null ? null : card.getBoundingClientRect();
      if (seat === null || hero === null || brand === null || brand === seat
        || brand.contains(seat) || !brand.contains(headline)
        || brand.querySelector('[data-composer-card], [data-composer-dock]') !== null
        || card === null || cardRect === null || cardRect.width < 320 || !(cardRect.height > 0)) {
        islActReleaseHost();
        return null;
      }
      if (islActBound === null || islActBound.host !== host || islActBound.seat !== seat || islActBound.brand !== brand
        || islActBound.hero !== hero || islActBound.card !== card) {
        islActReleaseHost();
        brand.setAttribute('data-isl-act-brand', '1');
        hero.setAttribute('data-isl-act-hero', '1');
        islActToken += 1;
        islActBound = { host: host, seat: seat, brand: brand, hero: hero, card: card, token: islActToken };
      }
      // Hidden brand + current margin let us measure the real visible stack.
      const seatRect = seat.getBoundingClientRect();
      if (seatRect.width <= 0 || seatRect.height <= 0) { islActReleaseHost(); return null; }
      const padBottom = parseFloat(window.getComputedStyle(hero).paddingBottom);
      const pad = Number.isFinite(padBottom) ? padBottom : 0;
      // The real host can reserve its bottom breathing room as either hero
      // padding or the dock's bottom margin. Measure the visible dock edge
      // instead of assuming where that trailing space lives, so viewport
      // centring balances the ink on screen rather than an invisible margin.
      const dock = seat.querySelector('[data-composer-dock]');
      const dockRect = dock === null ? null : dock.getBoundingClientRect();
      const visibleDock = dockRect !== null && dockRect.height > 0
        && dockRect.bottom > seatRect.top && dockRect.bottom <= seatRect.bottom + 0.5;
      const stackHeight = Math.max(0, visibleDock
        ? dockRect.bottom - seatRect.top
        : seatRect.height - pad);
      const trailingInset = Math.max(0, seatRect.height - stackHeight);
      const preferComfortable = rect.height >= 900 && rect.width >= 620;
      let density = preferComfortable ? 'comfortable' : 'compact';
      let cardHeight = islActCardEstimate(density);
      let gap = ISL_ACT_CARD_GAP[density];
      let air = (rect.height - (cardHeight + gap + stackHeight)) / 2;
      if (density === 'comfortable' && air < 12) {
        density = 'compact';
        cardHeight = islActCardEstimate(density);
        gap = ISL_ACT_CARD_GAP[density];
        air = (rect.height - (cardHeight + gap + stackHeight)) / 2;
      }
      if (!Number.isFinite(air) || air < 12) { islActReleaseHost(); return null; }
      // Translating here with a transform would turn the seat into a containing
      // block for fixed popups. The margin expands the centred flex item by
      // the card, gap and any trailing inset that is not part of the visible
      // stack, so the host gives the visible composition equal air above and
      // below inside its available height.
      seat.style.setProperty('--isl-act-push', (cardHeight + gap + trailingInset).toFixed(2) + 'px');
      // The host already gives the visible stack equal air inside the space it
      // actually occupies. When a bottom panel takes part of the viewport, that
      // host-centred position is the balanced one; never push the stack down
      // towards the panel just to chase the centre of the full window.
      const totalHeight = cardHeight + gap + stackHeight;
      const hostTop = rect.top + air;
      const viewportTop = (window.innerHeight - totalHeight) / 2;
      let top = hostTop;
      // Without a bottom panel, the app bar leaves the host centre below the
      // viewport centre. Only in that case lift the stack to the viewport's
      // optical centre. If the viewport centre lies lower than the host centre
      // (as with the bottom panel open), keep the host-centred position.
      if (Number.isFinite(viewportTop) && viewportTop < hostTop) {
        top = Math.max(rect.top, viewportTop);
      }
      const shift = top - hostTop;
      seat.style.setProperty('--isl-act-shift', shift.toFixed(2) + 'px');
      seat.setAttribute('data-isl-act-seat', '1');
      // The welcome card is a sibling of the composer, not a second column.
      // Borrow the composer's measured border box instead of inventing a
      // separate max-width: both boxes are border-box, so their two edges stay
      // flush through window, sidebar, right-panel and workspace changes.
      const width = cardRect.width;
      return {
        host: host,
        token: islActBound.token,
        left: cardRect.left,
        top: top,
        width: width,
        density: density,
        height: cardHeight,
        air: air,
      };
    }

    function islActSameLayout(a, b) {
      if (a === b) return true;
      if (a === null || b === null || a === undefined || b === undefined) return false;
      return a.host === b.host && a.token === b.token
        && a.density === b.density && Math.abs(a.width - b.width) < 0.02
        && Math.abs(a.left - b.left) < 0.02 && Math.abs(a.top - b.top) < 0.2
        && Math.abs(a.height - b.height) < 0.2;
    }

    function islActLayoutIsLive(layout) {
      const bound = islActBound;
      return layout !== null && layout !== undefined && bound !== null
        && layout.host === bound.host && layout.token === bound.token
        && bound.host.isConnected && bound.host.getAttribute('data-content-phase') === 'hero';
    }

    function IslandsActivityPanel(props) {
      const useSessions = props.useSessions;
      const useWorkspaces = props.useWorkspaces;
      const active = useLocale() ?? 'en';
      const copy = String(active).toLowerCase().startsWith('zh') ? ISL_ACTIVITY_TEXT.zh : ISL_ACTIVITY_TEXT.en;
      const [layout, setLayout] = React.useState(null);
      const [today, setToday] = React.useState(function () { return islActDayStart(Date.now()); });
      const [tab, setTab] = React.useState('overview');
      const tabRef = React.useRef(tab);
      tabRef.current = tab;
      const cardRef = React.useRef(null);
      const [projectFilter, setProjectFilter] = React.useState('all');
      const [rangeFilter, setRangeFilter] = React.useState('all');
      const sessionIds = useSessions(function (state) { return state?.ids; });
      const sessionById = useSessions(function (state) { return state?.byId; });
      const workspaceItems = useWorkspaces(function (state) { return state?.items; });

      React.useEffect(function () {
        let frame = 0;
        let disposed = false;
        // Follow the host (sidebar/right-panel shifts), the composer stack
        // (multi-line input growth) and the card itself (responsive width).
        // Window resize alone misses layout changes that keep the viewport still.
        const observedNodes = new Map();
        const sync = function () {
          frame = 0;
          if (disposed) return;
          // A host-data update can make the header wrap (for example a longer
          // workspace name) without resizing the viewport or the composer.
          // Re-read the mounted card whenever its rendered width still matches
          // the composer. On a width/density change, leave measurement to the
          // post-commit observer below so the old box cannot poison the cache.
          const node = cardRef.current;
          const mounted = islActBound;
          if (node !== null && node.isConnected && mounted !== null && mounted.card.isConnected) {
            const renderedWidth = parseFloat(node.style.width);
            const composerWidth = mounted.card.getBoundingClientRect().width;
            if (Number.isFinite(renderedWidth) && Math.abs(renderedWidth - composerWidth) < 0.05) {
              islActRememberCardHeight(node.getAttribute('data-density'), node.offsetHeight);
            }
          }
          const next = islReadActivityLayout(tabRef.current);
          if (observer !== null) {
            const active = islActBound;
            const targets = active === null ? [] : [active.host, active.seat, active.card];
            observedNodes.forEach(function (node) {
              if (targets.includes(node)) return;
              try { observer.unobserve(node); } catch (error) { /* detached */ }
              observedNodes.delete(node);
            });
            targets.forEach(function (node) {
              if (node === null || observedNodes.has(node)) return;
              try { observer.observe(node); observedNodes.set(node, true); } catch (error) { /* measurement timer remains */ }
            });
          }
          setLayout(function (prev) { return islActSameLayout(prev, next) ? prev : next; });
        };
        const schedule = function () {
          if (frame !== 0 || disposed) return;
          frame = window.requestAnimationFrame(sync);
        };
        let observer = null;
        let phaseObserver = null;
        if (typeof ResizeObserver === 'function') {
          observer = new ResizeObserver(schedule);
          try { observer.observe(document.documentElement); observer.observe(document.body); } catch (error) { /* measurement timer remains */ }
        }
        // Route/phase switches are React commits, not resizes. Observe the host
        // contract itself and release the overlay in the mutation microtask,
        // before the browser can paint the destination conversation. Ignore
        // message streaming outside the bound hero host; the timer stays as a
        // fallback for hosts that cannot be observed.
        if (typeof MutationObserver === 'function') {
          phaseObserver = new MutationObserver(function (records) {
            if (disposed) return;
            const bound = islActBound;
            for (let i = 0; i < records.length; i += 1) {
              const record = records[i];
              if (record.type === 'attributes') { sync(); return; }
              if (bound !== null) {
                if (!bound.host.isConnected || record.target === bound.host || bound.host.contains(record.target)) { sync(); return; }
                for (let j = 0; j < record.addedNodes.length; j += 1) {
                  const node = record.addedNodes[j];
                  if (node.nodeType === 1 && (node.matches('[data-conversation-content][data-content-phase="hero"]')
                    || node.querySelector('[data-conversation-content][data-content-phase="hero"]'))) { sync(); return; }
                }
              } else {
                for (let j = 0; j < record.addedNodes.length; j += 1) {
                  const node = record.addedNodes[j];
                  if (node.nodeType === 1 && (node.matches('[data-conversation-content], [data-composer-seat], [data-composer-card]')
                    || node.querySelector('[data-conversation-content], [data-composer-seat], [data-composer-card]'))) { sync(); return; }
                }
              }
            }
          });
          try {
            phaseObserver.observe(document.body, {
              subtree: true, childList: true, attributes: true,
              attributeFilter: ['data-content-phase', 'data-conversation-content'],
            });
          } catch (error) { /* measurement timer remains */ }
        }
        window.addEventListener('resize', schedule);
        window.addEventListener('islands:workspace-collapsed', schedule);
        // Phase changes are attributes on an ancestor, not a resize. Poll the
        // cheap selector directly: unlike rAF this also runs when a window is
        // backgrounded, so an empty draft can never keep a stale overlay.
        const timer = window.setInterval(sync, 250);
        // Read once immediately after commit; rAF is only for coalescing later updates.
        sync();
        return function () {
          disposed = true;
          window.clearInterval(timer);
          window.removeEventListener('resize', schedule);
          window.removeEventListener('islands:workspace-collapsed', schedule);
          if (observer !== null) observer.disconnect();
          if (phaseObserver !== null) phaseObserver.disconnect();
          if (frame !== 0) window.cancelAnimationFrame(frame);
          islActReleaseHost();
        };
      }, []);

      // The overlay lives in shell.overlay while the hero host lives in the
      // conversation tree. Only mark the host paintable after React has
      // committed the matching layout token; the CSS gate uses this mark, so
      // an old fixed card cannot leak across a host replacement even when the
      // two DOM trees commit in different orders.
      React.useLayoutEffect(function () {
        if (!islActLayoutIsLive(layout)) return undefined;
        const host = layout.host;
        host.setAttribute('data-isl-act-ready', '1');
        return function () {
          try {
            if (host.getAttribute('data-isl-act-ready') === '1') host.removeAttribute('data-isl-act-ready');
          } catch (error) { /* the host may already have been detached */ }
        };
      }, [layout]);

      // CSS heights are deterministic, but header wrapping differs by locale,
      // width and host data. Cache the real rendered border-box height and
      // rerun the centring maths if an estimate was off. A layout effect commits
      // the correction before paint; observing the card itself also catches
      // content-driven height changes that do not resize the host or viewport.
      // offsetHeight ignores the entry animation's transform.
      React.useLayoutEffect(function () {
        const node = cardRef.current;
        if (layout === null || node === null) return undefined;
        const measure = function () {
          if (!node.isConnected) return;
          const measured = node.offsetHeight;
          if (!islActRememberCardHeight(layout.density, measured)) return;
          const next = islReadActivityLayout(tab);
          setLayout(function (prev) { return islActSameLayout(prev, next) ? prev : next; });
        };
        measure();
        let observer = null;
        if (typeof ResizeObserver === 'function') {
          observer = new ResizeObserver(measure);
          try { observer.observe(node); } catch (error) { /* timer sync remains */ }
        }
        return function () { if (observer !== null) observer.disconnect(); };
      }, [layout, tab, active]);

      React.useEffect(function () {
        const timer = window.setInterval(function () {
          const next = islActDayStart(Date.now());
          setToday(function (prev) { return prev === next ? prev : next; });
        }, 30000);
        return function () { window.clearInterval(timer); };
      }, []);

      const hidden = !islActLayoutIsLive(layout);
      const model = React.useMemo(function () {
        if (hidden) return null;
        return islBuildActivityModel({
          ids: sessionIds, byId: sessionById, workspaces: workspaceItems,
          project: projectFilter, range: rangeFilter, nowMs: today, copy: copy,
        });
      }, [hidden, sessionIds, sessionById, workspaceItems, projectFilter, rangeFilter, today, copy]);
      if (hidden || model === null) return null;

      const tabs = ISL_ACT_TABS.map(function (item) {
        const label = item.id === 'overview' ? copy.overview : copy.trend;
        return h('button', {
          key: item.id, type: 'button', role: 'tab', id: 'isl-act-tab-' + item.id,
          className: 'isl-actTab', 'aria-selected': tab === item.id ? 'true' : 'false',
          'aria-controls': 'isl-act-view', onClick: function () { setTab(item.id); },
        }, label);
      });
      const ranges = ISL_ACT_RANGES.map(function (item) {
        const label = item.id === 'all' ? copy.allRange : item.id === '30d' ? copy.thirtyDays : copy.sevenDays;
        return h('button', {
          key: item.id, type: 'button', className: 'isl-actRangeBtn',
          'aria-pressed': rangeFilter === item.id ? 'true' : 'false', onClick: function () { setRangeFilter(item.id); },
        }, label);
      });
      const options = [h('option', { key: 'all', value: 'all' }, copy.allProjects)].concat(model.options.map(function (item) {
        return h('option', { key: item.id, value: item.id }, item.label);
      }));
      const controls = h('div', { className: 'isl-actControls' },
        h('label', { className: 'isl-actSelectWrap', title: copy.project },
          h('span', { className: 'isl-actSelectIcon' }, h(IslActGlyph, { name: 'folder', size: 12 })),
          h('select', {
            className: 'isl-actSelect', 'aria-label': copy.project, title: copy.project,
            value: model.effectiveProject, onChange: function (event) { setProjectFilter(event.target.value); },
          }, options),
          h('span', { className: 'isl-actSelectChevron' }, h(IslActGlyph, { name: 'chevron', size: 10 }))),
        h('div', { className: 'isl-actRange', role: 'group', 'aria-label': copy.range }, ranges));

      const statDefs = [
        { id: 'sessions', label: copy.sessions, value: model.counts.sessions },
        { id: 'days', label: copy.activeDays, value: model.counts.activeDays },
        { id: 'workspaces', label: copy.activeWorkspaces, value: model.counts.activeWorkspaces },
      ];
      const stats = h('div', { className: 'isl-actStats' }, statDefs.map(function (item) {
        return h('div', { key: item.id, className: 'isl-actStat', 'data-accent': item.id },
          h('div', { className: 'isl-actStatLabel' },
            h('span', { className: 'isl-actStatIcon' }, h(IslActGlyph, { name: item.id, size: 12 })),
            h('span', null, item.label)),
          h('div', { className: 'isl-actStatValue' }, islActFormatNumber(item.value)));
      }));

      let viz = null;
      if (tab === 'overview') {
        viz = h('div', { className: 'isl-actHeat', role: 'img', 'aria-label': copy.heatmapAria(model.heat.activeDays) },
          h('div', { className: 'isl-actGrid' }, model.heat.cells.map(function (cell) {
            return h('span', {
              key: cell.key, className: 'isl-actCell', 'data-level': String(cell.level),
              'data-muted': cell.muted ? '1' : undefined, title: cell.title,
            });
          })));
      } else {
        const buckets = model.trend.buckets;
        const peak = model.trend.peak;
        const bars = buckets.map(function (bucket) {
          const style = { height: bucket.count === 0 ? '2px' : 'max(5px, ' + Math.max(0, Math.min(100, bucket.count / Math.max(1, peak) * 100)).toFixed(2) + '%)' };
          return h('span', {
            key: bucket.key, className: 'isl-actBar', role: 'img', 'aria-label': bucket.title, title: bucket.title,
            'data-zero': bucket.count === 0 ? '1' : undefined, style: style,
          });
        });
        const axisLabels = rangeFilter === '7d' && buckets.length === 7
          ? buckets.map(function (bucket) { return bucket.short; })
          : [buckets[0]?.short || '', buckets[Math.floor(buckets.length / 2)]?.short || '', buckets[buckets.length - 1]?.short || ''];
        viz = h('div', { className: 'isl-actTrend', 'data-buckets': String(buckets.length) },
          h('div', { className: 'isl-actTrendHead' },
            h('span', null, model.trend.title),
            h('span', { className: 'isl-actTrendSummary' }, copy.peak + ' ' + islActFormatNumber(peak) + '  ·  ' + copy.total + ' ' + islActFormatNumber(model.trend.total))),
          h('div', { className: 'isl-actBars', role: 'group', 'aria-label': copy.trendAria(model.trend.title, peak, model.trend.total) }, bars),
          h('div', { className: 'isl-actAxis', 'aria-hidden': true }, axisLabels.map(function (label, index) { return h('span', { key: index }, label); })));
      }

      return h('section', {
        ref: cardRef, className: 'isl-activity', 'data-isl-activity': '1', 'data-layout-token': layout.token, 'data-density': layout.density, 'data-tab': tab,
        role: 'region', 'aria-label': copy.region, style: { left: layout.left, top: layout.top, width: layout.width },
      },
        h('div', { className: 'isl-actHeader' },
          h('div', { className: 'isl-actTabs', role: 'tablist', 'aria-label': copy.views }, tabs),
          controls),
        stats,
        h('div', { className: 'isl-actViz', id: 'isl-act-view', role: 'tabpanel', 'aria-labelledby': 'isl-act-tab-' + tab }, viz),
        // Both captions share one grid cell: the shorter one never collapses
        // when the other wraps, including under custom font metrics.
        h('div', { className: 'isl-actFootnote' },
          h('span', { className: 'isl-actFootItem', 'data-active': tab === 'overview' ? '1' : undefined, 'aria-hidden': tab === 'overview' ? undefined : 'true' }, copy.footnoteHeat),
          h('span', { className: 'isl-actFootItem', 'data-active': tab === 'trend' ? '1' : undefined, 'aria-hidden': tab === 'trend' ? undefined : 'true' }, copy.footnoteTrend)));
    }

    /** Window chrome strip above the islands; owns the workspace toggle. */
    function IslandsTopBar() {
      const active = useLocale() ?? 'en';
      const copy = String(active).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
      const [collapsed, setCollapsed] = React.useState(
        () => document.body.hasAttribute(WORKSPACE_ATTR),
      );
      React.useEffect(() => {
        const onState = (event) => setCollapsed(Boolean(event.detail));
        window.addEventListener('islands:workspace-collapsed', onState);
        return () => window.removeEventListener('islands:workspace-collapsed', onState);
      }, []);
      const label = collapsed ? copy.topbarExpand : copy.topbarCollapse;
      return h(
        'header',
        { className: 'isl-topbar', 'data-islands-topbar': '' },
        h('div', { className: 'isl-topbarLead', 'aria-hidden': true }),
        h(
          'button',
          {
            type: 'button',
            className: 'isl-topbarToggle',
            'data-islands-topbar-toggle': '',
            'aria-label': withShortcut(label, 'sidebar.left.toggle'),
            'aria-expanded': !collapsed,
            title: withShortcut(label, 'sidebar.left.toggle'),
            onClick: () => toggleWorkspace(),
          },
          h(PanelGlyph),
        ),
        h('div', { className: 'isl-topbarDrag', 'aria-hidden': true }),
        h(RightPanelToggle),
      );
    }

    function IslandsLogo({ size = 30 }) {
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 40 40', fill: 'none', 'aria-hidden': true, focusable: 'false', className: 'isl-brandMark' },
        h(
          'defs',
          null,
          h(
            'linearGradient',
            { id: 'islBrandAura', x1: 4, y1: 2, x2: 36, y2: 39, gradientUnits: 'userSpaceOnUse' },
            h('stop', { offset: '0', style: { stopColor: 'var(--isl-accent, #4176e6)' } }),
            h('stop', { offset: '.52', style: { stopColor: 'color-mix(in srgb, var(--isl-accent, #4176e6) 80%, #151a24)' } }),
            h('stop', { offset: '1', style: { stopColor: 'color-mix(in srgb, var(--isl-accent, #4176e6) 46%, #151a24)' } }),
          ),
        ),
        h('rect', { x: 1, y: 1, width: 38, height: 38, rx: 12, fill: 'url(#islBrandAura)' }),
        h('rect', { x: 1.75, y: 1.75, width: 36.5, height: 36.5, rx: 11.25, stroke: '#fff', strokeOpacity: '.3', strokeWidth: 1.5 }),
        h('path', { d: 'M20 8 32 14 20 20 8 14 20 8Z', fill: '#fff', fillOpacity: '.2', stroke: '#fff', strokeWidth: 2, strokeLinejoin: 'round' }),
        h('path', { d: 'M8 19.5 20 25.5 32 19.5', stroke: '#fff', strokeWidth: 2.1, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        h('path', { d: 'M8 25 20 31 32 25', stroke: '#fff', strokeWidth: 2.1, strokeLinecap: 'round', strokeLinejoin: 'round' }),
      );
    }

    /** One pinned row: hover reveals unpin + locate, and a clipped title marquees. */
    function PinnedRow({ session, workspaceId, copy, pinIcon }) {
      const titleRef = React.useRef(null);
      const frameRef = React.useRef(0);
      const revealingRef = React.useRef(false);
      const id = session.id ?? session.sessionId;
      const title = String(session.title ?? '').trim() || copy.untitled;

      React.useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

      const place = (left, range) => {
        const element = titleRef.current;
        if (element === null) return;
        if (typeof element.scrollTo === 'function') element.scrollTo({ left, behavior: 'instant' });
        else element.scrollLeft = left;
        if (left > 0) element.dataset.scrolled = '';
        else delete element.dataset.scrolled;
        if (left < range) element.dataset.clipped = '';
        else delete element.dataset.clipped;
      };

      const enter = (event) => {
        if (event?.pointerType === 'touch') return;
        if (titleRef.current === null || revealingRef.current) return;
        revealingRef.current = true;
        cancelAnimationFrame(frameRef.current);
        // Measure after hover has laid out the two action buttons; otherwise
        // the title still has its resting width and the marquee never starts.
        frameRef.current = requestAnimationFrame(() => {
          const element = titleRef.current;
          if (element === null) return;
          const range = element.scrollWidth - element.clientWidth;
          if (range <= 8) return;
          if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            place(range, range);
            return;
          }
          let previous;
          let position = 0;
          const step = (now) => {
            position += previous === undefined ? 0 : (now - previous) * 0.03;
            previous = now;
            place(Math.min(position, range), range);
            if (position < range) frameRef.current = requestAnimationFrame(step);
          };
          frameRef.current = requestAnimationFrame(step);
        });
      };

      const leave = () => {
        revealingRef.current = false;
        cancelAnimationFrame(frameRef.current);
        place(0, 0);
      };

      return h(
        'div',
        {
          className: 'isl-pinnedRow',
          role: 'button',
          tabIndex: 0,
          title,
          onClick: () => uiWorkspaceService?.openSession(id),
          onKeyDown: (event) => {
            if (event.key !== 'Enter' && event.key !== ' ') return;
            event.preventDefault();
            uiWorkspaceService?.openSession(id);
          },
          onPointerEnter: enter,
          onPointerLeave: leave,
        },
        h('span', { className: 'isl-pinnedName', ref: titleRef }, title),
        h(
          'button',
          {
            type: 'button',
            className: 'isl-pinnedPinBtn',
            title: copy.unpin,
            'aria-label': copy.unpin,
            onClick: (event) => {
              event.stopPropagation();
              workspacesService?.unpinSession?.(id).catch?.(() => {});
            },
          },
          pinIcon,
        ),
        h(
          'button',
          {
            type: 'button',
            className: 'isl-pinnedLocate',
            title: copy.locate,
            'aria-label': copy.locate,
            onClick: (event) => {
              event.stopPropagation();
              // Locating also makes the session current. Open first so the
              // switch still happens when the list cannot show the row.
              uiWorkspaceService?.openSession(id);
              revealPinnedSession(id, workspaceId);
            },
          },
          h(LocateGlyph),
        ),
      );
    }

    /**
     * Aggregate pinned sessions above the workspace groups. The block lives
     * in a host div inserted before the DSH workspace list, so it participates
     * in the sidebar flow while rendering as React through a portal.
     */
    function IslandsPinnedSection({ useWorkspaces, useSessions }) {
      const pinnedIds = useWorkspaces((state) => state.pinnedSessionIds ?? []);
      const sessions = useSessions((state) => state.byId ?? {});
      const workspaceItems = useWorkspaces((state) => state.items ?? []);
      const [host, setHost] = React.useState(null);
      const [collapsed, setCollapsed] = React.useState(() => {
        try {
          return window.localStorage.getItem('dsh-islands-ui-plus:pinned-collapsed') === '1';
        } catch {
          return false;
        }
      });
      const lang = useLocale() ?? 'en';
      const copy = String(lang).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;

      React.useEffect(() => {
        let current = null;
        const attach = () => {
          const header = document.querySelector(partSelector('section-header'));
          const tree = document.querySelector(partSelector('tree-body')) ?? document.querySelector(partSelector('list'));
          const target = header?.parentElement ?? tree?.parentElement;
          if (target === null || target === undefined) return;
          let anchor = target.querySelector(':scope > .isl-pinnedHost');
          if (anchor === null || !anchor.isConnected) {
            anchor = document.createElement('div');
            anchor.className = 'isl-pinnedHost';
          }
          // Sit between the New Session row and the Workspace section header.
          if (header !== null && header !== undefined) {
            if (anchor.nextElementSibling !== header) target.insertBefore(anchor, header);
          } else if (tree !== null && tree !== undefined) {
            if (anchor.nextElementSibling !== tree) target.insertBefore(anchor, tree);
          } else {
            target.appendChild(anchor);
          }
          if (current !== anchor) {
            current = anchor;
            setHost(anchor);
          }
        };
        attach();
        const timer = window.setInterval(attach, 800);
        return () => {
          window.clearInterval(timer);
          current?.remove();
        };
      }, []);

      const rows = pinnedIds.map((id) => sessions[id]).filter((session) => session !== undefined);
      const pinIcon = defaultPinIcon();
      if (host === null || rows.length === 0) return null;

      const toggle = () => {
        const next = !collapsed;
        setCollapsed(next);
        try {
          window.localStorage.setItem('dsh-islands-ui-plus:pinned-collapsed', next ? '1' : '0');
        } catch {
          /* ignore */
        }
      };

      return ReactDOM.createPortal(
        h(
          'div',
          { className: 'isl-pinned', 'data-open': collapsed ? undefined : '' },
          h(
            'button',
            {
              type: 'button',
              className: 'isl-pinnedHead',
              'aria-expanded': !collapsed,
              title: copy.pinned,
              onClick: toggle,
            },
            h('span', { className: 'isl-pinnedChevron' }, h(ChevronGlyph)),
            h('span', { className: 'isl-pinnedTitle' }, copy.pinned),
            h('span', { className: 'isl-pinnedCount' }, String(rows.length)),
          ),
          collapsed
            ? null
            : h(
                'div',
                { className: 'isl-pinnedList' },
                rows.map((session) => {
                  const id = session.id ?? session.sessionId;
                  const owner = workspaceItems.find(
                    (item) => Array.isArray(item?.sessionIds) && item.sessionIds.includes(id),
                  );
                  return h(PinnedRow, {
                    key: id,
                    session,
                    workspaceId: owner?.workspaceId,
                    copy,
                    pinIcon,
                  });
                }),
              ),
        ),
        host,
      );
    }

    function WarningGlyph() {
      return h(
        'svg',
        { width: 16, height: 16, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true },
        h('path', { d: 'M8 2.4 14.2 13H1.8L8 2.4Z', stroke: 'currentColor', strokeWidth: 1.4, strokeLinejoin: 'round' }),
        h('path', { d: 'M8 6.4v3', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }),
        h('circle', { cx: 8, cy: 11.3, r: 0.9, fill: 'currentColor' }),
      );
    }

    /** Amber bar at the top of the Glass Cards UI page explaining the auto-disable. */
    function CompatibilityBanner({ copy, compat, onForce }) {
      if (compat.status !== 'missing') return null;
      return h(
        'div',
        { className: 'isl-compatBanner', role: 'alert' },
        h('span', { className: 'isl-compatBannerIcon' }, h(WarningGlyph)),
        h(
          'div',
          { className: 'isl-compatBannerText' },
          h('div', { className: 'isl-compatBannerTitle' }, copy.compatBannerTitle),
          h('div', { className: 'isl-compatBannerBody' }, copy.compatBannerBody),
          h(
            'div',
            { className: 'isl-compatBannerList' },
            h('span', null, `${copy.compatMissing}:`),
            compat.missing.map((selector) => h('code', { key: selector, className: 'isl-compatAnchor' }, selector)),
          ),
          h('div', { className: 'isl-compatBannerHint' }, copy.compatFix),
        ),
        h('button', { type: 'button', className: 'isl-compatBannerAction', onClick: onForce }, copy.compatForce),
      );
    }

    /* ------------------------------------------------------------------
     * Composer dock status bar + 提示音 (chime) panel.
     *
     * Registered into `conversation.composer.dock` (a list seat under the
     * input card), so it rides the real composer surface rather than a
     * floating approximation. Native context numbers come from the same
     * session projections the built-in meter reads; the account balance
     * comes from the host account remote; the token-saver strip reads the
     * local billion-context report when that plugin is serving one.
     * ------------------------------------------------------------------ */

    const ISL_CHIME_KEY = 'dsh-islands-ui-plus:chime';

    const ISL_CHIME_EVENTS = [
      { id: 'start', zh: '任务开始', en: 'Task starts', on: true },
      { id: 'approval', zh: '需要审批', en: 'Approval', on: true },
      { id: 'done', zh: '任务完成', en: 'Task done', on: true },
      { id: 'fail', zh: '任务失败', en: 'Task failed', on: true },
      { id: 'parallel', zh: '并行任务', en: 'Parallel', on: false, recommended: true },
      { id: 'balance', zh: '余额不足', en: 'Low balance', on: true },
    ];

    const ISL_CHIME_TONES = [
      { id: 'glass', zh: '玻璃', en: 'Glass', c1: '#8fb8ff', c2: '#dbe9ff', wave: [6, 14, 20, 12, 8] },
      { id: 'dawn', zh: '晨林', en: 'Dawn', c1: '#67c996', c2: '#d9f2cf', wave: [8, 18, 10, 16, 6] },
      { id: 'stream', zh: '溪流', en: 'Stream', c1: '#5fbbe8', c2: '#cdebfa', wave: [6, 10, 14, 18, 22] },
      { id: 'bamboo', zh: '雨竹', en: 'Rain', c1: '#4fae9e', c2: '#bfe8dc', wave: [10, 16, 8, 14, 18] },
      { id: 'wood', zh: '木铃', en: 'Wood', c1: '#d39f58', c2: '#f2dfc0', wave: [8, 12, 16, 10, 6] },
      { id: 'sea', zh: '海风', en: 'Sea', c1: '#4f8fcb', c2: '#c3d8f2', wave: [6, 12, 20, 14, 8] },
      { id: 'piano', zh: '钢琴', en: 'Piano', c1: '#8a78e3', c2: '#d6ceff', wave: [18, 10, 16, 22, 12], premium: true },
      { id: 'gong', zh: '铜锣', en: 'Gong', c1: '#db9a44', c2: '#f1d3a2', wave: [22, 16, 10, 14, 8] },
      { id: 'station', zh: '基地', en: 'Base', c1: '#dd6a78', c2: '#f2c0c6', wave: [10, 16, 12, 20, 14] },
    ];

    let islChimeAudio = null;

    function islChimeCopy(zh) {
      return zh
        ? {
            context: '上下文',
            account: '账户',
            topUp: '充值',
            topUpTitle: '打开充值页面',
            online: '在线',
            offline: '离线',
            chime: '提示音',
            close: '关闭',
            events: '提醒事件',
            tones: '音色库',
            volume: '音量',
            preview: '试听',
            recommended: '推荐',
            premium: 'Premium',
            note: '彩色音效库：组合音色提亮，让每一次提醒都有自己的光泽。',
            contextTitle: '上下文占用',
            system: '系统',
            tools: '工具',
            messages: '对话',
            saved: '已节省',
            folds: '压缩',
            foldUnit: '次',
            calls: '次调用',
            tok: 'tok',
            saverTitle: 'Billion Context 压缩统计',
          }
        : {
            context: 'context',
            account: 'Account',
            topUp: 'Top up',
            topUpTitle: 'Open top-up page',
            online: 'Online',
            offline: 'Offline',
            chime: 'Chimes',
            close: 'Close',
            events: 'Alert events',
            tones: 'Tone library',
            volume: 'Volume',
            preview: 'Preview',
            recommended: 'Popular',
            premium: 'Premium',
            note: 'A tinted tone library — layered harmonics so every alert lands with a little sheen.',
            contextTitle: 'Context usage',
            system: 'System',
            tools: 'Tools',
            messages: 'Messages',
            saved: 'Saved',
            folds: 'folds',
            foldUnit: '',
            calls: 'calls',
            tok: 'tok',
            saverTitle: 'Billion Context savings',
          };
    }

    function islChimeAudioContext() {
      try {
        const Ctor = window.AudioContext || window.webkitAudioContext;
        if (!Ctor) return null;
        if (islChimeAudio === null || islChimeAudio.state === 'closed') islChimeAudio = new Ctor();
        if (islChimeAudio.state === 'suspended') islChimeAudio.resume().catch(() => {});
        return islChimeAudio;
      } catch (error) {
        return null;
      }
    }

    function islChimeTone(ac, out, freq, start, duration, shape, peak, endFreq) {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = shape || 'sine';
      osc.frequency.setValueAtTime(Math.max(20, freq), start);
      if (typeof endFreq === 'number' && endFreq > 0) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
      }
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + Math.min(0.025, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      osc.connect(gain);
      gain.connect(out);
      osc.start(start);
      osc.stop(start + duration + 0.05);
    }

    function islChimeNoise(ac, out, start, duration, peak, kind, freq, endFreq) {
      const frames = Math.max(256, Math.floor(ac.sampleRate * duration));
      const buffer = ac.createBuffer(1, frames, ac.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < frames; i += 1) data[i] = Math.random() * 2 - 1;
      const source = ac.createBufferSource();
      source.buffer = buffer;
      const filter = ac.createBiquadFilter();
      filter.type = kind || 'bandpass';
      filter.frequency.setValueAtTime(freq || 1200, start);
      if (typeof endFreq === 'number' && endFreq > 0) {
        filter.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
      }
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak), start + duration * 0.22);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
      source.connect(filter);
      filter.connect(gain);
      gain.connect(out);
      source.start(start);
      source.stop(start + duration + 0.05);
    }

    function playIslChime(toneId, volume) {
      const ac = islChimeAudioContext();
      if (ac === null) return;
      try {
        const level = Math.max(0, Math.min(1, (Number(volume) || 0) / 100));
        if (level <= 0) return;
        const out = ac.createGain();
        out.gain.value = 0.3 * level;
        out.connect(ac.destination);
        const t = ac.currentTime + 0.02;
        switch (toneId) {
          case 'dawn':
            islChimeTone(ac, out, 880, t, 0.16, 'sine', 0.5, 1320);
            islChimeTone(ac, out, 990, t + 0.12, 0.2, 'sine', 0.45, 1480);
            islChimeTone(ac, out, 1320, t + 0.26, 0.24, 'sine', 0.32, 1760);
            break;
          case 'stream':
            islChimeNoise(ac, out, t, 0.55, 0.32, 'bandpass', 900, 2200);
            islChimeTone(ac, out, 1180, t, 0.16, 'sine', 0.25, 1560);
            islChimeTone(ac, out, 1480, t + 0.12, 0.2, 'sine', 0.2, 1860);
            islChimeNoise(ac, out, t + 0.2, 0.45, 0.22, 'highpass', 1800, 1200);
            break;
          case 'bamboo':
            islChimeNoise(ac, out, t, 0.08, 0.3, 'bandpass', 2600, 0);
            islChimeTone(ac, out, 1046, t + 0.01, 0.14, 'sine', 0.36, 880);
            islChimeNoise(ac, out, t + 0.18, 0.07, 0.22, 'bandpass', 3000, 0);
            islChimeTone(ac, out, 1174, t + 0.19, 0.16, 'sine', 0.28, 988);
            break;
          case 'wood':
            islChimeTone(ac, out, 740, t, 0.11, 'triangle', 0.5, 640);
            islChimeTone(ac, out, 1110, t, 0.07, 'triangle', 0.24, 0);
            islChimeTone(ac, out, 740, t + 0.13, 0.16, 'triangle', 0.32, 600);
            break;
          case 'sea':
            islChimeNoise(ac, out, t, 1.25, 0.36, 'lowpass', 480, 1100);
            islChimeTone(ac, out, 392, t + 0.1, 0.9, 'sine', 0.14, 330);
            islChimeNoise(ac, out, t + 0.55, 0.7, 0.18, 'bandpass', 700, 320);
            break;
          case 'piano':
            [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
              islChimeTone(ac, out, freq, t + i * 0.09, 0.9 - i * 0.1, 'sine', 0.42 - i * 0.06, 0);
              islChimeTone(ac, out, freq * 2, t + i * 0.09, 0.45, 'sine', 0.1, 0);
            });
            break;
          case 'gong':
            [196, 277.2, 415.3, 587.3, 830.6].forEach((freq, i) => {
              islChimeTone(ac, out, freq, t, 1.8 - i * 0.16, 'sine', 0.4 - i * 0.055, 0);
            });
            islChimeNoise(ac, out, t, 0.25, 0.2, 'bandpass', 1800, 0);
            break;
          case 'station':
            islChimeTone(ac, out, 660, t, 0.14, 'triangle', 0.4, 0);
            islChimeTone(ac, out, 880, t, 0.14, 'sine', 0.24, 0);
            islChimeTone(ac, out, 990, t + 0.14, 0.24, 'triangle', 0.42, 0);
            break;
          case 'glass':
          default:
            islChimeTone(ac, out, 1568, t, 0.85, 'sine', 0.46, 0);
            islChimeTone(ac, out, 2093, t + 0.02, 0.65, 'sine', 0.22, 0);
            islChimeTone(ac, out, 3136, t + 0.04, 0.5, 'sine', 0.1, 0);
            islChimeTone(ac, out, 784, t, 0.5, 'sine', 0.14, 0);
            break;
        }
      } catch (error) {
        /* audio is best-effort and must never break the dock */
      }
    }

    const SLIDER_PREVIEW_KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'];

    function defaultIslChimePrefs() {
      const events = {};
      ISL_CHIME_EVENTS.forEach((event) => { events[event.id] = event.on !== false; });
      return { volume: 100, tone: 'glass', events };
    }

    function readIslChimePrefs() {
      const prefs = defaultIslChimePrefs();
      try {
        const raw = JSON.parse(window.localStorage.getItem(ISL_CHIME_KEY) || 'null');
        if (raw && typeof raw === 'object') {
          if (typeof raw.volume === 'number' && isFinite(raw.volume)) {
            prefs.volume = Math.max(0, Math.min(100, Math.round(raw.volume)));
          }
          if (ISL_CHIME_TONES.some((tone) => tone.id === raw.tone)) prefs.tone = raw.tone;
          if (raw.events && typeof raw.events === 'object') {
            ISL_CHIME_EVENTS.forEach((event) => {
              if (typeof raw.events[event.id] === 'boolean') prefs.events[event.id] = raw.events[event.id];
            });
          }
        }
      } catch (error) {
        /* fall back to defaults */
      }
      return prefs;
    }

    function writeIslChimePrefs(prefs) {
      try {
        window.localStorage.setItem(ISL_CHIME_KEY, JSON.stringify(prefs));
      } catch (error) {
        /* storage may be unavailable in private shells */
      }
    }

    function islDockZh(lang) {
      return String(lang || '').toLowerCase().startsWith('zh');
    }

    function islDockTokens(value) {
      const n = Number(value);
      if (!isFinite(n) || n <= 0) return '0';
      // Promote before the rounded mantissa can reach 1000, so 999,999 reads
      // 1.00M rather than 1000K and 999,995,000 reads 1.00B rather than 1000.00M.
      if (n >= 999995000) return `${(n / 1e9).toFixed(2)}B`;
      if (n >= 999950) return `${(n / 1e6).toFixed(2)}M`;
      if (n >= 1000) return `${(n / 1e3).toFixed(1)}K`;
      return String(Math.round(n));
    }

    function islDockCount(value) {
      const n = Number(value);
      if (!isFinite(n) || n <= 0) return '0';
      return Math.round(n).toLocaleString('en-US');
    }

    function islDockWalletText(wallet) {
      const raw = wallet && wallet.balance;
      if (raw === undefined || raw === null || raw === '') return null;
      const n = Number(raw);
      const currency = wallet.currency || 'CNY';
      if (!isFinite(n)) return null;
      const symbol = currency === 'CNY' ? '¥' : currency === 'USD' ? '$' : `${currency} `;
      const abs = Math.abs(n);
      // Below one cent the host shows "<¥0.01" instead of a rounded zero.
      if (abs > 0 && abs < 0.01) return n < 0 ? `-${symbol}0.01` : `<${symbol}0.01`;
      if (abs === 0) return `${symbol}0.00`;
      // Truncate toward zero at the cent, matching the account card's display.
      const cents = Math.floor(abs * 100 + 1e-7);
      const whole = String(Math.floor(cents / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      const frac = String(cents % 100).padStart(2, '0');
      return `${n < 0 ? '-' : ''}${symbol}${whole}.${frac}`;
    }

    function islDockContextOccupancy(pressure) {
      if (!pressure || typeof pressure !== 'object') return null;
      const windowTokens = Number(pressure.contextWindow);
      if (!isFinite(windowTokens) || windowTokens <= 0) return null;
      const usedTokens = Number(pressure.projectedTokens ?? pressure.pressureTokens) || 0;
      return {
        usedTokens,
        contextWindow: windowTokens,
        percent: Math.max(0, Math.min(100, Math.round((usedTokens / windowTokens) * 100))),
      };
    }

    function islDockAnchorPosition(rect, width, gap, align) {
      const margin = 12;
      const viewportW = Math.max(320, window.innerWidth);
      const w = Math.min(width, viewportW - margin * 2);
      let left = (viewportW - w) / 2;
      let bottom = 72;
      if (rect) {
        if (align === 'right') left = rect.right - w;
        else if (align === 'left') left = rect.left;
        else left = rect.left + rect.width / 2 - w / 2;
        bottom = window.innerHeight - rect.top + gap;
      }
      return {
        left: Math.round(Math.max(margin, Math.min(left, viewportW - w - margin))),
        bottom: Math.round(Math.max(margin, bottom)),
        width: Math.round(w),
      };
    }

    function islDockService(name) {
      const host = typeof pluginCtx !== 'undefined' && pluginCtx ? pluginCtx : null;
      if (host === null) return undefined;
      try {
        if (typeof host.get === 'function') {
          const value = host.get(name);
          if (value !== undefined && value !== null) return value;
        }
      } catch (error) {
        /* service not injected on this host */
      }
      try {
        return host[name];
      } catch (error) {
        return undefined;
      }
    }

    function islDockPersistOpen(url) {
      const target = typeof url === 'string' && /^https?:\/\//i.test(url)
        ? url
        : 'https://platform.deepseek.com/top_up';
      try {
        window.open(target, '_blank', 'noopener,noreferrer');
      } catch (error) {
        /* ignore */
      }
    }

    function useIslNoopProjection() { return undefined; }
    function useIslNoopSession() { return undefined; }

    /* --- Session dashboard -------------------------------------------------
     * The dock is mounted by DOM injection (WorkBuddy mode never renders the
     * composer.dock slot), so slot-injected `useProjection` is unavailable.
     * This bridge reads the SAME real session projections the native pills
     * use, straight from the uiSession service: its `adapter.current` binding
     * exposes `keyedHooks.projection(key)` -> an ObservableSnapshot with
     * getSnapshot()/subscribe(). Values are cached module-wide and exposed
     * through a React hook so the dashboard always shows live figures. */
    // Set by an optional `uiSession` injection in apply(): the dashboard
    // bridge should not depend on ctx.get resolving an un-injected service.
    let islUiSessionRef = null;

    const islDashKeys = ['contextPressure', 'contextBreakdown', 'tokenUsage', 'sessionStats'];
    const islDashState = { contextPressure: null, contextBreakdown: null, tokenUsage: null, sessionStats: null };
    const islDashListeners = new Set();
    let islDashDispose = null;

    function islDashNotify() {
      for (const listener of islDashListeners) {
        try { listener(); } catch (error) {}
      }
    }

    function islDashAssign(key, value) {
      if (islDashState[key] !== value) {
        islDashState[key] = value;
        islDashNotify();
      }
    }

    function islDashConnect() {
      if (islDashDispose) return islDashDispose;
      const uiSession = islDockService('uiSession') || islUiSessionRef;
      if (!uiSession || !uiSession.adapter || !uiSession.adapter.current) return null;
      const current = uiSession.adapter.current;
      let faceOffs = [];
      const bind = () => {
        for (const off of faceOffs) { try { off(); } catch (error) {} }
        faceOffs = [];
        const binding = current.value;
        for (const key of islDashKeys) {
          let face = null;
          try {
            const projection = binding && binding.keyedHooks && binding.keyedHooks.projection;
            if (typeof projection === 'function') face = projection(key);
          } catch (error) { face = null; }
          if (!face || typeof face.subscribe !== 'function') { islDashAssign(key, null); continue; }
          try { islDashAssign(key, typeof face.getSnapshot === 'function' ? face.getSnapshot() : null); }
          catch (error) { islDashAssign(key, null); }
          // ObservableSnapshot.subscribe follows useSyncExternalStore: the
          // callback carries no value; read it back through getSnapshot().
          try {
            faceOffs.push(face.subscribe(() => {
              try { islDashAssign(key, typeof face.getSnapshot === 'function' ? face.getSnapshot() : null); }
              catch (error) {}
            }));
          } catch (error) {}
        }
      };
      let currentOff = null;
      try { currentOff = current.subscribe(bind); } catch (error) { currentOff = null; }
      bind();
      islDashDispose = () => {
        if (currentOff) { try { currentOff(); } catch (error) {} }
        for (const off of faceOffs) { try { off(); } catch (error) {} }
        islDashDispose = null;
      };
      return islDashDispose;
    }

    function useIslDashProjection(key) {
      const [, force] = React.useState(0);
      React.useEffect(() => {
        islDashConnect();
        const listener = () => force((n) => n + 1);
        islDashListeners.add(listener);
        return () => { islDashListeners.delete(listener); };
      }, []);
      return islDashState[key];
    }

    function islDashCopy(zh) {
      if (zh) {
        return {
          title: '会话仪表盘', dashboard: '仪表盘', context: '上下文占用', cacheHit: '缓存命中率',
          tokenUsage: 'Token 用量', sessionStats: '会话统计', uncached: '未缓存输入', cacheRead: '缓存读取',
          cacheWrite: '缓存写入', output: '输出', total: '合计', turns: '轮次', steps: '步数',
          firstToken: '首字延迟', decodeSpeed: '解码速度', noData: '暂无数据', close: '关闭',
          system: '系统', tools: '工具', messages: '对话',
        };
      }
      return {
        title: 'Session dashboard', dashboard: 'Dashboard', context: 'Context', cacheHit: 'Cache hit',
        tokenUsage: 'Token usage', sessionStats: 'Session stats', uncached: 'Uncached input', cacheRead: 'Cache read',
        cacheWrite: 'Cache write', output: 'Output', total: 'Total', turns: 'Turns', steps: 'Steps',
        firstToken: 'First token', decodeSpeed: 'Decode speed', noData: 'No data yet', close: 'Close',
        system: 'System', tools: 'Tools', messages: 'Messages',
      };
    }

    function IslDockGauge(props) {
      return h(
        'svg',
        { width: props.size || 16, height: props.size || 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('path', { d: 'M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4' }),
        h('path', { d: 'M13.4 10.6 18 6' }),
        h('path', { d: 'M20.5 13.5A9 9 0 1 1 12 3' }),
      );
    }

    function IslDashRing(props) {
      const pct = Math.max(0, Math.min(100, Math.round(Number(props.percent) || 0)));
      const size = props.size || 72;
      const stroke = props.stroke || 7;
      const radius = (size - stroke) / 2;
      const circ = 2 * Math.PI * radius;
      const color = props.color || 'var(--isl-accent)';
      return h(
        'div',
        { className: 'isl-dashRing', style: { width: size, height: size } },
        h(
          'svg',
          { width: size, height: size, viewBox: `0 0 ${size} ${size}`, 'aria-hidden': true },
          h('circle', { cx: size / 2, cy: size / 2, r: radius, fill: 'none', stroke: 'var(--isl-border)', strokeWidth: stroke }),
          h('circle', {
            cx: size / 2, cy: size / 2, r: radius, fill: 'none', stroke: color, strokeWidth: stroke,
            strokeLinecap: 'round', strokeDasharray: circ, strokeDashoffset: circ * (1 - pct / 100),
            transform: `rotate(-90 ${size / 2} ${size / 2})`,
          }),
        ),
        h('span', { className: 'isl-dashRingValue' }, `${pct}%`),
      );
    }

    function IslandsDashboard(props) {
      const zh = props && typeof props.zh === 'boolean' ? props.zh : true;
      const copy = islDashCopy(zh);
      const pressure = useIslDashProjection('contextPressure');
      const breakdown = useIslDashProjection('contextBreakdown');
      const usage = useIslDashProjection('tokenUsage');
      const stats = useIslDashProjection('sessionStats');
      const occupancy = islDockContextOccupancy(pressure);

      const parts = [
        { key: 'system', label: copy.system, tokens: Number(breakdown && breakdown.systemTokens) || 0, color: 'var(--isl-accent)' },
        { key: 'tools', label: copy.tools, tokens: Number(breakdown && breakdown.toolsTokens) || 0, color: '#9b8afb' },
        { key: 'messages', label: copy.messages, tokens: Number(breakdown && breakdown.messageTokens) || 0, color: '#30a46c' },
      ];
      const partTotal = parts.reduce((sum, part) => sum + part.tokens, 0);

      const uncached = Number(usage && usage.uncachedInputTokens) || 0;
      const cacheRead = Number(usage && usage.cacheReadTokens) || 0;
      const cacheWrite = Number(usage && usage.cacheWriteTokens) || 0;
      const output = Number(usage && usage.outputTokens) || 0;
      const billedInput = uncached + cacheRead + cacheWrite;
      const cacheHit = billedInput > 0 ? Math.round((cacheRead / billedInput) * 100) : 0;
      const hasUsage = usage !== null && usage !== undefined;

      const turns = Number(stats && stats.turns) || 0;
      const steps = Number(stats && stats.steps) || 0;
      const ttftMs = Number(stats && stats.ttftMs) || 0;
      const ttftSteps = Number(stats && stats.ttftSteps) || 0;
      const decodeMs = Number(stats && stats.decodeMs) || 0;
      const decodeTokens = Number(stats && stats.decodeTokens) || 0;
      const hasStats = stats !== null && stats !== undefined;
      const ttftAvg = ttftSteps > 0 ? ttftMs / ttftSteps : 0;
      const decodeSpeed = decodeMs > 0 ? decodeTokens / (decodeMs / 1000) : 0;
      const fmtMs = (ms) => (ms >= 1000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms)}ms`);
      const fmtSpeed = (v) => (v >= 1000 ? `${(v / 1000).toFixed(1)}k/s` : `${Math.round(v)}/s`);
      const metric = (label, value) =>
        h('div', { className: 'isl-dashMetric' }, h('span', null, label), h('b', null, value));

      return h(
        'div',
        { className: 'isl-dash' },
        h(
          'div',
          { className: 'isl-dashHead' },
          h('span', { className: 'isl-dashHeadTitle' }, h(IslDockGauge, { size: 15 }), copy.title),
          h('button', { type: 'button', className: 'isl-dashClose', 'aria-label': copy.close, title: copy.close, onClick: props.onClose }, '×'),
        ),
        h(
          'div',
          { className: 'isl-dashGauges' },
          h(
            'div',
            { className: 'isl-dashGaugeCard' },
            h(IslDashRing, { percent: occupancy ? occupancy.percent : 0, size: 76, stroke: 8, color: 'var(--isl-accent)' }),
            h(
              'div',
              { className: 'isl-dashGaugeMeta' },
              h('strong', null, copy.context),
              h('span', null, occupancy ? `~${islDockTokens(occupancy.usedTokens)} / ${islDockTokens(occupancy.contextWindow)}` : copy.noData),
            ),
          ),
          h(
            'div',
            { className: 'isl-dashGaugeCard' },
            h(IslDashRing, { percent: hasUsage ? cacheHit : 0, size: 76, stroke: 8, color: '#30a46c' }),
            h(
              'div',
              { className: 'isl-dashGaugeMeta' },
              h('strong', null, copy.cacheHit),
              h('span', null, hasUsage ? `${islDockTokens(cacheRead)} / ${islDockTokens(billedInput)}` : copy.noData),
            ),
          ),
        ),
        occupancy && partTotal > 0
          ? h(
              'div',
              { className: 'isl-dashSection' },
              h('div', { className: 'isl-dashSectionTitle' }, copy.context),
              h(
                'div',
                { className: 'isl-dashSegBar' },
                parts.filter((part) => part.tokens > 0).map((part) =>
                  h('span', { key: part.key, style: { width: `${(part.tokens / partTotal) * 100}%`, background: part.color } }),
                ),
              ),
              h(
                'div',
                { className: 'isl-dashLegend' },
                parts.map((part) =>
                  h(
                    'div',
                    { key: part.key, className: 'isl-dashLegendItem' },
                    h('i', { style: { background: part.color } }),
                    h('span', null, part.label),
                    h('b', null, `~${islDockTokens(part.tokens)}`),
                  ),
                ),
              ),
            )
          : null,
        h(
          'div',
          { className: 'isl-dashSection' },
          h('div', { className: 'isl-dashSectionTitle' }, copy.tokenUsage),
          hasUsage
            ? h(
                'div',
                { className: 'isl-dashMetrics' },
                metric(copy.uncached, islDockTokens(uncached)),
                metric(copy.cacheRead, islDockTokens(cacheRead)),
                metric(copy.cacheWrite, islDockTokens(cacheWrite)),
                metric(copy.output, islDockTokens(output)),
                metric(copy.total, islDockTokens(billedInput + output)),
              )
            : h('div', { className: 'isl-dashEmpty' }, copy.noData),
        ),
        h(
          'div',
          { className: 'isl-dashSection' },
          h('div', { className: 'isl-dashSectionTitle' }, copy.sessionStats),
          hasStats
            ? h(
                'div',
                { className: 'isl-dashMetrics' },
                metric(copy.turns, islDockCount(turns)),
                metric(copy.steps, islDockCount(steps)),
                metric(copy.firstToken, fmtMs(ttftAvg)),
                metric(copy.decodeSpeed, fmtSpeed(decodeSpeed)),
              )
            : h('div', { className: 'isl-dashEmpty' }, copy.noData),
        ),
      );
    }

    /* Token-saver stats come from the local billion-context report when it is
     * running. The report (`/__bili/sessions`) sends no CORS headers, so the
     * host half relays it at /glass-cards/dock-stats; the admin-relay path
     * (same-origin /__bili/sessions) is tried next. When neither answers, the
     * per-conversation plugin status (CORS-enabled on the proxy) still gives
     * the fold / call counters and the tokens reclaimed by the folds on view.
     * A short backoff keeps setups without either quiet. */
    const islSaver = { snapshot: { status: 'idle', tokensSaved: 0, folds: 0, calls: 0, approx: false }, listeners: new Set(), timer: null, started: false, attempts: 0, sessionId: null, ticket: 0 };

    function islSaverReport(next) {
      islSaver.snapshot = next;
      islSaver.listeners.forEach((listener) => { try { listener(islSaver.snapshot); } catch (error) {} });
    }

    function islBiliOrigin() {
      try {
        const snap = window.__BILI__;
        if (snap && snap.relay !== true && typeof snap.origin === 'string' && /^https?:\/\//i.test(snap.origin)) {
          return snap.origin.replace(/\/+$/, '');
        }
      } catch (error) {
        /* no injected snapshot */
      }
      return null;
    }

    function islSaverSessionEndpoints() {
      const origin = islBiliOrigin();
      const urls = [`/glass-cards/dock-stats${origin ? `?origin=${encodeURIComponent(origin)}` : ''}`];
      urls.push('/__bili/sessions');
      if (origin !== null) urls.push(`${origin}/__bili/sessions`);
      return urls;
    }

    function islSaverPickSessions(data, sessionId) {
      if (!data || !Array.isArray(data.sessions)) return null;
      const num = (value) => {
        const n = Number(value);
        return isFinite(n) ? n : 0;
      };
      if (typeof sessionId === 'string' && sessionId !== '') {
        const own = data.sessions.find((item) => item && item.id === sessionId);
        // A session that never reached the proxy has no row yet: let the
        // per-conversation status speak instead of showing another session's
        // numbers or a hard zero.
        if (!own) return null;
        return { tokensSaved: num(own.tokensSaved), folds: num(own.foldCount), calls: num(own.requests), approx: false };
      }
      let tokensSaved = 0;
      let folds = 0;
      let calls = 0;
      data.sessions.forEach((session) => {
        if (!session || typeof session !== 'object') return;
        tokensSaved += num(session.tokensSaved);
        folds += num(session.foldCount);
        calls += num(session.requests);
      });
      return { tokensSaved, folds, calls, approx: false };
    }

    function islSaverStatusEndpoints(sessionId) {
      const query = `conversationId=${encodeURIComponent(sessionId || 'dsh')}&fallback=latest`;
      const urls = [];
      // plugin/status is one of the few billion-context endpoints that sends
      // ACAO for the DSH origin, so it is readable straight from the page.
      // Prefer the injected origin, then the conventional loopback proxy.
      const origins = [islBiliOrigin(), 'http://127.0.0.1:18787'].filter((value, index, all) => value !== null && all.indexOf(value) === index);
      origins.forEach((origin) => urls.push(`${origin}/__bili/plugin/status?${query}`));
      urls.push(`/__bili/plugin/status?${query}`);
      return urls;
    }

    function islSaverFromStatus(data) {
      if (!data || typeof data !== 'object') return null;
      const view = data.contextView && typeof data.contextView === 'object' ? data.contextView : null;
      const folds = view && Array.isArray(view.folds) ? view.folds : [];
      let foldCount = 0;
      let reclaimed = 0;
      folds.forEach((fold) => {
        if (!fold || typeof fold !== 'object') return;
        const seq = Number(fold.seq);
        if (isFinite(seq) && seq > foldCount) foldCount = seq;
        const n = Number(fold.reclaimed);
        if (isFinite(n) && n > 0) reclaimed += n;
      });
      if (foldCount === 0) foldCount = folds.length;
      const calls = Number(data.requests) || 0;
      if (foldCount === 0 && calls === 0) return null;
      return { tokensSaved: reclaimed, folds: foldCount, calls, approx: reclaimed > 0 };
    }

    async function islSaverGetJson(url) {
      // A proxy that accepts the connection but never answers must not wedge
      // the refresh loop: every probe gets its own deadline.
      const controller = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = controller ? window.setTimeout(() => { try { controller.abort(); } catch (error) {} }, 3500) : null;
      try {
        const response = await fetch(url, {
          credentials: url.charAt(0) === '/' ? 'same-origin' : 'omit',
          cache: 'no-store',
          headers: { Accept: 'application/json' },
          signal: controller ? controller.signal : undefined,
        });
        if (!response.ok) return null;
        return await response.json();
      } catch (error) {
        return null;
      } finally {
        if (timer !== null) window.clearTimeout(timer);
      }
    }

    async function refreshIslSaver() {
      const sessionId = islSaver.sessionId;
      // Every pass takes a ticket; a pass overtaken by a newer one (session
      // switch, a later focus refresh, unmount) drops its result instead of
      // writing the previous conversation's counters into the current one.
      const ticket = islSaver.ticket + 1;
      islSaver.ticket = ticket;
      const current = () => islSaver.started && islSaver.ticket === ticket && islSaver.sessionId === sessionId;
      for (const url of islSaverSessionEndpoints()) {
        const picked = islSaverPickSessions(await islSaverGetJson(url), sessionId);
        if (!current()) return;
        if (picked !== null) {
          islSaver.attempts = 0;
          islSaverReport({ status: 'ready', ...picked });
          return;
        }
      }
      for (const url of islSaverStatusEndpoints(sessionId)) {
        const picked = islSaverFromStatus(await islSaverGetJson(url));
        if (!current()) return;
        if (picked !== null) {
          islSaver.attempts = 0;
          islSaverReport({ status: 'ready', ...picked });
          return;
        }
      }
      islSaver.attempts += 1;
      if (islSaver.snapshot.status !== 'ready') islSaverReport({ status: 'unavailable', tokensSaved: 0, folds: 0, calls: 0, approx: false });
    }

    function subscribeIslSaver(listener, sessionId) {
      islSaver.listeners.add(listener);
      const wanted = typeof sessionId === 'string' && sessionId !== '' ? sessionId : null;
      const changed = wanted !== islSaver.sessionId;
      if (changed) {
        islSaver.sessionId = wanted;
        islSaver.attempts = 0;
        // Never let the previous conversation's numbers sit under a new one.
        if (islSaver.snapshot.status === 'ready') islSaverReport({ status: 'idle', tokensSaved: 0, folds: 0, calls: 0, approx: false });
      }
      if (!islSaver.started) {
        islSaver.started = true;
        refreshIslSaver();
        islSaver.timer = window.setInterval(() => {
          if (islSaver.attempts >= 8) return;
          refreshIslSaver();
        }, 45000);
        window.addEventListener('focus', refreshIslSaver);
      } else if (changed) {
        refreshIslSaver();
      }
      return () => {
        islSaver.listeners.delete(listener);
        if (islSaver.listeners.size === 0 && islSaver.started) {
          islSaver.started = false;
          islSaver.ticket += 1;
          window.clearInterval(islSaver.timer);
          islSaver.timer = null;
          window.removeEventListener('focus', refreshIslSaver);
        }
      };
    }

    function IslDockBell(props) {
      return h(
        'svg',
        { width: props.size || 16, height: props.size || 16, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('path', { d: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9' }),
        h('path', { d: 'M13.7 21a2 2 0 0 1-3.4 0' }),
      );
    }

    function IslDockSpeaker(props) {
      return h(
        'svg',
        { width: props.size || 15, height: props.size || 15, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true },
        h('path', { d: 'M11 5 6 9H3v6h3l5 4V5Z' }),
        h('path', { d: 'M15.5 8.5a5 5 0 0 1 0 7' }),
        h('path', { d: 'M18.6 5.6a9 9 0 0 1 0 12.8' }),
      );
    }

    function IslandsDockStatus(props) {
      const options = props && typeof props === 'object' ? props : {};
      const useProjection = typeof options.useProjection === 'function' ? options.useProjection : useIslNoopProjection;
      const useSession = typeof options.useSession === 'function' ? options.useSession : useIslNoopSession;
      const sessionId = typeof options.sessionId === 'string' && options.sessionId !== '' ? options.sessionId : null;
      const lang = useLocale();
      const zh = islDockZh(lang);
      const copy = islChimeCopy(zh);

      const pressure = useProjection('contextPressure');
      const breakdown = useProjection('contextBreakdown');
      const running = useSession((state) => (state && typeof state === 'object' ? state.running === true : false)) === true;
      const occupancy = islDockContextOccupancy(pressure);

      const [balance, setBalance] = React.useState(null);
      const [online, setOnline] = React.useState(() => (typeof navigator === 'undefined' ? true : navigator.onLine !== false));
      const [saver, setSaver] = React.useState(() => islSaver.snapshot);
      const [prefs, setPrefs] = React.useState(readIslChimePrefs);
      const [panelOpen, setPanelOpen] = React.useState(false);
      const [panelStyle, setPanelStyle] = React.useState(null);
      const [ctxOpen, setCtxOpen] = React.useState(false);
      const [ctxStyle, setCtxStyle] = React.useState(null);
      const [dashOpen, setDashOpen] = React.useState(false);
      const [dashStyle, setDashStyle] = React.useState(null);
      const rootRef = React.useRef(null);
      const chimeButtonRef = React.useRef(null);
      const panelRef = React.useRef(null);
      const ctxButtonRef = React.useRef(null);
      const ctxPopRef = React.useRef(null);
      const dashButtonRef = React.useRef(null);
      const dashPopRef = React.useRef(null);
      const wasRunning = React.useRef(running);

      const version = typeof readDshVersion === 'function' ? readDshVersion() : null;

      // A React state dispatcher is not an event listener: calling it with no
      // argument sets the state to undefined. Push the latest snapshot instead.
      React.useEffect(() => subscribeIslSaver(() => setSaver(islSaver.snapshot), sessionId), [sessionId]);

      React.useEffect(() => {
        const onNetwork = () => setOnline(navigator.onLine !== false);
        window.addEventListener('online', onNetwork);
        window.addEventListener('offline', onNetwork);
        return () => {
          window.removeEventListener('online', onNetwork);
          window.removeEventListener('offline', onNetwork);
        };
      }, []);

      React.useEffect(() => {
        let cancelled = false;
        const host = typeof pluginCtx !== 'undefined' && pluginCtx ? pluginCtx : null;
        const accountUi = islDockService('accountUi');
        const readMeta = (locale) => {
          try {
            if (accountUi && typeof accountUi.clientMetadata === 'function') {
              const meta = accountUi.clientMetadata(locale);
              if (meta && typeof meta === 'object') return meta;
            }
          } catch (error) {}
          return {
            version: version || '0.0.0',
            locale,
            timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
          };
        };
        const load = async () => {
          try {
            let locale = zh ? 'zh' : 'en';
            try {
              if (localeService && typeof localeService.getSnapshot === 'function') {
                const active = localeService.getSnapshot().active;
                if (typeof active === 'string' && active !== '') locale = active;
              }
            } catch (error) {}
            let snapshot = null;
            try {
              if (accountUi && typeof accountUi.getSnapshot === 'function') snapshot = accountUi.getSnapshot();
            } catch (error) {}
            const view = snapshot && snapshot.view;
            // Without an account snapshot (older host) still try the remote;
            // with one, show nothing while the account is signed out.
            const signedIn = !view || view.status === 'credential-stored';
            const topUp = view && view.links && typeof view.links.topUpUrl === 'string' && view.links.topUpUrl !== ''
              ? view.links.topUpUrl
              : null;
            let wallets = null;
            const detail = snapshot && snapshot.details && snapshot.details.balance;
            if (detail && detail.status === 'ready' && Array.isArray(detail.value)) wallets = detail.value;
            if (wallets === null && signedIn) {
              const remote = islDockService('remote');
              const account = remote && remote.account;
              if (account && typeof account.getBalance === 'function') {
                const result = await account.getBalance(readMeta(locale));
                if (cancelled) return;
                if (result && result.ok === true && result.value && result.value.status === 'ready' && Array.isArray(result.value.value)) {
                  wallets = result.value.value;
                }
              }
            }
            if (cancelled) return;
            if (wallets === null || !signedIn) {
              setBalance(null);
              return;
            }
            const wallet = wallets.find((item) => item && item.currency === 'CNY') || wallets[0];
            const text = wallet ? islDockWalletText(wallet) : null;
            setBalance(text !== null ? { text, topUp } : null);
          } catch (error) {
            /* the account row stays hidden when the host has no account remote */
          }
        };
        load();
        const timer = window.setInterval(load, 60000);
        window.addEventListener('focus', load);
        let offAccount = null;
        try {
          if (host && typeof host.on === 'function') {
            const off = host.on('account-ui/change', load);
            if (typeof off === 'function') offAccount = off;
          }
        } catch (error) {
          offAccount = null;
        }
        return () => {
          cancelled = true;
          window.clearInterval(timer);
          window.removeEventListener('focus', load);
          if (offAccount !== null) {
            try {
              offAccount();
            } catch (error) {}
          }
        };
      }, [zh, version]);

      React.useEffect(() => {
        const before = wasRunning.current;
        wasRunning.current = running;
        if (before === running) return;
        if (running && prefs.events.start !== false) playIslChime(prefs.tone, prefs.volume);
        if (!running && before && prefs.events.done !== false) playIslChime(prefs.tone, prefs.volume);
      }, [running, prefs]);

      const computePanelStyle = () => {
        const anchor = chimeButtonRef.current || rootRef.current;
        const rect = anchor ? anchor.getBoundingClientRect() : null;
        return islDockAnchorPosition(rect, 368, 12, 'right');
      };

      const computeCtxStyle = () => {
        const anchor = ctxButtonRef.current || rootRef.current;
        const rect = anchor ? anchor.getBoundingClientRect() : null;
        return islDockAnchorPosition(rect, 256, 10, 'center');
      };

      const computeDashStyle = () => {
        const anchor = dashButtonRef.current || rootRef.current;
        const rect = anchor ? anchor.getBoundingClientRect() : null;
        return islDockAnchorPosition(rect, 340, 12, 'right');
      };

      const togglePanel = () => {
        const next = !panelOpen;
        if (next) setPanelStyle(computePanelStyle());
        setCtxOpen(false);
        setDashOpen(false);
        setPanelOpen(next);
      };

      const toggleCtx = () => {
        const next = !ctxOpen;
        if (next) setCtxStyle(computeCtxStyle());
        setPanelOpen(false);
        setDashOpen(false);
        setCtxOpen(next);
      };

      const toggleDash = () => {
        const next = !dashOpen;
        if (next) setDashStyle(computeDashStyle());
        setPanelOpen(false);
        setCtxOpen(false);
        setDashOpen(next);
      };

      React.useEffect(() => {
        if (!panelOpen && !ctxOpen && !dashOpen) return undefined;
        const onResize = () => {
          if (panelOpen) setPanelStyle(computePanelStyle());
          if (ctxOpen) setCtxStyle(computeCtxStyle());
          if (dashOpen) setDashStyle(computeDashStyle());
        };
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
      }, [panelOpen, ctxOpen, dashOpen]);

      React.useEffect(() => {
        if (!panelOpen && !ctxOpen && !dashOpen) return undefined;
        const onPointer = (event) => {
          const target = event.target;
          if (!(target instanceof Node)) return;
          if (panelOpen) {
            if (panelRef.current && panelRef.current.contains(target)) return;
            if (chimeButtonRef.current && chimeButtonRef.current.contains(target)) return;
          }
          if (ctxOpen) {
            if (ctxPopRef.current && ctxPopRef.current.contains(target)) return;
            if (ctxButtonRef.current && ctxButtonRef.current.contains(target)) return;
          }
          if (dashOpen) {
            if (dashPopRef.current && dashPopRef.current.contains(target)) return;
            if (dashButtonRef.current && dashButtonRef.current.contains(target)) return;
          }
          setPanelOpen(false);
          setCtxOpen(false);
          setDashOpen(false);
        };
        const onKey = (event) => {
          if (event.key !== 'Escape') return;
          setPanelOpen(false);
          setCtxOpen(false);
          setDashOpen(false);
        };
        document.addEventListener('pointerdown', onPointer, true);
        document.addEventListener('keydown', onKey);
        return () => {
          document.removeEventListener('pointerdown', onPointer, true);
          document.removeEventListener('keydown', onKey);
        };
      }, [panelOpen, ctxOpen, dashOpen]);

      const commitPrefs = (next) => {
        setPrefs(next);
        writeIslChimePrefs(next);
      };

      const setVolume = (value) => {
        const volume = Math.max(0, Math.min(100, Math.round(Number(value) || 0)));
        commitPrefs({ ...prefs, volume });
      };

      const chooseTone = (tone) => {
        commitPrefs({ ...prefs, tone });
        playIslChime(tone, prefs.volume);
      };

      const toggleEvent = (id) => {
        const on = prefs.events[id] === false;
        const next = { ...prefs, events: { ...prefs.events, [id]: on } };
        commitPrefs(next);
        if (on) playIslChime(prefs.tone, prefs.volume);
      };

      const contextChip = occupancy === null
        ? null
        : h(
            'button',
            {
              ref: ctxButtonRef,
              type: 'button',
              className: `isl-dockCtx${ctxOpen ? ' is-open' : ''}`,
              title: `~${islDockTokens(occupancy.usedTokens)} / ${islDockTokens(occupancy.contextWindow)}`,
              'aria-label': `${copy.contextTitle} ${occupancy.percent}%`,
              'aria-haspopup': 'dialog',
              'aria-expanded': ctxOpen,
              onClick: toggleCtx,
            },
            h(
              'svg',
              { width: 14, height: 14, viewBox: '0 0 14 14', className: 'isl-dockRing', 'aria-hidden': true },
              h('circle', { className: 'isl-dockRingTrack', cx: 7, cy: 7, r: 5.3 }),
              h('circle', {
                className: 'isl-dockRingFill',
                cx: 7,
                cy: 7,
                r: 5.3,
                strokeDasharray: `${(occupancy.percent / 100) * 2 * Math.PI * 5.3} ${2 * Math.PI * 5.3}`,
                transform: 'rotate(-90 7 7)',
              }),
            ),
            h('span', { className: 'isl-dockCtxPercent' }, `${occupancy.percent}%`),
            h('span', { className: 'isl-dockCtxWord' }, copy.context),
          );

      const balanceText = balance ? balance.text : null;

      const left = h(
        'div',
        { className: 'isl-dockLeft' },
        contextChip,
        balanceText !== null ? h('span', { className: 'isl-dockSep', 'aria-hidden': true }, '·') : null,
        balanceText !== null
          ? h(
              'span',
              { className: 'isl-dockBalance', title: copy.account },
              h('span', { className: 'isl-dockMuted' }, copy.account),
              h('span', { className: 'isl-dockAmount' }, balanceText),
            )
          : null,
        balanceText !== null
          ? h('button', { type: 'button', className: 'isl-dockLink', title: copy.topUpTitle, onClick: () => islDockPersistOpen(balance ? balance.topUp : null) }, copy.topUp)
          : null,
      );

      const saverReady = !!saver && saver.status === 'ready';
      const saverText = saverReady
        ? zh
          ? `${copy.saved} ~${islDockTokens(saver.tokensSaved)} ${copy.tok} · ${copy.folds} ${islDockCount(saver.folds)} ${copy.foldUnit} · ${islDockCount(saver.calls)} ${copy.calls}`
          : `${copy.saved} ~${islDockTokens(saver.tokensSaved)} ${copy.tok} · ${islDockCount(saver.folds)} ${copy.folds} · ${islDockCount(saver.calls)} ${copy.calls}`
        : '';

      const right = h(
        'div',
        { className: 'isl-dockRight' },
        version !== null ? h('span', { className: 'isl-dockVersion' }, `v${version}`) : null,
        h(
          'span',
          { className: `isl-dockOnline${online ? '' : ' is-offline'}` },
          h('span', { className: 'isl-dockDot', 'aria-hidden': true }),
          online ? copy.online : copy.offline,
        ),
        h(
          'button',
          {
            ref: chimeButtonRef,
            type: 'button',
            className: `isl-dockIconBtn${panelOpen ? ' is-open' : ''}`,
            title: copy.chime,
            'aria-label': copy.chime,
            'aria-haspopup': 'dialog',
            'aria-expanded': panelOpen,
            onClick: togglePanel,
          },
          h(IslDockBell, { size: 16 }),
        ),
        h(
          'button',
          {
            ref: dashButtonRef,
            type: 'button',
            className: `isl-dockIconBtn${dashOpen ? ' is-open' : ''}`,
            title: islDashCopy(zh).dashboard,
            'aria-label': islDashCopy(zh).dashboard,
            'aria-haspopup': 'dialog',
            'aria-expanded': dashOpen,
            onClick: toggleDash,
          },
          h(IslDockGauge, { size: 16 }),
        ),
        saverReady
          ? h(
              'span',
              { className: 'isl-dockSaver', title: `${copy.saverTitle} · ${saverText}` },
              h('span', { className: 'isl-dockSaverTag' }, 'TOKEN SAVER'),
              h('span', { className: 'isl-dockSaverText' }, saverText),
            )
          : null,
      );

      const panelNode = panelOpen && panelStyle !== null
        ? ReactDOM.createPortal(
            h(
              'div',
              {
                ref: panelRef,
                className: 'isl-chimePanel',
                role: 'dialog',
                'aria-label': copy.chime,
                style: panelStyle,
                onContextMenu: (event) => event.preventDefault(),
              },
              h(
                'div',
                { className: 'isl-chimeHead' },
                h(
                  'div',
                  { className: 'isl-chimeTitleWrap' },
                  h('span', { className: 'isl-chimeTitleDot', 'aria-hidden': true }),
                  h('span', { className: 'isl-chimeTitle' }, copy.chime),
                ),
                h('button', { type: 'button', className: 'isl-chimeClose', 'aria-label': copy.close, onClick: () => setPanelOpen(false) }, '×'),
              ),
              h(
                'div',
                { className: 'isl-chimeVolume' },
                h(IslDockSpeaker, { size: 15 }),
                h('input', {
                  type: 'range',
                  min: 0,
                  max: 100,
                  step: 1,
                  value: prefs.volume,
                  className: 'isl-chimeSlider',
                  'aria-label': copy.volume,
                  style: { '--isl-fill': `${prefs.volume}%` },
                  onChange: (event) => setVolume(event.target.value),
                  onPointerUp: () => playIslChime(prefs.tone, prefs.volume),
                  onKeyUp: (event) => {
                    // Only keys that move a range input preview the new level;
                    // releasing Tab or a modifier must stay silent.
                    if (SLIDER_PREVIEW_KEYS.includes(event.key)) playIslChime(prefs.tone, prefs.volume);
                  },
                }),
                h('span', { className: 'isl-chimeVolumeValue' }, `${prefs.volume}%`),
              ),
              h(
                'div',
                { className: 'isl-chimeEvents', role: 'group', 'aria-label': copy.events },
                ISL_CHIME_EVENTS.map((event) => {
                  const on = prefs.events[event.id] !== false;
                  const label = zh ? event.zh : event.en;
                  return h(
                    'div',
                    { key: event.id, className: `isl-chimeEvent${on ? ' is-on' : ''}` },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'isl-chimeEventLabel',
                        title: copy.preview,
                        onClick: () => playIslChime(prefs.tone, prefs.volume),
                      },
                      h('span', { className: 'isl-chimeEventBullet', 'aria-hidden': true }),
                      h('span', null, label),
                      event.recommended ? h('span', { className: 'isl-badge' }, copy.recommended) : null,
                    ),
                    h('button', {
                      type: 'button',
                      role: 'switch',
                      className: 'isl-switch',
                      'aria-checked': on,
                      'aria-label': label,
                      onClick: () => toggleEvent(event.id),
                    }),
                  );
                }),
              ),
              h('div', { className: 'isl-chimeSectionLabel' }, copy.tones),
              h(
                'div',
                { className: 'isl-chimeTones', role: 'group', 'aria-label': copy.tones },
                ISL_CHIME_TONES.map((tone) => {
                  const selected = prefs.tone === tone.id;
                  return h(
                    'button',
                    {
                      key: tone.id,
                      type: 'button',
                      className: `isl-tone${selected ? ' is-selected' : ''}`,
                      'aria-pressed': selected,
                      title: zh ? tone.zh : tone.en,
                      onClick: () => chooseTone(tone.id),
                    },
                    h(
                      'span',
                      { className: 'isl-toneArt', style: { background: `linear-gradient(140deg, ${tone.c1}, ${tone.c2})` } },
                      tone.wave.map((height, i) => h('i', { key: i, className: 'isl-toneBar', style: { height: `${height}px` } })),
                    ),
                    h(
                      'span',
                      { className: 'isl-toneMeta' },
                      h('span', { className: 'isl-toneName' }, zh ? tone.zh : tone.en),
                      tone.premium ? h('span', { className: 'isl-tonePremium' }, copy.premium) : null,
                    ),
                  );
                }),
              ),
              h('div', { className: 'isl-chimeNote' }, copy.note),
            ),
            document.body,
          )
        : null;

      let ctxNode = null;
      if (ctxOpen && ctxStyle !== null && occupancy !== null) {
        const parts = [
          { key: 'system', label: copy.system, tokens: Number(breakdown && breakdown.systemTokens) || 0, color: 'var(--isl-accent)' },
          { key: 'tools', label: copy.tools, tokens: Number(breakdown && breakdown.toolsTokens) || 0, color: '#9b8afb' },
          { key: 'messages', label: copy.messages, tokens: Number(breakdown && breakdown.messageTokens) || 0, color: '#30a46c' },
        ];
        const total = parts.reduce((sum, part) => sum + part.tokens, 0);
        ctxNode = ReactDOM.createPortal(
          h(
            'div',
            { ref: ctxPopRef, className: 'isl-ctxPop', role: 'dialog', 'aria-label': copy.contextTitle, style: ctxStyle },
            h(
              'div',
              { className: 'isl-ctxPopHead' },
              h('span', null, copy.contextTitle),
              h('strong', null, `${occupancy.percent}%`),
            ),
            h('div', { className: 'isl-ctxPopFigures' }, `~${islDockTokens(occupancy.usedTokens)} / ${islDockTokens(occupancy.contextWindow)}`),
            h(
              'div',
              { className: 'isl-ctxPopBar' },
              total > 0
                ? parts.filter((part) => part.tokens > 0).map((part) =>
                    h('span', { key: part.key, style: { width: `${(occupancy.percent * part.tokens) / total}%`, background: part.color } }),
                  )
                : h('span', { style: { width: `${occupancy.percent}%`, background: 'var(--isl-accent)' } }),
            ),
            total > 0
              ? h(
                  'div',
                  { className: 'isl-ctxPopRows' },
                  parts.map((part) =>
                    h(
                      'div',
                      { key: part.key, className: 'isl-ctxPopRow' },
                      h('i', { style: { background: part.color } }),
                      h('span', null, part.label),
                      h('b', null, `~${islDockTokens(part.tokens)}`),
                    ),
                  ),
                )
              : null,
          ),
          document.body,
        );
      }

      let dashNode = null;
      if (dashOpen && dashStyle !== null) {
        dashNode = ReactDOM.createPortal(
          h(
            'div',
            {
              ref: dashPopRef,
              className: 'isl-dashPop',
              role: 'dialog',
              'aria-label': islDashCopy(zh).title,
              style: dashStyle,
              onContextMenu: (event) => event.preventDefault(),
            },
            h(IslandsDashboard, { zh, onClose: () => setDashOpen(false) }),
          ),
          document.body,
        );
      }

      return h(
        React.Fragment,
        null,
        h(
          'div',
          { ref: rootRef, className: 'isl-dock', 'data-isl-dock-status': '1', 'data-saver': saverReady ? 'ready' : 'off' },
          left,
          right,
        ),
        panelNode,
        ctxNode,
        dashNode,
      );
    }

    /* ------------------------------------------------------------------
     * End composer dock
     * ------------------------------------------------------------------ */

    /* ------------------------------------------------------------------
     * Composer dock — DOM fallback mount.
     *
     * The host renders the `conversation.composer.dock` slot only while the
     * composer is in its `composer` variant. WorkBuddy sessions run a different
     * variant, so a slot-registered dock never mounts there. The host does,
     * however, always render the `[data-composer-dock]` container (with the
     * native ContextMeter inside it). Mount the same IslandsDockStatus straight
     * into that container so the status bar + chime panel appear in every mode.
     * The live context percent is read from the native meter, so the two never
     * disagree.
     * ------------------------------------------------------------------ */
    const islDomPressure = { value: null, listeners: new Set() };
    const islDomSetPressure = (next) => {
      const prev = islDomPressure.value;
      if (prev === next) return;
      if (prev && next && prev.percent === next.percent && prev.contextWindow === next.contextWindow) return;
      islDomPressure.value = next;
      for (const listener of Array.from(islDomPressure.listeners)) {
        try { listener(); } catch (error) {}
      }
    };
    function useIslDomProjection(key) {
      const [, force] = React.useState(0);
      React.useEffect(() => {
        const callback = () => force((n) => n + 1);
        islDomPressure.listeners.add(callback);
        return () => { islDomPressure.listeners.delete(callback); };
      }, []);
      if (key === 'contextPressure') return islDomPressure.value;
      return undefined;
    }
    function useIslDomSession() { return false; }

    function installDockDom() {
      if (typeof document === 'undefined' || document.body === null) return () => {};
      const mounts = new Map();
      const fitStates = new Map();
      let frame = 0;

      const mountReact = (host, element) => {
        try {
          const createRoot = ReactDOMClient && typeof ReactDOMClient.createRoot === 'function'
            ? ReactDOMClient.createRoot.bind(ReactDOMClient)
            : (ReactDOM && typeof ReactDOM.createRoot === 'function' ? ReactDOM.createRoot.bind(ReactDOM) : null);
          if (createRoot) {
            const root = createRoot(host);
            root.render(element);
            return () => { try { root.unmount(); } catch (error) {} };
          }
          if (ReactDOM && typeof ReactDOM.render === 'function') {
            ReactDOM.render(element, host);
            return () => { try { ReactDOM.unmountComponentAtNode(host); } catch (error) {} };
          }
        } catch (error) {
          if (typeof console !== 'undefined' && console.warn) console.warn('[glass-cards-ui] dock DOM mount failed', error);
        }
        return () => {};
      };

      // A status element that lives outside our own wrapper means the host
      // rendered the real slot dock for this composer variant.
      const hasHostStatus = (dock) => {
        const statuses = dock.querySelectorAll('[data-isl-dock-status]');
        for (let i = 0; i < statuses.length; i += 1) {
          if (statuses[i].closest('[data-isl-dock-dom]') === null) return true;
        }
        return false;
      };

      // The composer card is the source of truth for the shared outer width.
      // A CSS percentage covers the first frame; this exact measurement also
      // survives sidebars, window resizes, embedded layouts and 经典/玻璃
      // switches without copying a hard-coded width or changing the card.
      const findComposerCard = (dock) => {
        let scope = dock.parentElement;
        for (let depth = 0; scope !== null && scope !== document.body && depth < 4; depth += 1) {
          if (scope.nodeType === 1) {
            if (scope.matches && scope.matches('[data-composer-card]')) return scope;
            for (let i = 0; i < scope.children.length; i += 1) {
              if (scope.children[i].matches && scope.children[i].matches('[data-composer-card]')) return scope.children[i];
            }
            const nested = scope.querySelector('[data-composer-card]');
            if (nested !== null) return nested;
          }
          scope = scope.parentElement;
        }
        return null;
      };

      const fitDock = (dock) => {
        try {
          const card = findComposerCard(dock);
          if (card === null || typeof card.getBoundingClientRect !== 'function') {
            dock.style.removeProperty('--isl-dock-frame-width');
            return;
          }
          const width = card.getBoundingClientRect().width;
          if (!(width > 0)) {
            dock.style.removeProperty('--isl-dock-frame-width');
            return;
          }
          const next = Math.round(width * 100) / 100 + 'px';
          if (dock.style.getPropertyValue('--isl-dock-frame-width') !== next) {
            dock.style.setProperty('--isl-dock-frame-width', next);
          }
        } catch (error) {
          dock.style.removeProperty('--isl-dock-frame-width');
        }
      };

      // The host can render the real slot dock itself (new-conversation and
      // normal conversation variants). Those docks are not in `mounts`, but
      // they still need the composer width and a resize observer.
      const trackDock = (dock) => {
        const card = findComposerCard(dock);
        const existing = fitStates.get(dock);
        if (existing !== undefined && existing.card === card) {
          fitDock(dock);
          return;
        }
        if (existing !== undefined) {
          try { if (existing.resizeObserver) existing.resizeObserver.disconnect(); } catch (error) {}
          fitStates.delete(dock);
        }
        if (card === null) {
          fitDock(dock);
          return;
        }
        let resizeObserver = null;
        try {
          if (typeof ResizeObserver === 'function') {
            resizeObserver = new ResizeObserver(() => fitDock(dock));
            resizeObserver.observe(card);
          }
        } catch (error) {
          resizeObserver = null;
        }
        fitStates.set(dock, { card, resizeObserver });
        fitDock(dock);
      };

      const untrackDock = (dock) => {
        const entry = fitStates.get(dock);
        if (entry === undefined) return;
        try { if (entry.resizeObserver) entry.resizeObserver.disconnect(); } catch (error) {}
        try { dock.style.removeProperty('--isl-dock-frame-width'); } catch (error) {}
        fitStates.delete(dock);
      };

      const mountInto = (dock) => {
        if (mounts.has(dock) || hasHostStatus(dock)) return;
        const host = document.createElement('div');
        host.setAttribute('data-isl-dock-dom', '');
        host.style.cssText = 'flex:1 1 100%;width:100%;min-width:0;display:contents';
        dock.appendChild(host);
        const unmount = mountReact(
          host,
          h(IslandsDockStatus, {
            useProjection: useIslDomProjection,
            useSession: useIslDomSession,
            sessionId: null,
          }),
        );
        mounts.set(dock, { host, unmount });
      };

      const readPressure = () => {
        const docks = document.querySelectorAll('[data-composer-dock]');
        for (let i = 0; i < docks.length; i += 1) {
          const meter = docks[i].querySelector('span[style*="anchor-name"] button span');
          if (meter === null) continue;
          const text = (meter.textContent || '').trim();
          // The native meter prints a whole percent today; tolerate a decimal
          // too so a host formatting change cannot silently blank the ring.
          const match = /^(\d{1,3}(?:\.\d+)?)\s*%$/.exec(text);
          if (match === null) continue;
          const pct = Math.max(0, Math.min(100, Math.round(Number(match[1]))));
          islDomSetPressure({ contextWindow: 100, projectedTokens: pct, pressureTokens: pct });
          return;
        }
      };

      const sync = () => {
        frame = 0;
        const docks = Array.prototype.slice.call(document.querySelectorAll('[data-composer-dock]'));
        for (const dock of docks) {
          mountInto(dock);
          trackDock(dock);
        }
        for (const dock of Array.from(fitStates.keys())) {
          if (docks.indexOf(dock) === -1) untrackDock(dock);
        }
        for (const [dock, entry] of Array.from(mounts)) {
          // If the host started rendering the real slot dock (composer variant),
          // drop ours so two bars never stack.
          if (docks.indexOf(dock) === -1 || hasHostStatus(dock)) {
            entry.unmount();
            try { entry.host.remove(); } catch (error) {}
            mounts.delete(dock);
          }
        }
        readPressure();
      };
      const schedule = () => {
        if (frame !== 0) return;
        frame = window.requestAnimationFrame(sync);
      };

      const observer = new MutationObserver(schedule);
      observer.observe(document.body, { childList: true, subtree: true, characterData: true });
      const onWindowResize = () => {
        readPressure();
        schedule();
      };
      window.addEventListener('resize', onWindowResize);
      sync();

      return () => {
        if (frame !== 0) window.cancelAnimationFrame(frame);
        observer.disconnect();
        window.removeEventListener('resize', onWindowResize);
        for (const dock of Array.from(fitStates.keys())) untrackDock(dock);
        for (const [dock, entry] of mounts) {
          entry.unmount();
          try { entry.host.remove(); } catch (error) {}
        }
        mounts.clear();
        fitStates.clear();
      };
    }

    // The rail column is taller than nav.isl-rail: the gear and glass buttons
    // sit in separate shell.overlay seats and there is blank space below them.
    // Right-clicking that empty column opens the "下侧栏图标" menu, matching
    // the two lower icons. This capture listener runs before React's root
    // handlers, so the seats and every popup of our own that can overlap the
    // column are excluded explicitly and keep their own right-click path.
    function installRailBlankContextMenu() {
      const onContextMenu = (event) => {
        if (typeof islRailMenuOpener !== 'function') return;
        const target = event.target instanceof Element ? event.target : null;
        // Our own popups and the seats that already handle their own
        // right-click keep their behaviour.
        if (target && target.closest(
          '[data-islands-rail], .isl-railSettings, .isl-glasscardBtn,'
          + ' .isl-railMenu, .isl-railTip, .isl-glassPop,'
          + ' .isl-chimePanel, .isl-ctxPop, .isl-dashPop, .isl-dock,'
          + ' .isl-railGhost, .isl-compatToast, .isl-yieldToast'
        )) return;
        const rail = document.querySelector('[data-islands-rail]');
        if (!rail) return;
        const rect = rail.getBoundingClientRect();
        if (rect.width <= 0) return;
        const keyboard = event.clientX === 0 && event.clientY === 0;
        if (!keyboard) {
          if (event.clientX < rect.left - 12 || event.clientX > rect.right + 12) return;
          if (event.clientY < rect.top - 8 || event.clientY > window.innerHeight) return;
        }
        const point = keyboard
          ? { x: rect.right + 8, y: rect.top + 8 }
          : { x: event.clientX, y: event.clientY };
        event.preventDefault();
        event.stopPropagation();
        islRailMenuOpener(point.x, point.y, null, 'lower');
      };
      document.addEventListener('contextmenu', onContextMenu, true);
      return () => document.removeEventListener('contextmenu', onContextMenu, true);
    }


    function activate() {
      if (activated || skinRegistrar === null) return;
      activated = true;
      syncAttribute();
      applyAccent(readAccent());
      applyTheme(readTheme());
      applyPalette(readPalette());
      applyMaterial(readMaterial());
      applyTypographyRhythm(typographySnapshotOf());
      try {
        skinRegistrar();
      } catch (error) {
        console.warn('[glass-cards] failed to mount the skin', error);
        document.body?.removeAttribute(ATTRIBUTE);
      }
    }

    function forceEnable() {
      try {
        window.sessionStorage.setItem(FORCE_KEY, '1');
      } catch {
        /* private mode: the choice still applies for this page. */
      }
      shellStructure = detectStructure();
      setCompat({ status: 'ok', missing: [], forced: true, version: shellVersion, structure: shellStructure });
      activate();
    }

    /**
     * Plain-DOM toast: it must work while the shell is in an unknown state, so
     * it is appended to `body`, styled by the always-injected stylesheet and
     * removed without React.
     */
    function showCompatibilityToast() {
      if (document.body === null) return;
      const copy = currentCopy();
      const host = document.createElement('div');
      host.className = 'isl-compatToast';
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      host.tabIndex = 0;
      host.title = copy.compatView;

      const body = document.createElement('div');
      body.className = 'isl-compatToastBody';
      const title = document.createElement('div');
      title.className = 'isl-compatToastTitle';
      title.textContent = copy.compatTitle;
      const text = document.createElement('div');
      text.className = 'isl-compatToastText';
      text.textContent = copy.compatBody;
      const action = document.createElement('div');
      action.className = 'isl-compatToastAction';
      action.textContent = copy.compatView;
      body.append(title, text, action);

      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'isl-compatToastClose';
      close.setAttribute('aria-label', copy.compatDismiss);
      close.textContent = '\u00d7';

      let timer = null;
      let closed = false;
      const dismiss = () => {
        if (closed) return;
        closed = true;
        if (timer !== null) window.clearTimeout(timer);
        document.removeEventListener('visibilitychange', onVisibility);
        if (compatToastDismiss === dismiss) compatToastDismiss = null;
        host.classList.remove('is-visible');
        window.setTimeout(() => host.remove(), 200);
      };
      // The five-second life runs on visible time: a hidden window throttles
      // timers, and the notice used to expire before anyone could see it.
      const armDismiss = () => {
        if (closed) return;
        if (timer !== null) window.clearTimeout(timer);
        timer = window.setTimeout(dismiss, 5000);
      };
      function onVisibility() {
        if (document.visibilityState === 'visible') armDismiss();
      }
      compatToastDismiss = dismiss;

      const openSection = () => {
        dismiss();
        openSettings({ section: 'Glass Cards UI' });
      };

      document.addEventListener('visibilitychange', onVisibility);
      if (document.visibilityState === 'visible') armDismiss();
      close.addEventListener('click', (event) => {
        event.stopPropagation();
        dismiss();
      });
      host.addEventListener('click', openSection);
      host.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        event.preventDefault();
        openSection();
      });

      host.append(body, close);
      document.body.append(host);
      // Force the first layout so the entrance transition runs without waiting
      // for an animation frame: a hidden window never delivers one, and the
      // toast used to be created, never shown, then removed five seconds later.
      void host.offsetWidth;
      host.classList.add('is-visible');
    }

    /**
     * The yield prompt: three failed attempts mean the other side is not going
     * to give way on its own, so the user picks a side. Plain DOM like the
     * compatibility toast — the skin is off while this shows, so none of its
     * React chrome is mounted.
     */
    function showYieldToast() {
      if (document.body === null || yieldToastDismiss !== null) return;
      const copy = currentCopy();
      const host = document.createElement('div');
      host.className = 'isl-yieldToast';
      host.setAttribute('role', 'alertdialog');
      host.setAttribute('aria-live', 'assertive');

      const body = document.createElement('div');
      body.className = 'isl-yieldToastBody';
      const title = document.createElement('div');
      title.className = 'isl-yieldToastTitle';
      title.textContent = copy.yieldToastTitle;
      const text = document.createElement('div');
      text.className = 'isl-yieldToastText';
      text.textContent = copy.yieldToastBody;

      const actions = document.createElement('div');
      actions.className = 'isl-yieldToastActions';
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.className = 'isl-yieldToastPrimary';
      retry.textContent = copy.yieldRetry;
      const disable = document.createElement('button');
      disable.type = 'button';
      disable.className = 'isl-yieldToastAction';
      disable.textContent = copy.yieldDisable;

      // Session-only: the flag lives in memory, so closing or reloading DSH
      // brings the prompt back. Ticking it takes effect immediately.
      const mute = document.createElement('label');
      mute.className = 'isl-yieldToastMute';
      const muteBox = document.createElement('input');
      muteBox.type = 'checkbox';
      muteBox.checked = yieldPromptMuted;
      muteBox.addEventListener('change', () => { yieldPromptMuted = muteBox.checked; });
      const muteText = document.createElement('span');
      muteText.textContent = copy.yieldMute;
      mute.append(muteBox, muteText);

      actions.append(retry, disable, mute);

      body.append(title, text, actions);

      const close = document.createElement('button');
      close.type = 'button';
      close.className = 'isl-compatToastClose';
      close.setAttribute('aria-label', copy.yieldDismiss);
      close.textContent = '\u00d7';

      // Auto-close after eight seconds, drawn as a bar draining along the top
      // edge of the prompt — no number, and nothing round competing with the
      // buttons for attention. Closing this way is the same as cancelling:
      // nothing was chosen, so nothing changes.
      const COUNTDOWN_MS = 8000;
      const timebar = document.createElement('span');
      timebar.className = 'isl-yieldToastTimebar';
      timebar.setAttribute('aria-hidden', 'true');

      // The bar is drained by a CSS animation, not by JavaScript: a transform
      // animation runs on the compositor at display refresh rate, while a timer
      // loop can only manage a handful of visible steps per second and stalls
      // whenever the main thread is busy. JavaScript keeps only the deadline, so
      // the prompt still closes on time if the animation is throttled.
      let deadline = performance.now() + COUNTDOWN_MS;
      let expiry = null;
      let hiddenAt = null;

      function clearExpiry() {
        if (expiry !== null) window.clearTimeout(expiry);
        expiry = null;
      }

      function armExpiry() {
        clearExpiry();
        expiry = window.setTimeout(() => dismiss(), Math.max(0, deadline - performance.now()));
      }

      function startCountdown() {
        // A hidden window pauses compositing and throttles timers; freeze both
        // clocks and shift the deadline by the time spent away, so the bar
        // resumes exactly where it stopped.
        if (document.visibilityState === 'hidden') {
          if (hiddenAt === null) hiddenAt = performance.now();
          return;
        }
        if (hiddenAt !== null) {
          deadline += performance.now() - hiddenAt;
          hiddenAt = null;
        }
        host.classList.add('is-counting');
        host.classList.remove('is-paused');
        armExpiry();
      }

      function onVisibility() {
        if (document.visibilityState === 'hidden') {
          clearExpiry();
          if (hiddenAt === null) hiddenAt = performance.now();
          host.classList.add('is-paused');
          return;
        }
        startCountdown();
      }

      const dismiss = () => {
        if (yieldToastDismiss !== dismiss) return;
        yieldToastDismiss = null;
        clearExpiry();
        document.removeEventListener('visibilitychange', onVisibility);
        host.classList.remove('is-visible');
        window.setTimeout(() => host.remove(), 200);
      };
      yieldToastDismiss = dismiss;
      document.addEventListener('visibilitychange', onVisibility);

      // A retry that the guard refuses (the sidebar is still collapsed) keeps
      // the prompt: silently swallowing the click would look like a dead button.
      retry.addEventListener('click', () => {
        if (yieldRetry?.()) dismiss();
      });
      disable.addEventListener('click', () => {
        setEnabled(false);
        dismiss();
      });
      close.addEventListener('click', dismiss);

      host.append(timebar, body, close);
      document.body.append(host);
      void host.offsetWidth;
      host.classList.add('is-visible');
      startCountdown();
    }

    /** Islands settings page: typography studio. Colours and theme stay in the quick panel. */
    function IslandsSettingsPage() {
      const on = useEnabled();
      const compat = useCompat();
      const yielded = useYield();
      const lang = useLocale() ?? 'en';
      const copy = String(lang).toLowerCase().startsWith('zh') ? COPY.zh : COPY.en;
      // Opening the page re-probes: the composer may have mounted since the
      // controller's last look, and the live caret must not run on a stale verdict.
      React.useEffect(() => {
        probeCaretCompatibility();
      }, []);
      return h(
        'div',
        { className: 'isl-settingsPage' },
        h(
          'div',
          { className: 'isl-settingsPageHead' },
          h('span', { className: 'isl-settingsPageLogo' }, h(IslandsLogo, { size: 30 })),
          h(
            'div',
            { className: 'isl-settingsPageHeadText' },
            h('div', { className: 'isl-settingsPageTitle' }, copy.title),
            h('div', { className: 'isl-settingsPageDesc' }, copy.description),
          ),
        ),
        h(
          'div',
          { className: 'isl-settingsMeta' },
          h('span', null, copy.compatDetected),
          h('code', { className: 'isl-settingsMetaValue' }, shellVersion ?? 'unknown'),
          h('span', { className: 'isl-settingsMetaSeparator', 'aria-hidden': true }, '·'),
          h('span', null, copy.compatStructure),
          h(
            'code',
            { className: 'isl-settingsMetaValue' },
            shellStructure === 'scroll' ? copy.compatStructureScroll : copy.compatStructureFlat,
          ),
        ),
        h(CompatibilityBanner, { copy, compat, onForce: forceEnable }),
        compat.forced ? h('div', { className: 'isl-compatForced' }, copy.compatForced) : null,
        h(IslandsTypographySettings, null),
        // Only worth explaining while the skin is still wanted: a user who
        // turned it off themselves should not be told it stepped aside.
        on && yielded.status === 'yielded'
          ? h(
              'div',
              { className: 'isl-prefRow' },
              h(
                'div',
                { className: 'isl-prefText' },
                h('div', { className: 'isl-prefTitle' }, copy.yieldTitle),
                h('div', { className: 'isl-prefDesc' }, copy.yieldBody),
                h(
                  'div',
                  { className: 'isl-prefWarn' },
                  copy.yieldHint,
                  typeof yielded.since === 'number'
                    ? ` · ${copy.yieldSince} ${new Date(yielded.since).toLocaleTimeString()}`
                    : '',
                ),
              ),
              h(
                'button',
                {
                  type: 'button',
                  className: 'isl-yieldAction',
                  onClick: () => yieldRetry?.(),
                },
                copy.yieldRetry,
              ),
            )
          : null,

      );
    }

    function IslandsSectionIcon({ size = 16 }) {
      return h(
        'svg',
        {
          width: size, height: size, viewBox: '0 0 16 16', fill: 'none',
          'aria-hidden': true, stroke: 'currentColor', strokeWidth: 1.15,
          strokeLinejoin: 'round', strokeLinecap: 'round',
        },
        // Faceted crystal diamond (water-crystal rhombus).
        // Outer rhombus silhouette.
        h('path', { d: 'M8 0.9 L14.9 8 L8 15.1 L1.1 8 Z' }),
        // Top table + girdle band, with a soft glass highlight.
        h('path', {
          d: 'M5.1 4.9 L10.9 4.9 L14.9 8 L1.1 8 Z',
          fill: 'currentColor', fillOpacity: 0.16,
        }),
        // Crown facets (table corners up to the apex).
        h('path', { d: 'M8 0.9 L5.1 4.9 M8 0.9 L10.9 4.9' }),
        // Pavilion facets (table corners down to the bottom point).
        h('path', { d: 'M5.1 4.9 L8 15.1 M10.9 4.9 L8 15.1' }),
      );
    }

    return {
      inject: ['slots', 'locale', 'layout', 'theme'],
      apply(ctx) {
        ctx.inject(['uiWorkspace', 'workspaces'], (scope) => {
          uiWorkspaceService = scope.uiWorkspace;
          workspacesService = scope.workspaces;
        });
        // Pinned for the dashboard bridge; optional so hosts without this
        // service still load the rest of the skin.
        ctx.inject(['uiSession'], (scope) => {
          islUiSessionRef = scope.uiSession;
        });

        pluginCtx = ctx;
        localeService = ctx.locale;
        layoutService = ctx.layout;
        slotsService = ctx.slots;
        themeService = ctx.theme;
        applyAccent(readAccent());
        applyTheme(readTheme());
        applyPalette(readPalette());
      applyMaterial(readMaterial());
        applyTypographyRhythm(typographySnapshotOf());
        document.body?.removeAttribute('data-islands-rail-minimal');
        ctx.effect(installThemeMediaListener, 'dsh-islands-ui-plus: system theme listener');

        // The host owns the appearance preference. Whenever its Appearance row
        // (or anything else) changes it, mirror the new scheme onto the skin so
        // both panels read the same value without a reload.
        ctx.effect(() => {
          const off = ctx.on('theme/change', (snapshot) => {
            if (snapshot === undefined || snapshot === null) return;
            // The presenter has just written the native family/size variables.
            // Re-assert our rhythm and notify the studio (which reads the fresh
            // native snapshot), including for changes made in native Settings.
            applyTypographyRhythm(typographySnapshotOf());
            publishTypography();
            const mode = snapshot.preference === 'system' ? 'auto' : snapshot.preference;
            if (THEME_MODES.includes(mode)) {
              const html = document.documentElement;
              const body = document.body;
              if (html !== null) {
                html.setAttribute('data-islands-theme', mode);
                if (snapshot.active?.colorScheme === 'dark') html.setAttribute('data-islands-dark', '1');
                else html.removeAttribute('data-islands-dark');
              }
              if (body !== null) {
                if (snapshot.active?.colorScheme === 'dark') body.setAttribute('data-ds-dark-theme', '');
                else body.removeAttribute('data-ds-dark-theme');
                syncNativeCaption();
              }
            }
            publishPrefs();
          });
          return () => {
            if (typeof off === 'function') off();
          };
        }, 'dsh-islands-ui-plus: host theme listener');

        // The stylesheet is one sheet for every build. Structure differences
        // are expressed by the parts the walker writes, not by a release map.
        shellVersion = readDshVersion();

        ctx.effect(() => {
          const tag = document.createElement('style');
          tag.dataset.plugin = 'dsh-islands-ui-plus';
          tag.dataset.pluginCss = 'dsh-islands-ui-plus/islands.css';
          tag.textContent = CSS;
          const override = document.createElement('style');
          override.dataset.plugin = 'dsh-islands-ui-plus';
          override.dataset.pluginCss = 'dsh-islands-ui-plus/theme.css';
          override.textContent = THEME_OVERRIDE_CSS + '\n' + ISL_DOCK_CSS + '\n' + ISL_ACTIVITY_CSS + '\n' + ISL_TYPOGRAPHY_CSS + '\n' + ISL_MODEL_CAROUSEL_CSS + '\n' + ISL_REASONING_WHEEL_CSS + '\n' + ISL_WHEEL_THEME_CSS + '\n' + ISL_ATTACHMENT_PREVIEW_CSS + '\n' + ISL_PERMISSION_MENU_CSS + '\n' + ISL_CAPTION_SURFACE_CSS + '\n' + ISL_CREDIT_PANEL_CSS + '\n' + ISL_COMPOSER_FIT_CSS + '\n' + ISL_MODEL_TRIGGER_GLASS_CSS + '\n' + ISL_SLASH_MENU_CSS + '\n' + ISL_STATUS_POPOVER_CSS;
          styleTag = tag;
          document.head.appendChild(tag);
          document.head.appendChild(override);
          return () => {
            styleTag = null;
            tag.remove();
            override.remove();
             document.body?.removeAttribute(ATTRIBUTE);
             document.body?.removeAttribute('data-islands-palette');
      document.body?.removeAttribute('data-islands-glass');
             document.body?.removeAttribute('data-islands-type');
             if (document.body) {
               document.body.style.removeProperty('--isl-type-leading');
               document.body.style.removeProperty('--isl-type-weight');
               document.body.style.removeProperty('--isl-type-strong-weight');
               syncNativeCaption();
             }
             document.body?.removeAttribute('data-islands-rail-minimal');
             document.documentElement?.removeAttribute('data-islands-theme');
             document.documentElement?.removeAttribute('data-islands-dark');
             if (hostDarkThemeRestorer !== null) {
               hostDarkThemeRestorer();
               hostDarkThemeRestorer = null;
             }
          };
        }, 'dsh-islands-ui-plus: stylesheet');

        // Mark host nodes before the gate reads them. The walker is the only
        // place that turns a host local class name into a skin part.
        ctx.effect(() => installParts(), 'dsh-islands-ui-plus: host parts');
        ctx.effect(() => installModelMenuAutoDrill(), 'dsh-islands-ui-plus: model menu drill');

        // The status bar + chime dock is mounted by DOM injection into the
        // always-present composer-dock container, so it shows in every composer
        // variant (not just the `composer` variant that the host's slot needs).
        ctx.effect(() => installDockDom(), 'dsh-islands-ui-plus: composer dock dom');
        ctx.effect(() => installRailBlankContextMenu(), 'dsh-islands-ui-plus: rail blank context menu');

        // Everything below turns the chrome on, so it runs only after the gate
        // has confirmed this build still matches the stylesheet.
        const registerSkinChrome = (ctx) => {
          // The rail's fixed anchors read the measured foot stack. Install
          // before the chrome that uses it so the first paint already has the
          // value; the stylesheet's 36px fallback covers a missing seat.
          ctx.effect(() => installFootMeasure(), 'dsh-islands-ui: rail foot measure');

          // The workspace footer panel owns collapse, the remembered height
          // and the drag handle. It only runs while the chrome is on, because
          // it writes the skin's body attributes.
          ctx.effect(() => installFooterPanel(), 'dsh-islands-ui: workspace footer panel');

          // The caret controller only runs with the chrome on: it paints into
          // the composer and reads the skin's body attribute on every frame.
          ctx.effect(() => {
            installCaretController();
            return () => uninstallCaretController();
          }, 'dsh-islands-ui: smooth composer caret');

          ctx.effect(() => {
            const root = document.documentElement;
            let panel = null;
            let styleObserver = null;
            let mountObserver = null;
            let locateFrame = null;
            let retryTimer = null;

            // Publish the right pane's PREFERRED width, not the width the column
            // currently has. The column is 0 while the pane is closed (and while
            // the independent workspace collapse pins the right track), so a
            // measurement-based value can never recover after the pane opens:
            // the track would stay 0 and the panel clamp would keep it hidden.
            // The panel itself always carries its resolved width in
            // `--dsh-sidebar-width` (and its inline width), even while closed.
            const publish = () => {
              if (panel === null) return;
              const value = (panel.style.getPropertyValue('--dsh-sidebar-width') || panel.style.width || '').trim();
              if (value !== '') root.style.setProperty('--isl-rightbar-w', value);
            };

            const watch = (next) => {
              if (next === panel) return;
              styleObserver?.disconnect();
              styleObserver = null;
              panel = next;
              if (panel === null) return;
              styleObserver = new MutationObserver(publish);
              styleObserver.observe(panel, { attributes: true, attributeFilter: ['style'] });
              publish();
            };

            const locate = () => {
              locateFrame = null;
              const next = document.querySelector(HOST.RIGHT_PANEL);
              watch(next);
              if (next === null) return;
              mountObserver?.disconnect();
              mountObserver = null;
              if (retryTimer !== null) {
                clearTimeout(retryTimer);
                retryTimer = null;
              }
            };

            const scheduleLocate = () => {
              if (locateFrame !== null) return;
              locateFrame = requestAnimationFrame(locate);
            };

            locate();
            publishRightbarWidth = locate;
            // The client applies before the shell mounts, so the first query can
            // miss the right pane. Watch until it appears (bounded: a profile
            // without the right pane must not keep a document-wide observer).
            if (panel === null && document.body !== null) {
              mountObserver = new MutationObserver(scheduleLocate);
              mountObserver.observe(document.body, { childList: true, subtree: true });
              retryTimer = setTimeout(() => {
                mountObserver?.disconnect();
                mountObserver = null;
                retryTimer = null;
              }, 10_000);
            }

            return () => {
              if (locateFrame !== null) cancelAnimationFrame(locateFrame);
              if (retryTimer !== null) clearTimeout(retryTimer);
              mountObserver?.disconnect();
              styleObserver?.disconnect();
              if (publishRightbarWidth === locate) publishRightbarWidth = null;
              root.style.removeProperty('--isl-rightbar-w');
            };
          }, 'dsh-islands-ui: rightbar width');

          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register({ name: 'shell.overlay', id: 'islands-topbar', order: -100 }, IslandsTopBar),
          );

          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register({ name: 'shell.overlay', id: 'islands-rail', order: -90 }, IslandsRail),
          );

          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register({ name: 'shell.overlay', id: 'islands-rail-settings', order: -89 }, IslandsRailSettings),
          );

          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register({ name: 'shell.overlay', id: 'islands-glasscard', order: -89 }, IslandsGlassCardButton),
          );

          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register({ name: 'shell.overlay', id: 'islands-update', order: -87 }, IslandsUpdateButton),
          );

          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register({ name: 'shell.overlay', id: 'islands-pinned', order: -88 }, IslandsPinnedSection),
          );

          // Local-only welcome dashboard. It reads the host stores directly and
          // paints nothing outside the hero phase's measured clear band.
          ctx.slots.inject('shell.overlay', () =>
            ctx.slots.register({ name: 'shell.overlay', id: 'islands-activity', order: -86 }, IslandsActivityPanel),
          );

          // Status bar + chime panel under the composer card. The seat is a
          // list owned by the host's InputBar; if a release drops it, the
          // skin keeps working without the dock instead of failing to mount.
          let dockStatusOff = null;
          try {
            dockStatusOff = ctx.slots.inject('conversation.composer.dock', () =>
              ctx.slots.register(
                { name: 'conversation.composer.dock', id: 'islands-dock-status', order: 0 },
                IslandsDockStatus,
              ),
            );
          } catch (error) {
            console.warn('[glass-cards] composer dock seat unavailable', error);
          }
          ctx.effect(
            () => () => {
              if (typeof dockStatusOff === 'function') dockStatusOff();
              dockStatusOff = null;
            },
            'dsh-islands-ui: composer dock status seat',
          );

          // The model picker override is opt-in. The shipped selector renders
          // the native `.options` rows (agent team collaboration, session
          // options) that this menu does not replace, so shadowing it by default
          // would hide those controls. Registering the occupant only while the
          // switch is on keeps the native selector reachable; handing the slot
          // back when the skin steps aside means the composer never loses its
          // selector either.
          ctx.inject(['slots', 'modelDirectories', 'shortcuts'], (scope) => {
            modelDirectories = scope.modelDirectories;
            shortcutsService = scope.shortcuts;

            // Seated under the popup's own effort row and above the agent-team
            // switch. Registered unconditionally: it belongs to the shipped
            // menu, which is the default, not to the opt-in card override.
            let effortSliderOff = null;
            try {
              effortSliderOff = scope.slots.inject('conversation.input.model.options', () =>
                scope.slots.register(
                  { name: 'conversation.input.model.options', id: 'islands-effort-slider', priority: -1 },
                  NativeEffortSlider,
                ),
              );
            } catch (error) {
              console.warn('[glass-cards] reasoning slider seat unavailable', error);
              effortSliderOff = null;
            }
            scope.effect(
              () => () => {
                if (effortSliderOff === null) return;
                const off = effortSliderOff;
                effortSliderOff = null;
                off();
              },
              'dsh-islands-ui: reasoning slider seat',
            );

            // Model wheel: occupy the composer's model seat with the cover-flow
            // deck. This is independent of the native model-menu path (those
            // older opt-in rules are dormant); applying a card always goes
            // through the live directory store.
            let modelWheelOff = null;
            try {
              modelWheelOff = scope.slots.inject('conversation.input.model', () =>
                scope.slots.register(
                  { name: 'conversation.input.model', priority: -1 },
                  IslandsModelCarousel,
                ),
              );
            } catch (error) {
              console.warn('[glass-cards] model wheel seat unavailable', error);
              modelWheelOff = null;
            }
            scope.effect(
              () => () => {
                if (modelWheelOff === null) return;
                const off = modelWheelOff;
                modelWheelOff = null;
                off();
              },
              'dsh-islands-ui-plus: model wheel seat',
            );

            // The level needs its own hit target. It moves out of the shipped
            // model button (the stylesheet hides that button's effort segment)
            // and into this seat. conversation.input.right is a list slot the
            // host renders inside the same flex row, immediately before the
            // model seat; the pill's order: 1 puts it after.
            let effortPillOff = null;
            try {
              effortPillOff = scope.slots.inject('conversation.input.right', () =>
                scope.slots.register(
                  { name: 'conversation.input.right', id: 'islands-effort-pill' },
                  IslandsReasoningWheel,
                ),
              );
            } catch (error) {
              console.warn('[glass-cards] effort pill seat unavailable', error);
              effortPillOff = null;
            }
            scope.effect(
              () => () => {
                if (effortPillOff === null) return;
                const off = effortPillOff;
                effortPillOff = null;
                off();
              },
              'dsh-islands-ui-plus: effort pill seat',
            );

            // The label slot is the only place the shipped popup asks the skin
            // how a model should be written. Contributing it turns each row
            // into "name + one line of what it is" without replacing the menu.
            let modelLabelOff = null;
            try {
              modelLabelOff = scope.slots.inject('conversation.input.model.label', () =>
                scope.slots.register(
                  { name: 'conversation.input.model.label', priority: -1 },
                  ModelLabelCard,
                ),
              );
            } catch (error) {
              console.warn('[glass-cards] model label seat unavailable', error);
              modelLabelOff = null;
            }
            scope.effect(
              () => () => {
                if (modelLabelOff === null) return;
                const off = modelLabelOff;
                modelLabelOff = null;
                off();
              },
              'dsh-islands-ui-plus: model label seat',
            );

          });

          // Take the workspace shortcut over at the shortcut service layer: fixed
          // input listeners run before the catalog dispatch, so the DSH
          // sidebar.left.toggle never swaps in its rail-only render tree.
          ctx.inject(['shortcuts'], (scope) => {
            shortcutsService = scope.shortcuts;

            if (typeof scope.shortcuts.observeFixedInput !== 'function') return;
            const off = scope.shortcuts.observeFixedInput((input) => {
              if (input.type !== 'keydown') return;
              if (!document.body.hasAttribute(ATTRIBUTE)) return;
              const gesture = input.gesture;
              if (gesture.code !== 'KeyB' || gesture.repeat || gesture.composing) return;
              if (!(gesture.meta || gesture.control) || gesture.alt || gesture.shift) return;
              const modal = input.context?.modal;
              if (modal !== null && modal !== undefined && modal !== 'sidebar') return;
              // Desktop delivers the platform's primary chord through the native
              // keyboard bridge, bypassing fixed input. Let that path collapse the
              // DSH and let the frame observer below convert it; intercepting both
              // would toggle twice. The secondary chord is handled here.
              const runtime = scope.shortcuts.runtime;
              const platform = scope.shortcuts.platform;
              const nativeOwned =
                runtime === 'desktop' &&
                ((platform === 'macos' && gesture.meta && !gesture.control) ||
                  (platform !== 'macos' && gesture.control && !gesture.meta));
              if (nativeOwned) return;
              input.consume();
              toggleWorkspace();
            });
            scope.effect(() => off, 'dsh-islands-ui: workspace collapse shortcut');
          });

          // The native primary chord reaches DSH's own sidebar collapse before
          // any fixed listener. Convert that collapse into the skin's workspace
          // state and restore the expanded sidebar render tree so the host rail
          // never stays on screen. Not every host collapse is a user gesture:
          // below 1024px, across a breakpoint resize, or when a narrow right
          // panel opens, the host collapses on its own. Those automatic
          // collapses always HIDE the workspace (never toggle it), so a user
          // who collapsed the workspace does not get it flipped back open by a
          // resize. `hostCollapseAction` owns that decision and is unit tested.
          //
          // Another participant can own the shell as well: a plugin that wants
          // the sidebar collapsed asks the host for it and answers every restore
          // with another collapse. Converting those turns two plugins into one
          // loop — measured at about one round a second against ds-bot's Bot
          // mode on 0.2.2-rc.5 — so the counter that decides when to stand down
          // sits on this same synchronous path. A timer would never run if the
          // loop closed inside a single task. `createYieldGuard` owns that call.
          ctx.effect(() => {
            let observer;
            let timer;
            let resizedAt = 0;

            const guard = createYieldGuard({
              schedule: (run, ms) => window.setTimeout(run, ms),
              cancel: (id) => window.clearTimeout(id),
              apply: (active) => {
                // Standing down hands the host back untouched; returning
                // re-applies the attribute the components and styles read.
                skinSuspended = !active;
                syncAttribute();
              },
              read: () => document.querySelector(FRAME)?.hasAttribute('data-sidebar-collapsed') === true,
              isHidden: () => document.visibilityState === 'hidden',
              onChange: (state) => setYieldState(state),
              onPrompt: () => {
                if (!yieldPromptMuted) showYieldToast();
              },
            });
            yieldRetry = () => guard.retry(Date.now());

            const onResize = () => { resizedAt = Date.now(); };
            const onVisibility = () => {
              resizedAt = Date.now();
              guard.wake(Date.now());
            };
            window.addEventListener('resize', onResize);
            document.addEventListener('visibilitychange', onVisibility);

            const fix = () => {
              const frame = document.querySelector(FRAME);
              if (frame === null) return;
              const collapsed = frame.hasAttribute('data-sidebar-collapsed');
              // The guard sees every observation, including the ones it answers
              // with `skip`: while stood down it is the only thing watching for
              // the moment the sidebar stays expanded again.
              if (guard.observe(collapsed, Date.now()) !== 'convert') return;
              const action = hostCollapseAction({
                skinEnabled: document.body.hasAttribute(ATTRIBUTE),
                drawer: frame.hasAttribute('data-sidebar-drawer'),
                width: window.innerWidth,
                recentResize: resizedAt !== 0 && Date.now() - resizedAt < RESIZE_GRACE_MS,
                skinCollapsed: document.body.hasAttribute(WORKSPACE_ATTR),
              });
              if (action === 'ignore') return;
              if (action === 'clear') {
                // Drawer mode owns the workspace; the independent skin
                // collapse must never hide the drawer's workspace.
                setWorkspaceCollapsed(false);
                return;
              }
              setWorkspaceCollapsed(action === 'collapse');
              layoutService?.toggleSidebar();
            };
            const attach = () => {
              const frame = document.querySelector(FRAME);
              if (frame === null) {
                timer = window.setTimeout(attach, 200);
                return;
              }
              fix();
              observer = new MutationObserver(fix);
              observer.observe(frame, {
                attributes: true,
                attributeFilter: ['data-sidebar-collapsed', 'data-sidebar-drawer'],
              });
            };
            attach();
            return () => {
              window.clearTimeout(timer);
              guard.stop();
              yieldRetry = null;
              observer?.disconnect();
              window.removeEventListener('resize', onResize);
              document.removeEventListener('visibilitychange', onVisibility);
            };
          }, 'dsh-islands-ui: native collapse conversion');

          // Windows keeps DSH's native toggle in the caption row. The native
          // layout action closes the sidebar by setting its width to 0 and
          // reopens it at the contract default, forgetting the user's drag
          // width. Run the skin's width-preserving workspace collapse from
          // that same control instead; the native button stays where it is.
          ctx.effect(() => {
            const onClick = (event) => {
              if (!(event.target instanceof Element)) return;
              if (!document.body.hasAttribute(ATTRIBUTE)) return;
              if (!document.documentElement.hasAttribute('data-windows-titlebar')) return;
              if (!(event.target.closest(HOST.SIDEBAR_TOGGLE) instanceof HTMLElement)) return;
              // React delegates its onClick at the root; stop the click before
              // it reaches that listener so DSH's toggleSidebar never runs.
              event.preventDefault();
              event.stopImmediatePropagation();
              toggleWorkspace();
            };
            document.addEventListener('click', onClick, true);
            return () => document.removeEventListener('click', onClick, true);
          }, 'dsh-islands-ui: windows workspace toggle');
        };
        skinRegistrar = () => registerSkinChrome(ctx);

        ctx.slots.inject('settings.section', () =>
          ctx.slots.register(
            { name: 'settings.section', id: 'islands-ui-plus', order: 31, label: 'Glass Cards UI' },
            IslandsSettingsPage,
          ),
        );

        ctx.slots.inject('settings.section.icon', () =>
          ctx.slots.register({ name: 'settings.section.icon', id: 'islands-ui-plus' }, IslandsSectionIcon),
        );

        if (isForced()) {
          shellStructure = detectStructure();
          setCompat({ status: 'ok', missing: [], forced: true, version: shellVersion, structure: shellStructure });
          activate();
          return;
        }
        ctx.effect(() => {
          const gate = createCompatGate({
            doc: document,
            win: window,
            missingAnchors,
            rootSlot: HOST.ROOT_SLOT,
            publish: ({ status, missing }) => {
              shellStructure = detectStructure();
              setCompat({ status, missing, forced: isForced(), version: shellVersion, structure: shellStructure });
            },
            readStored,
            showToast: showCompatibilityToast,
            dismissToast: () => {
              if (compatToastDismiss !== null) compatToastDismiss();
            },
            activate,
            warn: (message, detail) =>
              console.warn(message, { version: shellVersion, structure: shellStructure, ...detail }),
            info: (message) => console.info(message),
          });
          gate.start();
          return () => gate.stop();
        }, 'dsh-islands-ui: compatibility gate');      },
    };
  },
});
