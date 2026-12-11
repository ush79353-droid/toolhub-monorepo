import assert from 'node:assert/strict';
import {
  calculateBagQuantity,
  calculateCircularTubeVolume,
  calculateConcreteWeight,
  calculateCurb,
  calculateCurbGutterVolume,
  calculateCylinder,
  calculateCylinderVolume,
  calculateSlab,
  calculateSlabVolume,
  calculateStairVolume,
  calculateStairs,
  calculateTube,
} from './calculation';
import {
  createBlankSlab,
  createDefaultCurb,
  createDefaultCylinder,
  createDefaultSlab,
  createDefaultStairs,
  createDefaultTube,
  type CurbInput,
  type CylinderInput,
  type SlabInput,
  type StairsInput,
  type TubeInput,
} from './types';
import { fromM3, toMeters } from './units';
import {
  clearSlab,
  evaluateCurb,
  evaluateCylinder,
  evaluateSlab,
  evaluateStairs,
  evaluateTube,
  resetSlab,
} from './validation';

function almost(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

function slab(partial: Partial<SlabInput> = {}): SlabInput {
  return { ...createDefaultSlab(), ...partial };
}
function cyl(partial: Partial<CylinderInput> = {}): CylinderInput {
  return { ...createDefaultCylinder(), ...partial };
}
function tube(partial: Partial<TubeInput> = {}): TubeInput {
  return { ...createDefaultTube(), ...partial };
}
function curb(partial: Partial<CurbInput> = {}): CurbInput {
  return { ...createDefaultCurb(), ...partial };
}
function stairs(partial: Partial<StairsInput> = {}): StairsInput {
  return { ...createDefaultStairs(), ...partial };
}

// TEST 1 — slab 5×2.5×5cm → 0.625
{
  const r = calculateSlab(slab({}));
  almost(r.volumeM3, 0.625);
  almost(calculateSlabVolume(5, 2.5, 0.05), 0.625);
}

// TEST 2 — quantity 2
{
  const r = calculateSlab(slab({ quantity: '2' }));
  almost(r.volumeM3, 1.25);
  almost(r.volumeOneM3, 0.625);
}

// TEST 3 — cylinder 2.5×6
{
  const one = calculateCylinderVolume(2.5, 6);
  almost(one, Math.PI * 1.25 * 1.25 * 6);
  almost(one, 29.4524, 1e-4);
  const r = calculateCylinder(cyl({}));
  almost(r.volumeM3, one);
}

// TEST 4 — tube 5 / 4 / 6 m
{
  const one = calculateCircularTubeVolume(5, 4, 6);
  almost(one, Math.PI * 6 * (2.5 ** 2 - 2 ** 2));
  almost(one, 42.4115, 1e-4);
  const r = calculateTube(
    tube({
      height: '6',
      heightUnit: 'm',
      outerDiameter: '5',
      innerDiameter: '4',
    }),
  );
  almost(r.volumeM3, one);
}

// TEST 5 — solid circular slab (inner = 0)
{
  const one = calculateCircularTubeVolume(5, 0, 0.06);
  almost(one, Math.PI * (2.5 ** 2) * 0.06);
  const r = calculateTube(tube({ innerDiameter: '0', height: '6', heightUnit: 'cm' }));
  almost(r.volumeM3, one);
}

// TEST 6–9 — curb area, volume, quantity, units
{
  const { areaM2, volumeM3 } = calculateCurbGutterVolume(
    0.04,
    0.1,
    0.04,
    0.05,
    10,
  );
  almost(areaM2, 0.04 * 0.04 + 0.1 * 0.05);
  almost(volumeM3, areaM2 * 10);
  const r1 = calculateCurb(curb({}));
  almost(r1.volumeM3, volumeM3);
  almost(r1.crossSectionM2!, areaM2);
  const r2 = calculateCurb(curb({ quantity: '3' }));
  almost(r2.volumeM3, volumeM3 * 3);
  const rFt = calculateCurb(
    curb({
      length: '10',
      lengthUnit: 'ft',
      curbDepth: '4',
      curbDepthUnit: 'cm',
    }),
  );
  almost(
    rFt.volumeOneM3,
    calculateCurbGutterVolume(0.04, 0.1, 0.04, 0.05, toMeters(10, 'ft'))
      .volumeM3,
  );
}

// TEST 10–12 — stairs geometry
{
  const s = calculateStairVolume(0.12, 0.06, 0.5, 0.05, 5);
  almost(s.stepsM3, (0.5 * 0.12 * 0.06 * 5 * 6) / 2);
  almost(s.heightM, 0.3);
  almost(s.platformM3, 0.5 * 0.05 * 0.3);
  almost(s.volumeM3, s.stepsM3 + s.platformM3);
  const r = calculateStairs(stairs({}));
  almost(r.volumeM3, s.volumeM3);
  almost(r.quantity, 1);
}

// TEST 13–18 — unit conversions
{
  almost(toMeters(100, 'cm'), 1);
  almost(toMeters(1, 'in'), 0.0254);
  almost(toMeters(1, 'ft'), 0.3048);
  almost(fromM3(1, 'ft3'), 1 / (0.3048 ** 3));
  almost(fromM3(1, 'yd3'), 1 / (0.9144 ** 3));
  almost(fromM3(1, 'L'), 1000);
  const r = calculateSlab(slab({}));
  almost(r.volumeFt3, fromM3(0.625, 'ft3'));
  almost(r.volumeYd3, fromM3(0.625, 'yd3'));
  almost(r.volumeL, 625);
}

// Optional weight & bags
{
  const r = calculateSlab(slab({ densityKgM3: '2400', bagYieldM3: '0.01' }));
  almost(r.weightKg!, 0.625 * 2400);
  almost(calculateConcreteWeight(0.625, 2400), 1500);
  assert.equal(r.bags, calculateBagQuantity(0.625, 0.01));
  assert.equal(r.bags, 63);
}

// TEST 19–23 — validation
{
  assert.equal(evaluateSlab(slab({ length: '-1' })).result, null);
  assert.equal(evaluateSlab(slab({ length: '0' })).result, null);
  assert.equal(evaluateSlab(slab({ length: '' })).result, null);
  assert.equal(evaluateSlab(slab({ quantity: '1.5' })).result, null);
  assert.equal(
    evaluateTube(tube({ outerDiameter: '4', innerDiameter: '5' })).result,
    null,
  );
  assert.equal(evaluateCylinder(cyl({ diameter: '0' })).result, null);
  assert.equal(evaluateStairs(stairs({ risers: '0' })).result, null);
  assert.equal(evaluateCurb(curb({ curbDepth: '-2' })).result, null);
}

// TEST 24–25 — independence of defaults / clear
{
  const s = evaluateSlab(slab({})).result!;
  const c = evaluateCylinder(cyl({})).result!;
  assert.notEqual(s.volumeM3, c.volumeM3);
  assert.equal(clearSlab().length, '');
  assert.equal(resetSlab().length, '5');
  assert.equal(createBlankSlab().quantity, '');
  // clearing slab defaults doesn't mutate cylinder defaults
  assert.equal(createDefaultCylinder().diameter, '2.5');
}

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateSlab({
    ...createDefaultSlab(),
    ...WORKED_EXAMPLE.inputs,
  });
  assert.ok(Math.abs(r.volumeOneM3 - WORKED_EXAMPLE.outputs.volumeOneM3) < 1e-6);
  assert.equal(r.quantity, WORKED_EXAMPLE.outputs.quantity);
  assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(Math.abs(r.volumeFt3 - WORKED_EXAMPLE.outputs.volumeFt3) < 1e-6);
  assert.ok(Math.abs(r.volumeYd3 - WORKED_EXAMPLE.outputs.volumeYd3) < 1e-6);
  assert.equal(r.volumeL, WORKED_EXAMPLE.outputs.volumeL);
  assert.equal(r.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
}

console.log('concrete calculation.test.ts: ok');
