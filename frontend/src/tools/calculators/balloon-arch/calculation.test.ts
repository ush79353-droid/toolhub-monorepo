/**
 * Assert self-check — run: npx tsx src/tools/calculators/balloon-arch/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  allocateBalloonColors,
  calculateArchLength,
  calculateBalloonArch,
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
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Geometry
const semi = calculateSemicircleLength(4);
assert.ok(nearly(semi, (Math.PI * 4) / 2), `semi ${semi}`);
assert.ok(
  nearly(calculateArchLength({ geometry: 'semicircle', widthMeters: 4, heightMeters: 2 }), semi),
  'arch semicircle',
);
assert.ok(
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
assert.ok(half > 0 && Number.isFinite(half), 'half-ellipse');
assert.ok(
  nearly(convertLengthToMeters(100, 'cm'), 1),
  'cm→m',
);
assert.ok(nearly(convertLength(12, 'in', 'cm'), 30.48), 'in→cm');

// Quantity
assert.equal(calculateRegularBalloonCount(6.283185307179586, 0.2, 1), 32);
assert.equal(calculateClusterCount(6.2832, 0.17), 37);
assert.equal(calculateClusteredBalloonCount(10, 4), 40);
assert.equal(calculateExtraBalloons(32, 10), 4);
assert.equal(calculateIndividualBalloonCost(36, 25), 900);

const packs = calculatePackRequirements(36, 50);
assert.equal(packs.packsRequired, 1);
assert.equal(packs.unusedBalloons, 14);

const colors = allocateBalloonColors(36, [
  { id: 'a', label: 'Blue', hex: '#00f', percent: 40 },
  { id: 'b', label: 'White', hex: '#fff', percent: 30 },
  { id: 'c', label: 'Gold', hex: '#fc0', percent: 20 },
  { id: 'd', label: 'Silver', hex: '#ccc', percent: 10 },
]);
assert.equal(
  colors.reduce((s, c) => s + c.count, 0),
  36,
);

// Fixture via default input
const v = validateBalloonArchInputs(createEmptyInput());
assert.ok(v.isValid && v.result != null, 'default validates');
const r = v.result!;
assert.ok(nearly(r.archLengthMeters, Math.PI * 2, 1e-4), `L ${r.archLengthMeters}`);
assert.equal(r.baseBalloons, 32);
assert.equal(r.extraBalloons, 4);
assert.equal(r.recommendedBalloons, 36);
assert.ok(nearly(r.balloonCost, 900), `cost ${r.balloonCost}`);

{
  const worked = calculateBalloonArch({
    ...WORKED_EXAMPLE.inputs,
    colors: [...WORKED_EXAMPLE.inputs.colors],
    materials: [...WORKED_EXAMPLE.inputs.materials],
  });
  assert.ok(worked);
  assert.ok(
    Math.abs(worked.archLengthMeters - WORKED_EXAMPLE.outputs.archLengthMeters) < 1e-6
  );
  assert.equal(worked.baseBalloons, WORKED_EXAMPLE.outputs.baseBalloons);
  assert.equal(worked.extraBalloons, WORKED_EXAMPLE.outputs.extraBalloons);
  assert.equal(worked.recommendedBalloons, WORKED_EXAMPLE.outputs.recommendedBalloons);
  assert.equal(worked.balloonCost, WORKED_EXAMPLE.outputs.balloonCost);
  assert.equal(worked.totalProjectCost, WORKED_EXAMPLE.outputs.totalProjectCost);
}

console.log('balloon-arch calculation.test.ts: ok');
