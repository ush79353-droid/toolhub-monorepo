/**
 * Quilt Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/quilt/calculation.test.ts
 */

import nodeAssert from 'node:assert/strict';
import {
  CM_PER_YD,
  calculateFabricArea,
  calculateFabricPanelCount,
  calculateFabricYardage,
  calculateJoinedPanelWidth,
  calculateQuiltResults,
  calculateRequiredQuiltLength,
  calculateRequiredQuiltWidth,
  convertLengthToCm,
} from './calculation';
import { createEmptyInput } from './types';
import { validateQuiltInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1: Overhang
assert(approx(calculateRequiredQuiltWidth(150, 10), 170), 'Wr 170');
assert(approx(calculateRequiredQuiltLength(200, 10), 220), 'Lr 220');

// Test 2: Single-piece backing
{
  const r = calculateQuiltResults({
    fabricType: 'backing',
    quiltWidthCm: 150,
    quiltLengthCm: 200,
    boltWidthCm: 275,
    fabricOrientation: 'directional',
    overhangCm: 10,
    seamAllowanceCm: 1,
    purchaseIncrement: 'exact',
  });
  assert(r.panelCount === 1, '1 panel');
  assert(approx(r.totalFabricLengthCm, 220), 'purchase 220');
}

// Test 3: Multiple panels
{
  // Wr=220, B=110, T=2 → N = ceil((220-2)/(110-2)) = ceil(218/108) = 3
  assert(calculateFabricPanelCount(220, 110, 2) === 3, 'N=3');
  assert(approx(calculateJoinedPanelWidth(2, 110, 2), 218), '2 panels 218');
  assert(approx(calculateJoinedPanelWidth(3, 110, 2), 326), '3 panels 326');
  const r = calculateQuiltResults({
    fabricType: 'backing',
    quiltWidthCm: 220,
    quiltLengthCm: 200,
    boltWidthCm: 110,
    fabricOrientation: 'directional',
    overhangCm: 0,
    seamAllowanceCm: 1,
    purchaseIncrement: 'exact',
  });
  assert(r.panelCount === 3, '3 panels result');
  assert(approx(r.totalFabricLengthCm, 600), '600 cm fabric');
}

// Test 4: Area
assert(approx(calculateFabricArea(170, 220), 37400), 'area 37400');

// Test 5: Yardage
assert(approx(calculateFabricYardage(540), 540 / CM_PER_YD, 1e-9), '5.4m yards');
assert(approx(540 / CM_PER_YD, 5.9055, 1e-3), '~5.91 yd');

// Test 6: No overhang
assert(approx(calculateRequiredQuiltWidth(100, 0), 100), 'Wr 100');
assert(approx(calculateRequiredQuiltLength(150, 0), 150), 'Lr 150');

// Test 7: Invalid width
{
  const input = createEmptyInput();
  input.quiltWidth = '-100';
  const v = validateQuiltInputs(input);
  assert(v.result == null && !!v.errors.quiltWidth, 'neg width');
}

// Test 8: Zero bolt width
{
  const input = createEmptyInput();
  input.boltWidth = '0';
  const v = validateQuiltInputs(input);
  assert(v.result == null && !!v.errors.boltWidth, 'zero bolt');
}

// Test 9: Non-directional may rotate
{
  const r = calculateQuiltResults({
    fabricType: 'backing',
    quiltWidthCm: 200,
    quiltLengthCm: 100,
    boltWidthCm: 110,
    fabricOrientation: 'non-directional',
    overhangCm: 0,
    seamAllowanceCm: 1,
    purchaseIncrement: 'exact',
  });
  assert(r.panelCount >= 1 && Number.isFinite(r.totalFabricLengthCm), 'layout ok');
  // Rotated: span 100, cut 200 → 1 panel × 200 = 200
  // Standard: span 200, cut 100 → N=2, total 200 (or N=ceil((200-2)/108)=2)
  assert(r.selectedLayout === 'rotated' || r.selectedLayout === 'standard', 'layout set');
}

// Test 10: Batting T=0
{
  const r = calculateQuiltResults({
    fabricType: 'batting',
    quiltWidthCm: 220,
    quiltLengthCm: 200,
    boltWidthCm: 110,
    fabricOrientation: 'directional',
    overhangCm: 0,
    seamAllowanceCm: 1,
    purchaseIncrement: 'exact',
  });
  assert(approx(r.seamLossPerJoinCm, 0), 'batting T=0');
  // N = ceil(220/110) = 2 with T=0: ceil((220-0)/(110-0))=2
  assert(r.panelCount === 2, 'batting 2 strips');
  assert(r.warnings.some((w) => w.toLowerCase().includes('batting')), 'batting warn');
}

assert(approx(convertLengthToCm(10, 'in'), 25.4), '10 in');

{
  const v = validateQuiltInputs(createEmptyInput());
  assert(v.result != null, 'defaults');
}

{
  const example = calculateQuiltResults({ ...WORKED_EXAMPLE.inputs });
  nodeAssert.equal(example.panelCount, WORKED_EXAMPLE.outputs.panelCount);
  nodeAssert.equal(example.selectedLayout, WORKED_EXAMPLE.outputs.selectedLayout);
  nodeAssert.ok(
    Math.abs(example.requiredWidthCm - WORKED_EXAMPLE.outputs.requiredWidthCm) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.requiredLengthCm - WORKED_EXAMPLE.outputs.requiredLengthCm) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.totalFabricLengthCm - WORKED_EXAMPLE.outputs.totalFabricLengthCm) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.fabricYardageYd - WORKED_EXAMPLE.outputs.fabricYardageYd) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.fabricMeters - WORKED_EXAMPLE.outputs.fabricMeters) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.purchaseLengthCm - WORKED_EXAMPLE.outputs.purchaseLengthCm) < 1e-6,
  );
}

console.log('quilt calculation.test.ts: ok');
