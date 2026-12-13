/* --- Day 2: Fulminating Farmland --- Part A --- */
// https://adventofcode.com/2026/day/2

const file = Bun.file('input.txt');
const input = await file.text();

const testInput = `obbvb`; // 16
// const testInput = `roygbv`; // 11
// const testInput = `vbgyor`; // 30
// const testInput = `vvvvvv`; // 35

const waypoints = 'roygbv';
const start = 'r';
// { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 }
const positions = new Map([...waypoints].map((char, index) => [char, index]));

function getDistance(from: string, to: string): number {
  const fromDist = positions.get(from);
  const toDist = positions.get(to);

  if (fromDist === undefined || toDist === undefined) {
    throw Error(`Unknown waypoint: ${!toDist ? to : from}`);
  }

  const len = waypoints.length;
  return (toDist - fromDist + len) % len || len;
}

function totalDistance(input: string) {
  let distance = 0;
  let lastPos = start;

  for (const pos of input) {
    distance += getDistance(lastPos, pos);
    lastPos = pos;
  }

  return distance;
}

console.log('Total distance travelled: ', totalDistance(input)); // Distance: 3527
