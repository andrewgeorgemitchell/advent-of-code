# Advent of Code

This repo uses bun to run typescript files without having to compile them first. It also uses the bun test command to run tests.

- [Advent of Code](#advent-of-code)
  - [Advent of TypeScript](#advent-of-typescript)
  - [Advent of Code](#advent-of-code-1)
    - [Prerequisites](#prerequisites)
    - [2026](#2026)
    - [Run the code](#run-the-code)
    - [Run the tests](#run-the-tests)

## Advent of TypeScript

Install dependencies with bun by running `bun install`

Advent of typescript is simple compile checking, so you do not need to run anything if you editor is already checking for typescript errors.

## Advent of Code

### Prerequisites

Install the tools pinned in `.tool-versions` (bun, and Node for the web app) with `mise install`, then run `bun install`. Bun is the package manager: use `bun add` / `bun remove`, and commit `bun.lock`.

### 2026

Each day has a script, `26-01` to `26-12`:

```bash
bun run 26-01          # first run creates 2026/day01/ from a template
bun run 26-01          # after you paste your input into day01.data.txt: prints both parts with timings
bun run 26-01 --test   # runs that day's tests
```

Each day exports `part1(input)` and `part2(input)` from `dayNN.ts`. The runner (`advent-of-code/2026/run.ts`) reads the input file and calls them.

### Run the code

You can run any file individually by running the following command:

```bash
bun run <path-to-file>
```

### Run the tests

You can run the tests for any file individually by running the following command:

```bash
bun test:watch 2023/day01
```

Will run the tests for the `2023/day01` folder
