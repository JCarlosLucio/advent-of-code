/* --- Day 2: Fulminating Farmland --- Part B --- */
// https://adventofcode.com/2026/day/2#part2

const file = Bun.file('input.txt');
const input = await file.text();

// const testInput = `rybryb`; // 32
// const testInput = `vrvbvg`; // 33
// const testInput = `groovyyoyo`; // 55
const testInput = `roygbvroygbvroygbv`; // 103

const waypoints = 'roygbv';
const start = 'r';
// { r: 0, o: 1, y: 2, g: 3, b: 4, v: 5 }
const positions = new Map([...waypoints].map((char, index) => [char, index]));

function parseInput(input: string): Map<string, number> {
  return input
    .split('')
    .reduce(
      (acc, cur) => acc.set(cur, (acc.get(cur) ?? 0) + 1),
      new Map<string, number>()
    );
}

function getDistance(from: string, to: string): number {
  const fromDist = positions.get(from);
  const toDist = positions.get(to);

  if (fromDist === undefined || toDist === undefined) {
    throw Error(`Unknown waypoint: ${!toDist ? to : from}`);
  }

  const len = waypoints.length;
  return (toDist - fromDist + len) % len || len;
}

function createPath(waypointCount: Map<string, number>) {
  let path = start.repeat(waypointCount.get(start) ?? 0);

  // loop through waypoints backwards without start
  for (let i = waypoints.length - 1; i > 0; i--) {
    const waypoint = waypoints[i];
    path += waypoint.repeat(waypointCount.get(waypoint) ?? 0);
  }

  return path;
}

function totalDistance(input: string) {
  const waypointCount = parseInput(input);
  const path = createPath(waypointCount);

  let distance = 0;
  let lastPos = start;

  for (const pos of path) {
    distance += getDistance(lastPos, pos);
    lastPos = pos;
  }

  return distance;
}

console.log('Total rearranged distance travelled: ', totalDistance(input)); // Distance: 5851
