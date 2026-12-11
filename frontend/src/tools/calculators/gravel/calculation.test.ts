import assert from 'node:assert/strict';
import {
  calculateCircleArea,
  calculateGravel,
  calculateGravelCost,
  calculateGravelVolume,
  calculateGravelWeight,
  calculateRectangleArea,
  resolveDensityKgM3,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  type GravelInput,
} from './types';
import {
  convertArea,
  depthToMeters,
  fromM3,
  kgToLb,
  kgToShortTon,
  kgToTonne,
  toM2,
  toMeters,
} from './units';
import {
  clearGravelCalculator,
  evaluateGravel,
  resetGravelCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function almost(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

function base(partial: Partial<GravelInput> = {}): GravelInput {
  return { ...createDefaultInput(), ...partial };
}

// TEST 1 — Total Area 200 m² × 3 cm → 6 m³
{
  const r = calculateGravel(
    base({ mode: 'total', totalArea: '200', depth: '3', depthUnit: 'cm' }),
  );
  almost(r.volumeM3, 6);
}

// TEST 2 — Rectangle 20×10 m × 3 cm
{
  const r = calculateGravel(
    base({
      mode: 'rectangle',
      length: '20',
      width: '10',
      depth: '3',
      depthUnit: 'cm',
    }),
  );
  almost(r.areaM2, 200);
  almost(r.volumeM3, 6);
}

// TEST 3 — Circle diameter 10 m × 3 cm
{
  const area = calculateCircleArea(10, 'm');
  almost(area, Math.PI * 25, 1e-9);
  almost(area, 78.5398163397, 1e-6);
  const r = calculateGravel(
    base({
      mode: 'circle',
      diameter: '10',
      depth: '3',
      depthUnit: 'cm',
    }),
  );
  almost(r.areaM2, area);
  almost(r.volumeM3, area * 0.03, 1e-9);
  almost(r.volumeM3, 2.35619449019, 1e-6);
}

// TEST 4 — Area conversions
{
  almost(toM2(1, 'm2'), 1);
  almost(toM2(1, 'ft2'), 0.3048 ** 2);
  almost(toM2(1, 'yd2'), 0.9144 ** 2);
  almost(toM2(1, 'acre'), 4046.8564224);
  almost(toM2(1, 'ha'), 10_000);
  almost(convertArea(1, 'm2', 'ft2'), 1 / (0.3048 ** 2));
}

// TEST 5 — Depth conversions
{
  almost(depthToMeters(1, 'mm'), 0.001);
  almost(depthToMeters(1, 'cm'), 0.01);
  almost(depthToMeters(1, 'm'), 1);
  almost(depthToMeters(1, 'in'), 0.0254);
  almost(depthToMeters(1, 'ft'), 0.3048);
}

// TEST 6 — Weight 6 m³ × 1600 kg/m³
{
  almost(calculateGravelWeight(6, 1600), 9600);
  const r = calculateGravel(
    base({
      densityProfile: 'custom',
      customDensityKgM3: '1600',
      depth: '3',
    }),
  );
  almost(r.volumeM3, 6);
  almost(r.weightKg, 9600);
}

// TEST 7 — Metric tonnes
{
  almost(kgToTonne(9600), 9.6);
}

// TEST 8 — Cubic feet
{
  almost(fromM3(6, 'ft3'), 6 / (0.3048 ** 3));
  const r = calculateGravel(base({ depth: '3' }));
  almost(r.volumeFt3, fromM3(6, 'ft3'));
}

// TEST 9 — Cubic yards
{
  almost(fromM3(6, 'yd3'), 6 / (0.9144 ** 3));
  const r = calculateGravel(base({ depth: '3' }));
  almost(r.volumeYd3, fromM3(6, 'yd3'));
  almost(r.volumeYd3, 7.8478, 0.01);
}

// TEST 10 — Liters
{
  const r = calculateGravel(base({ depth: '3' }));
  almost(r.volumeL, 6000);
}

// TEST 11 — Price per kg
{
  const r = calculateGravel(
    base({
      densityProfile: 'custom',
      customDensityKgM3: '1600',
      depth: '3',
      price: '0.5',
      priceUnit: 'kg',
    }),
  );
  almost(r.cost!, 4800);
}

// TEST 12 — Price per metric ton
{
  const priced = calculateGravelCost(6, 9600, 100, 'tonne');
  almost(priced.quantity, 9.6);
  almost(priced.cost, 960);
}

// TEST 13 — Price per cubic yard
{
  const volYd3 = fromM3(6, 'yd3');
  const priced = calculateGravelCost(6, 9600, 40, 'yd3');
  almost(priced.quantity, volYd3);
  almost(priced.cost, volYd3 * 40);
}

// TEST 14 — Area mode switching (all three compute)
{
  const total = calculateGravel(base({ mode: 'total' }));
  const rect = calculateGravel(base({ mode: 'rectangle' }));
  const circ = calculateGravel(base({ mode: 'circle' }));
  almost(total.volumeM3, rect.volumeM3);
  assert.ok(circ.volumeM3 > 0);
  assert.notEqual(circ.volumeM3, total.volumeM3);
}

// TEST 15 — Input persistence across mode field state
{
  const kept = base({ mode: 'circle', totalArea: '999', length: '55' });
  assert.equal(kept.totalArea, '999');
  assert.equal(kept.length, '55');
  assert.equal(kept.mode, 'circle');
}

// TEST 16 — Clear / reset
{
  assert.equal(clearGravelCalculator().totalArea, '');
  assert.equal(clearGravelCalculator().mode, 'total');
  assert.equal(resetGravelCalculator().totalArea, '200');
  assert.equal(resetGravelCalculator().densityProfile, 'gravel_std');
  assert.equal(createBlankInput().price, '');
}

// TEST 17 — Invalid inputs
{
  assert.equal(evaluateGravel(base({ totalArea: '-1' })).result, null);
  assert.equal(evaluateGravel(base({ totalArea: '0' })).result, null);
  assert.equal(
    evaluateGravel(base({ mode: 'rectangle', length: '-2' })).result,
    null,
  );
  assert.equal(
    evaluateGravel(base({ mode: 'circle', diameter: '0' })).result,
    null,
  );
  assert.equal(evaluateGravel(base({ depth: '0' })).result, null);
  assert.equal(evaluateGravel(base({ depth: '' })).result, null);
  assert.equal(
    evaluateGravel(
      base({ densityProfile: 'custom', customDensityKgM3: '-10' }),
    ).result,
    null,
  );
  assert.throws(() => calculateRectangleArea(0, 'm', 10, 'm'));
  assert.throws(() => calculateCircleArea(0, 'm'));
}

// TEST 18 — Density profiles
{
  const std = resolveDensityKgM3('gravel_std', '');
  almost(std.densityKgM3, 1680);
  const pea = resolveDensityKgM3('pea', '');
  almost(pea.densityKgM3, 1788);
  const custom = resolveDensityKgM3('custom', '1600');
  almost(custom.densityKgM3, 1600);
  const r = calculateGravel(base({ densityProfile: 'gravel_std', depth: '3' }));
  almost(r.weightKg, 6 * 1680);
}

// Weight unit helpers
{
  almost(kgToLb(1), 2.20462262);
  almost(kgToShortTon(907.18474), 1);
  almost(calculateGravelVolume(200, 0.03), 6);
  almost(toMeters(100, 'cm'), 1);
}

// Zero price valid
{
  const r = calculateGravel(base({ price: '0', priceUnit: 'm3' }));
  almost(r.cost!, 0);
}

{
  const example = calculateGravel({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.ok(Math.abs(example.depthM - WORKED_EXAMPLE.outputs.depthM) < 1e-6);
  assert.equal(example.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.ok(Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(Math.abs(example.volumeFt3 - WORKED_EXAMPLE.outputs.volumeFt3) < 1e-6);
  assert.ok(Math.abs(example.volumeYd3 - WORKED_EXAMPLE.outputs.volumeYd3) < 1e-6);
  assert.equal(example.volumeL, WORKED_EXAMPLE.outputs.volumeL);
  assert.ok(Math.abs(example.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.ok(Math.abs(example.weightTonne - WORKED_EXAMPLE.outputs.weightTonne) < 1e-6);
  assert.ok(Math.abs(example.weightShortTon - WORKED_EXAMPLE.outputs.weightShortTon) < 1e-6);
  assert.ok(Math.abs(example.weightLb - WORKED_EXAMPLE.outputs.weightLb) < 1e-6);
  assert.equal(example.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
}

console.log('gravel calculation.test.ts: ok');
