# Nonogram solver

A nonogram (paint-by-numbers) solver for the make.fun bounty *Build the best nonogram solver, 2 December 2026*.

It reads each instance's `puzzle.txt` (width, height, then the block lengths of every row and column),
solves it by complete line solving to a fixed point and then a depth-first search with probing
(each unknown cell tried both ways) and a most-constrained-line branching, and writes the grid to
`solution.txt`.

Run it on a set of instances:

```sh
MAKEFUN_INPUT_DIR=path/to/input MAKEFUN_OUTPUT_DIR=path/to/output node main.ts
```

## Algorithm

The solver (`nonogram.mjs`, pure — it reads nothing but its arguments) works in three layers:

1. **Complete line solving** (`solveLine` / `lineSolve`): each row and column is solved exactly
   with forward/backward dynamic programming over block placements, so every cell that all
   consistent arrangements agree on is settled. Lines are re-solved to a fixed point, with dirty
   tracking so only lines touched by a change are revisited.
2. **Probing** (`probe`): each unknown cell is tried both filled and empty; a value that leads to
   a contradiction is ruled out, and cells both trials agree on are set. Passes repeat until
   nothing moves.
3. **Depth-first search** (`search`): if probing stalls, it branches on the first unknown cell of
   the most constrained line (fewest unknowns), settling each node with line solving plus probing.
   Work is counted in line solves against a budget, never the clock, so runs are deterministic.
   `main.ts` caps the budget (300,000 line solves, 80,000 for puzzles 60+ cells wide) and fails
   loudly when no solution is found within it.

## Example

Input directory layout — one folder per instance, each holding a `puzzle.txt`:

```
input/
  demo/
    puzzle.txt
```

`puzzle.txt` for a 5x5 plus sign (first line `width height`, then one clue line per row, then one
per column; `0` means an empty line):

```
5 5
1
1
5
1
1
1
1
5
1
1
```

Running the command above writes `output/demo/solution.txt`:

```
..#..
..#..
#####
..#..
..#..
```

`#` is a filled cell, `.` an empty one.
