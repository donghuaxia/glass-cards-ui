// Pulls the bilingual release notes for a tag out of CHANGELOG.md.
//
// The release page exists for the person who installs the skin, so it has to
// say what changed for them, in the language they read. Two rules follow from
// that and both are enforced here rather than left to habit:
//
//   1. The notes come from the CHANGELOG section for the tag, not from GitHub's
//      generated commit list. "Fix typo in comment" and "the sidebar had no
//      working backdrop blur" carry the same weight in a commit list; in a
//      changelog they do not.
//
//   2. The section must carry both a Chinese and an English half. A missing
//      half fails the job, so a release cannot publish with only one language
//      — the check that would have caught it is this one, and it runs before
//      the release exists.
//
// Writes release-notes.md. Usage:
//   node .github/scripts/release-notes.mjs <tag> [output]

import { readFileSync, writeFileSync } from 'node:fs'

const [tag, outPath = 'release-notes.md'] = process.argv.slice(2)
if (!tag) {
  console.error('usage: node release-notes.mjs <tag> [output]')
  process.exit(1)
}

// Tags are `v1.0.2`; changelog headings are `## [1.0.2] — 2026-11-29`.
const version = tag.replace(/^v/, '')
const escaped = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

const text = readFileSync('CHANGELOG.md', 'utf8')

// Everything between this version's heading and the next `## [` heading.
//
// The end-of-input alternative is `(?![\s\S])`, not `$`: under the `m` flag `$`
// matches before every newline, so a lazy `([\s\S]*?)` stops at zero length and
// every version resolves to an empty section.
const pattern = new RegExp(
  `^## \\[${escaped}\\][^\\n]*\\n([\\s\\S]*?)(?=^## \\[|(?![\\s\\S]))`,
  'm',
)
const section = text.match(pattern)?.[1]?.trim() ?? ''

if (!section) {
  console.error(
    `no CHANGELOG section for ${version}.\n` +
      `Add "## [${version}] — YYYY-MM-DD" with both a "### 中文" and a "### English" part.`,
  )
  process.exit(1)
}

// Both halves, each with actual content under it rather than a bare heading.
const halves = {
  '### 中文': /^###\s*中文\s*$([\s\S]*?)(?=^###\s|(?![^]))/m,
  '### English': /^###\s*English\s*$([\s\S]*?)(?=^###\s|(?![^]))/m,
}

const missing = []
for (const [heading, re] of Object.entries(halves)) {
  const body = section.match(re)?.[1]?.trim() ?? ''
  if (!body) missing.push(heading)
}

if (missing.length) {
  console.error(
    `CHANGELOG section for ${version} is not bilingual — missing content under: ${missing.join(', ')}\n` +
      `The release page shows this section verbatim, so both halves are required.`,
  )
  process.exit(1)
}

writeFileSync(outPath, `${section}\n`)
const [zh, en] = ['### 中文', '### English'].map(
  (h) => section.match(halves[h])?.[1]?.trim().length ?? 0,
)
console.log(`release notes: ${section.length} chars total (zh ${zh} / en ${en})`)
