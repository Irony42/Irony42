// Updates the "Latest release" line of README.md from the latest EventSlide
// release, and the date in the man-page footer to that release's month
// (the date of a man page is the date of its last change).
// Leaves the file untouched when both already match.
import { readFileSync, writeFileSync } from 'node:fs'

const README = new URL('../../README.md', import.meta.url)
const WIDTH = 77
const LEFT = 'Laval'
const RIGHT = 'IRONY42(1)'

const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'irony42-profile' }
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`

const res = await fetch('https://api.github.com/repos/Irony42/EventSlide/releases/latest', { headers })
if (!res.ok) throw new Error(`GitHub API answered ${res.status}`)
const { tag_name: tag, published_at: publishedAt } = await res.json()
if (!/^v\d+\.\d+\.\d+$/.test(tag)) throw new Error(`Unexpected tag: ${tag}`)

const published = new Date(publishedAt)
const day = published.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })
const month = published.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'Europe/Paris' })

const before = readFileSync(README, 'utf8')
const releaseLine = /Latest release: v\d+\.\d+\.\d+ \([^)]*\)\./
if (!releaseLine.test(before)) throw new Error('Release line not found in README.md')

const footerLine = /^Laval +\S.*? +IRONY42\(1\)(?=\r?$)/m
if (!footerLine.test(before)) throw new Error('Footer line not found in README.md')

const start = Math.floor((WIDTH - month.length) / 2) + 1
const footer = (LEFT.padEnd(start) + month).padEnd(WIDTH - RIGHT.length) + RIGHT

const after = before
  .replace(releaseLine, `Latest release: ${tag} (${day}).`)
  .replace(footerLine, footer)
if (after === before) {
  console.log(`Already at ${tag}`)
  process.exit(0)
}

writeFileSync(README, after)
console.log(`README.md now shows ${tag} (${day})`)
