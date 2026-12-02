const parse = (input: string) => input.trimEnd().split('\n')

const sortByFrequency = (lines: string[]) => [...lines
  .reduce((acc, line) => {
    if (line !== '') {
      if (acc.has(line)) {
        acc.set(line, acc.get(line)! + 1)
      } else {
        acc.set(line, 1)
      }
    }
    return acc
  }, new Map<string, number>()).entries()]
  .sort((a, b) => b[1] - a[1]).map(([line]) => parseInt(line, 10))

export const part1 = (input: string) => {
  const lines = parse(input)
  const sorted = sortByFrequency(lines)
  const [most1, most2, most3] = sorted
  return most1 * most2 * most3
}

export const part2 = (input: string) => {
  const lines = parse(input)
  const sorted = sortByFrequency(lines)
  return sorted[sorted.length - 1] * sorted[sorted.length - 2] * sorted[sorted.length - 3]
}
