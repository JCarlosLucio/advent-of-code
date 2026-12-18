/* --- Day 3: Foggy Forest --- Part A --- */
// https://adventofcode.com/2026/day/3

const file = Bun.file('input.txt');
const input = await file.text();

// const testInput = `#...#
// .....
// .....
// .....
// #...#`; // 1 square

// const testInput = `.##..
// .##.#
// .....
// #.##.
// ..##.`; // 2 squares

// const testInput = `#.#.#
// .....
// #.#.#
// .....
// #.#.#`; // 5 squares

const testInput = `#####
#####
#####
#####
#####`; // 30 squares

const DIRECTIONS: [number, number][] = [
  [0, 1], // right
  [1, 1], // down-right
  [1, 0], // down
];
const TREE = '#';
const GROUND = '.';
const CORNERS_NEEDED = 3;

function parseInput(input: string): string[][] {
  return input.split('\n').map((row) => row.split(''));
}

function countSquaresFrom(start: [number, number], grid: string[][]): number {
  let count = 0;
  let k = 1;
  while (true) {
    // check expanding outwards until any of the directions is undefined
    //  if all directions have a # (corners == CORNERS_NEEDED), then count square, but continue
    let corners = 0;
    for (const dir of DIRECTIONS) {
      const row = start[0] + dir[0] * k;
      const col = start[1] + dir[1] * k;

      const val = grid?.[row]?.[col];
      if (val === undefined) {
        return count;
      }
      if (val === GROUND) {
        break;
      }
      corners++;
    }

    if (corners == CORNERS_NEEDED) {
      count++;
    }

    k++;
  }
}

function countGridSquares(input: string): number {
  const grid = parseInput(input);
  const ROWS = grid.length;
  const COLS = grid[0].length;

  let count = 0;
  for (let i = 0; i < ROWS; i++) {
    for (let j = 0; j < COLS; j++) {
      const cell = grid[i][j];
      if (cell === TREE) {
        count += countSquaresFrom([i, j], grid);
      }
    }
  }

  return count;
}

console.log('Number of squares: ', countGridSquares(input)); // Result: 352
