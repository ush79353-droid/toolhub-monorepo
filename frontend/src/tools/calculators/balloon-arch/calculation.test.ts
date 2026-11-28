/**
 * Assert self-check — run: npx tsx src/tools/calculators/balloon-arch/calculation.test.ts
 */

import {
  allocateBalloonColors,
  calculateArchLength,
  calculateExtraBalloons,
  calculateHalfEllipseLength,
  calculateIndividualBalloonCost,
  calculatePackRequirements,
  calculateRegularBalloonCount,
  calculateSemicircleLength,
  calculateClusterCount,
  calculateClusteredBalloonCount,
  convertLength,
  convertLengthToMeters,
} from './calculation';
import { createEmptyInput } from './types';
import { validateBalloonArchInputs } from './validation';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function nearly(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Geometry
const semi = calculateSemicircleLength(4);
assert(nearly(semi, (Math.PI * 4) / 2), `semi ${semi}`);
assert(
  nearly(calculateArchLength({ geometry: 'semicircle', widthMeters: 4, heightMeters: 2 }), semi),
  'arch semicircle',
);
assert(
  nearly(
    calculateArchLength({
      geometry: 'measured',
      widthMeters: 4,
      heightMeters: 2,
      measuredLengthMeters: 5.5,
    }),
    5.5,
  ),
  'measured',
);
const half = calculateHalfEllipseLength(4, 2);
assert(half > 0 && Number.isFinite(half), 'half-ellipse');
assert(
  nearly(convertLengthToMeters(100, 'cm'), 1),
  'cm→m',
);
assert(nearly(convertLength(12, 'in', 'cm'), 30.48), 'in→cm');

// Quantity
assert(calculateRegularBalloonCount(6.283185307179586, 0.2, 1) === 32, 'regular 32');
assert(calculateClusterCount(6.2832, 0.17) === 37, 'clusters');
assert(calculateClusteredBalloonCount(10, 4) === 40, 'cluster balloons');
assert(calculateExtraBalloons(32, 10) === 4, 'extras');
assert(calculateIndividualBalloonCost(36, 25) === 900, 'cost');

const packs = calculatePackRequirements(36, 50);
assert(packs.packsRequired === 1, 'packs');
assert(packs.unusedBalloons === 14, 'leftover');

const colors = allocateBalloonColors(36, [
  { id: 'a', label: 'Blue', hex: '#00f', percent: 40 },
  { id: 'b', label: 'White', hex: '#fff', percent: 30 },
  { id: 'c', label: 'Gold', hex: '#fc0', percent: 20 },
  { id: 'd', label: 'Silver', hex: '#ccc', percent: 10 },
]);
assert(
  colors.reduce((s, c) => s + c.count, 0) === 36,
  `color sum ${colors.map((c) => c.count).join(',')}`,
);

// Fixture via default input
const v = validateBalloonArchInputs(createEmptyInput());
assert(v.isValid && v.result != null, 'default validates');
const r = v.result!;
assert(nearly(r.archLengthMeters, Math.PI * 2, 1e-4), `L ${r.archLengthMeters}`);
assert(r.baseBalloons === 32, `base ${r.baseBalloons}`);
assert(r.extraBalloons === 4, 'extra');
assert(r.recommendedBalloons === 36, 'total');
assert(nearly(r.balloonCost, 900), `cost ${r.balloonCost}`);

console.log('balloon-arch calculation.test.ts: ok');
