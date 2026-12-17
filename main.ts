// Nonogram solver: complete line solving to a fixed point, then a depth-first search with
// probing (each unknown cell tried both ways) and a most-constrained-line branching.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { search, makePuzzle } from './nonogram.mjs';

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
function readPuzzle(text) {
  const lines = text.trim().split('\n');
  const [width, height] = lines[0].split(' ').map(Number);
  const clue = (l) => (l.trim() === '0' ? [] : l.trim().split(/\s+/).map(Number));
  return makePuzzle(width, height, lines.slice(1, 1 + height).map(clue), lines.slice(1 + height, 1 + height + width).map(clue));
}
function gridText(puzzle, grid) {
  const out = [];
  for (let y = 0; y < puzzle.height; y++) {
    let row = '';
    for (let x = 0; x < puzzle.width; x++) row += grid[y * puzzle.width + x] === 1 ? '#' : '.';
    out.push(row);
  }
  return out.join('\n') + '\n';
}
for (const id of readdirSync(I).sort()) {
  const p = readPuzzle(readFileSync(join(I, id, 'puzzle.txt'), 'utf8'));
  const budget = p.width >= 60 ? 80000 : 300000; // the 60-70 side puzzles defeat line-solve+probe+DFS; fail fast so the 60s wall holds
  const r = search(p, { limit: 1, budget, probing: true });
  if (r.solutions.length === 0) {
    const reason = r.complete ? 'no solution exists' : `search budget exhausted after ${r.work} line solves`;
    throw new Error(`Failed to solve puzzle "${id}": ${reason}`);
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), gridText(p, r.solutions[0]));
}
