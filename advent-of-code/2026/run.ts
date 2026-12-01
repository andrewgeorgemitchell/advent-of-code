/**
 * Runs (and on first use, scaffolds) a day of Advent of Code 2026.
 *
 *   bun run 26-01        -> advent-of-code/2026/day01
 *   bun run 26-01 --test -> runs that day's tests instead
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'

const [dayArg, ...flags] = Bun.argv.slice(2)
const dayNumber = /^\d{1,2}$/.test(dayArg ?? '') ? Number(dayArg) : NaN
const unknownFlags = flags.filter((flag) => flag !== '--test')
if (!(dayNumber >= 1 && dayNumber <= 12) || unknownFlags.length > 0) {
  console.error('Usage: bun run 26-<day> [--test]   (day 01-12)')
  process.exit(1)
}
const runTests = flags.includes('--test')

const day = `day${String(dayNumber).padStart(2, '0')}`
const dir = `${import.meta.dir}/${day}`
const solutionPath = `${dir}/${day}.ts`
const dataPath = `${dir}/${day}.data.txt`

// Create whichever of the day's files are missing; never overwrite existing ones.
const scaffold: [path: string, contents: string][] = [
  [solutionPath, solutionTemplate()],
  [`${dir}/${day}.test.ts`, testTemplate(day)],
  [dataPath, ''],
]
const missing = scaffold.filter(([path]) => !existsSync(path))
if (missing.length > 0) {
  mkdirSync(dir, { recursive: true })
  // 'wx' fails instead of overwriting if the file appeared since the check above.
  for (const [path, contents] of missing) writeFileSync(path, contents, { flag: 'wx' })
  console.log(`Created in ${dir}:`)
  for (const [path] of missing) console.log(`  ${path.slice(dir.length + 1)}`)
  // A brand-new day has nothing to solve yet; otherwise carry on and run it.
  if (missing.some(([path]) => path === solutionPath)) {
    console.log(`Paste your puzzle input into ${day}.data.txt`)
    console.log(`Puzzle: https://adventofcode.com/2026/day/${dayNumber}`)
    if (!runTests) process.exit(0)
  }
}

if (runTests) {
  const proc = Bun.spawn(['bun', 'test', dir], { stdio: ['inherit', 'inherit', 'inherit'] })
  process.exit(await proc.exited)
}

const input = await Bun.file(dataPath).text()
if (input.trim() === '') {
  console.error(`No input yet. Paste it into ${dataPath}`)
  process.exit(1)
}

const solution: {
  part1: (input: string) => unknown
  part2: (input: string) => unknown
} = await import(solutionPath)

for (const part of ['part1', 'part2'] as const) {
  const start = Bun.nanoseconds()
  const answer = await solution[part](input)
  const ms = (Bun.nanoseconds() - start) / 1e6
  console.log(`${part}: ${answer}  (${ms.toFixed(2)}ms)`)
}

function solutionTemplate() {
  return `const parse = (input: string) => input.trimEnd().split('\\n')

export const part1 = (input: string) => {
  const lines = parse(input)
  return lines.length
}

export const part2 = (input: string) => {
  const lines = parse(input)
  return lines.length
}
`
}

function testTemplate(day: string) {
  return `import { describe, expect, test } from 'bun:test'
import { part1, part2 } from './${day}'

const example = \`\`

describe('${day}', () => {
  test.todo('part 1 example', () => {
    expect(part1(example)).toBe(0)
  })

  test.todo('part 2 example', () => {
    expect(part2(example)).toBe(0)
  })
})
`
}
