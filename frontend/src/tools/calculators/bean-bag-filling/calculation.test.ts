/**
 * Assert self-check — run: npx tsx src/tools/calculators/bean-bag-filling/calculation.test.ts
 */

import {
  calculateBeanBagFilling,
  calculateCylindricalVolume,
  calculateFillingCost,
  calculateFillingWeight,
  calculatePackageQuantity,
  calculatePurchaseQuantity,
  calculateRectangularVolume,
  calculateRefillMass,
  calculateRefillVolume,
  calculateSphericalVolume,
  convertDensityToKgM3,
  convertLengthToMeters,
  convertMassToKg,
  convertVolumeToM3,
} from './calculation';
import { createEmptyInput } from './types';
import { validateBeanBagInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function nearly(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

const L = convertLengthToMeters(70, 'cm');
const W = convertLengthToMeters(60, 'cm');
const H = convertLengthToMeters(50, 'cm');
const V = calculateRectangularVolume(L, W, H);
assert(nearly(V, 0.21), `V ${V}`);
assert(nearly(V * 1e6, 210000), 'cm3');
assert(nearly(V * 1000, 210), 'L');

assert(
  nearly(calculateCylindricalVolume(0.5, 1), Math.PI * 0.25),
  'cylinder',
);
assert(
  nearly(calculateSphericalVolume(1), (4 / 3) * Math.PI),
  'sphere',
);
assert(nearly(convertVolumeToM3(210, 'L'), 0.21), 'L→m3');
assert(nearly(convertDensityToKgM3(20, 'g/L'), 20), 'g/L');
assert(nearly(convertMassToKg(1000, 'g'), 1), 'g→kg');

assert(nearly(calculateFillingWeight(0.21, 1, 20), 4.2), 'mass');
assert(nearly(calculateFillingWeight(0.21, 0.8, 20), 3.36), '80%');
assert(nearly(calculatePackageQuantity(4.2, 1), 4.2), 'exact packs');
assert(calculatePurchaseQuantity(4.2) === 5, 'ceil packs');
assert(calculateFillingCost(5, 15) === 75, 'cost');

const refillV = calculateRefillVolume(0.21, 0.85, 0.5);
assert(nearly(refillV, 0.0735), `refill V ${refillV}`);
assert(nearly(calculateRefillMass(refillV, 20), 1.47), 'refill mass');
assert(calculateRefillVolume(0.21, 0.5, 0.85) === 0, 'no negative refill');

const v = validateBeanBagInputs(createEmptyInput());
assert(v.isValid && v.result != null, 'default validates');
const r = v.result!;
assert(nearly(r.geometricVolumeM3, 0.21), 'vol');
assert(nearly(r.requiredFillMassKg, 4.2), '4.2 kg');
assert(nearly(r.exactPackageCount, 4.2), '4.2 packs');
assert(r.purchasePackageCount === 5, 'buy 5');

const refill = createEmptyInput();
refill.mode = 'refill';
refill.currentFillPercent = '50';
refill.targetFillPercent = '85';
const rr = validateBeanBagInputs(refill).result!;
assert(nearly(rr.refillMassKg!, 1.47), `refill ${rr.refillMassKg}`);

const worked = calculateBeanBagFilling({ ...WORKED_EXAMPLE.inputs });
assert(worked != null, 'worked example result');
assert(
  nearly(worked.geometricVolumeM3, WORKED_EXAMPLE.outputs.geometricVolumeM3),
  'worked volume',
);
assert(
  nearly(
    worked.geometricVolumeLiters,
    WORKED_EXAMPLE.outputs.geometricVolumeLiters,
  ),
  'worked liters',
);
assert(
  nearly(worked.requiredFillMassKg, WORKED_EXAMPLE.outputs.requiredFillMassKg),
  'worked mass',
);
assert(
  nearly(worked.exactPackageCount, WORKED_EXAMPLE.outputs.exactPackageCount),
  'worked exact packs',
);
assert(
  worked.purchasePackageCount === WORKED_EXAMPLE.outputs.purchasePackageCount,
  'worked purchase packs',
);

console.log('bean-bag-filling calculation.test.ts: ok');
