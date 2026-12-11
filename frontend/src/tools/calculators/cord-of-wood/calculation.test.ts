/**
 * Cord of Wood Calculator — runnable self-check
 * npx tsx src/tools/calculators/cord-of-wood/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  FULL_CORD_M3,
  M3_PER_FT3,
  calculateCordPercentage,
  calculateCordWoodResults,
  calculateFaceCords,
  calculateFirewoodCost,
  calculateFullCords,
  calculateReferenceFaceCordVolume,
  calculateStackVolume,
  calculateTotalStackVolume,
  convertVolumeFt3ToM3,
} from './calculation';
import { validateWoodStackInputs } from './validation';
import { createBlankInput, createEmptyInput, createStack } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `expected ${b}, got ${a}`);
}

// Test A — one full cord
nearly(calculateStackVolume(8, 4, 4), 128);
nearly(calculateFullCords(128), 1);
nearly(calculateCordPercentage(1), 100);

// Test B — half cord
nearly(calculateStackVolume(8, 4, 2), 64);
nearly(calculateFullCords(64), 0.5);
nearly(calculateCordPercentage(0.5), 50);

// Test C — two cords
nearly(calculateStackVolume(16, 4, 4), 256);
nearly(calculateFullCords(256), 2);
nearly(calculateCordPercentage(2), 200);

// Test D — face cord 8×4×16in
{
  const widthFt = 16 / 12;
  const v = calculateStackVolume(8, 4, widthFt);
  nearly(v, 42.666666666666664, 1e-9);
  const vf = calculateReferenceFaceCordVolume(16);
  nearly(vf, 42.666666666666664, 1e-9);
  nearly(calculateFaceCords(v, vf), 1);
  nearly(calculateFullCords(v), 1 / 3, 1e-9);
}

// Test E — 128 ft³ / 16in face = 3 face cords
{
  const vf = calculateReferenceFaceCordVolume(16);
  nearly(calculateFaceCords(128, vf), 3, 1e-9);
}

// Test F — cost
{
  const c = calculateFirewoodCost({
    fullCords: 1.5,
    faceCords: 0,
    volumeFt3: 192,
    price: 300,
    pricingUnit: 'cord',
    delivery: 0,
    stackingFee: 0,
    otherFees: 0,
    taxRatePercent: 0,
  });
  nearly(c.woodCost, 450);
  nearly(c.total, 450);
}

// Test G — metric
nearly(convertVolumeFt3ToM3(128), FULL_CORD_M3);
nearly(M3_PER_FT3 * 128, 3.624556363776);

// Test H — multiple stacks
{
  const v1 = calculateStackVolume(8, 4, 2);
  const v2 = calculateStackVolume(8, 4, 2);
  nearly(calculateTotalStackVolume([v1, v2]), 128);
  const r = calculateCordWoodResults({
    stacks: [
      { id: 'a', lengthFt: 8, heightFt: 4, widthFt: 2 },
      { id: 'b', lengthFt: 8, heightFt: 4, widthFt: 2 },
    ],
    referenceLogLengthIn: 16,
    cost: null,
    weightPerCordLb: null,
    woodType: 'oak',
    energy: null,
  });
  assert.ok(r);
  nearly(r!.totalVolumeFt3, 128);
  nearly(r!.fullCords, 1);
}

// Test I — zero dimensions
{
  const input = createEmptyInput();
  input.stacks = [createStack({ id: 'z', length: '0', height: '4', width: '4' })];
  assert.equal(validateWoodStackInputs(input).isValid, false);
}

// Test J — reset defaults
{
  const v = validateWoodStackInputs(createEmptyInput());
  assert.equal(v.isValid, true);
  nearly(v.result!.fullCords, 1);
  nearly(v.result!.totalVolumeFt3, 128);
  const blank = validateWoodStackInputs(createBlankInput());
  assert.equal(blank.isValid, false);
}

// Full path with cost
{
  const input = createEmptyInput();
  input.showCost = true;
  input.price = '300';
  input.stacks = [
    createStack({ id: 'c', length: '12', height: '4', width: '2' }),
  ];
  const v = validateWoodStackInputs(input);
  assert.equal(v.isValid, true);
  nearly(v.result!.fullCords, 0.75);
  nearly(v.result!.fullCordPercentage, 75);
  nearly(v.result!.woodCost!, 225);
}

{
  const r = calculateCordWoodResults({ ...WORKED_EXAMPLE.inputs });
  assert.ok(r);
  assert.equal(r.totalVolumeFt3, WORKED_EXAMPLE.outputs.totalVolumeFt3);
  assert.ok(Math.abs(r.totalVolumeM3 - WORKED_EXAMPLE.outputs.totalVolumeM3) < 1e-6);
  assert.equal(r.fullCords, WORKED_EXAMPLE.outputs.fullCords);
  assert.equal(r.fullCordPercentage, WORKED_EXAMPLE.outputs.fullCordPercentage);
  assert.equal(r.faceCords, WORKED_EXAMPLE.outputs.faceCords);
  assert.equal(r.faceCordPercentage, WORKED_EXAMPLE.outputs.faceCordPercentage);
  assert.ok(
    Math.abs(
      r.referenceFaceCordVolumeFt3 - WORKED_EXAMPLE.outputs.referenceFaceCordVolumeFt3,
    ) < 1e-6,
  );
}

console.log('cord-of-wood calculation.test.ts: ok');
