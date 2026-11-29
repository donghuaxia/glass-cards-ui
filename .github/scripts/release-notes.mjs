// Pulls the release notes for a tag out of CHANGELOG.md.
//
// The release page exists for the person who installs the skin, so it has to
// say what changed for them. GitHub's generated notes say what commits landed,
// which is a different and much less useful question: "Fix typo in comment" and
// "the sidebar had no working backdrop blur" are the same weight in that list.
//
// Writes release-notes.md next to the workflow. An empty file means the tag has
// no section — the workflow then falls back to --generate-notes, so a release
// made without a changelog entry still succeeds.
//
// Usage: node .github/scripts/release-notes.mjs <tag> <output-path>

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
const match = text.match(pattern)
const section = match?.[1]?.trim() ?? ''

if (!section) {
  console.log(`no CHANGELOG section for ${version} — falling back to generated notes`)
  writeFileSync(outPath, '')
  process.exit(0)
}

writeFileSync(outPath, `${section}\n`)
console.log(`release notes from CHANGELOG: ${section.length} chars`)
