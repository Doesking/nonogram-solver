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
