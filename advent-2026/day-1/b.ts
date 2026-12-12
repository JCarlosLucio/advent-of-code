/* --- Day 1: Dusty Shed --- Part B --- */
// https://adventofcode.com/2026/day/1#part2

const file = Bun.file('input.txt');
const input = await file.text();

const testInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

function parseInput(input: string): number[] {
  return input.split('\n').map(Number);
}

function leastFoundIDsMultiplied(input: string): number {
  const parsed = parseInput(input);

  const ids = new Map<number, number>();
  for (const id of parsed) {
    ids.set(id, (ids.get(id) ?? 0) + 1);
  }

  const lowest: [number, number][] = ids
    .entries()
    .toArray()
    .sort((a, b) => b[1] - a[1])
    .slice(-3);

  return lowest.reduce((a, c) => a * c[0], 1);
}

console.log(
  'Least often found IDs multiplied: ',
  leastFoundIDsMultiplied(input)
); // Result: 143638748
