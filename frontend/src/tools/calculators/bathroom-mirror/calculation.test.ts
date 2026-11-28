/**
 * Assert self-check — run: npx tsx src/tools/calculators/bathroom-mirror/calculation.test.ts
 */

import {
  calculateAvailableHeight,
  calculateCircularMirrorDiameter,
  calculateDoubleMirrorWidth,
  calculateMirrorBottomHeight,
  calculateMirrorCenterHeight,
  calculateMirrorTopHeight,
  calculateRectangularMirrorHeight,
  calculateSingleMirrorWidth,
  convertLength,
  convertLengthToMm,
  convertMmToLength,
  MM_PER_IN,
} from './calculation';
import { createEmptyInput } from './types';
import { validateBathroomMirrorInputs } from './validation';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function nearly(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

assert(nearly(MM_PER_IN, 25.4), 'inch mm');
assert(nearly(convertLengthToMm(1, 'in'), 25.4), '1 in');
assert(nearly(convertLength(12, 'in', 'ft'), 1), '12 in = 1 ft');
assert(nearly(convertMmToLength(304.8, 'ft'), 1), 'ft');

assert(calculateSingleMirrorWidth(36, 2) === 32, 'width');
assert(calculateMirrorBottomHeight(34, 6) === 40, 'bottom');
assert(calculateAvailableHeight(96, 40, 8) === 48, 'available');
assert(
  nearly(calculateRectangularMirrorHeight(32, 1.2, 48), 38.4),
  'height',
);
assert(calculateCircularMirrorDiameter(36, 2, 48) === 32, 'circle lim width');
assert(calculateCircularMirrorDiameter(36, 2, 20) === 20, 'circle lim height');
assert(nearly(calculateDoubleMirrorWidth(60, 2, 4), 26), 'double each');
assert(calculateMirrorTopHeight(40, 38.4) === 78.4, 'top');
assert(nearly(calculateMirrorCenterHeight(40, 38.4), 59.2), 'center');

const v = validateBathroomMirrorInputs(createEmptyInput());
assert(v.isValid && v.result != null, 'default validates');
const r = v.result!;
assert(nearly(convertMmToLength(r.recommendedWidthMm!, 'in'), 32), `W ${r.recommendedWidthMm}`);
assert(
  nearly(convertMmToLength(r.recommendedHeightMm!, 'in'), 38.4),
  `H ${convertMmToLength(r.recommendedHeightMm!, 'in')}`,
);
assert(nearly(convertMmToLength(r.bottomHeightMm, 'in'), 40), 'Bm');
assert(nearly(convertMmToLength(r.topHeightMm, 'in'), 78.4), 'Tm');
assert(
  nearly(convertMmToLength(r.actualCeilingClearanceMm, 'in'), 17.6),
  'clear',
);

// invalid ceiling
const bad = createEmptyInput();
bad.ceilingHeight = '30';
assert(!validateBathroomMirrorInputs(bad).isValid, 'ceiling < vanity');

const circ = createEmptyInput();
circ.mirrorType = 'circular';
const cr = validateBathroomMirrorInputs(circ).result!;
assert(cr.recommendedDiameterMm != null, 'diameter');
assert(
  nearly(convertMmToLength(cr.recommendedDiameterMm!, 'in'), 32),
  'circ D',
);

console.log('bathroom-mirror calculation.test.ts: ok');
