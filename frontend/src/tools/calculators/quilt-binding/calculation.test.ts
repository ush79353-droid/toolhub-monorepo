/**
 * Quilt Binding Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/quilt-binding/calculation.test.ts
 */

import nodeAssert from 'node:assert/strict';
import {
  YARD_TO_INCH,
  calculateAssembledStripLength,
  calculateBiasStripArea,
  calculateBiasTheoreticalSquare,
  calculateBindingLength,
  calculateFabricPurchaseQuantity,
  calculateQuiltBinding,
  calculateQuiltPerimeter,
  calculateStraightFabricLength,
  calculateStraightStripCount,
  convertLengthToInches,
} from './calculation';
import { createEmptyInput } from './types';
import { validateBindingInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1: Perimeter
assert(approx(calculateQuiltPerimeter(60, 80), 280), 'P=280');

// Test 2: Binding length
assert(approx(calculateBindingLength(280, 12), 292), 'Lb=292');

// Test 3: Straight strips
assert(calculateStraightStripCount(292, 42, 2.5) === 8, 'N=8');
assert(approx(calculateAssembledStripLength(8, 42, 2.5), 318.5), '8 strips 318.5');
assert(approx(calculateAssembledStripLength(7, 42, 2.5), 279), '7 strips 279');

// Test 4: Fabric yardage
assert(approx(calculateStraightFabricLength(8, 2.5), 20), 'Fl=20');
assert(approx(20 / YARD_TO_INCH, 0.555555, 1e-5), '~0.5556 yd');

// Test 5: Purchase rounding
assert(
  approx(calculateFabricPurchaseQuantity(20 / YARD_TO_INCH, 'quarter-yard'), 0.75),
  '0.75 yd',
);

// Test 6: Bias area
assert(approx(calculateBiasStripArea(292, 2.5), 730), '730 in²');
assert(approx(calculateBiasTheoreticalSquare(730), Math.sqrt(730), 1e-9), '√730');

// Test 7: Unit conversion equivalence
{
  const wIn = convertLengthToInches(60, 'in');
  const wCm = convertLengthToInches(60 * 2.54, 'cm');
  assert(approx(wIn, wCm, 1e-9), '60 in ↔ cm');
}

// Test 8: Invalid width
{
  const input = createEmptyInput();
  input.quiltWidth = '-60';
  const v = validateBindingInputs(input);
  assert(v.result == null && !!v.errors.quiltWidth, 'neg width');
}

// Test 9: Binding type switch
{
  const straight = createEmptyInput();
  straight.bindingType = 'straight';
  const bias = { ...createEmptyInput(), bindingType: 'bias' as const };
  const vs = validateBindingInputs(straight);
  const vb = validateBindingInputs(bias);
  assert(vs.result?.bindingType === 'straight', 'straight mode');
  assert(vb.result?.bindingType === 'bias', 'bias mode');
  assert(vs.result!.numberOfStrips === 8, 'straight strips');
  assert(vb.result!.biasTheoreticalAreaIn2 != null, 'bias area');
  assert(vb.result!.numberOfStrips == null || vb.result!.biasMethod === 'continuous', 'continuous null strips');
}

// Test 10: Zero fabric width
{
  const input = createEmptyInput();
  input.fabricWidth = '0';
  const v = validateBindingInputs(input);
  assert(v.result == null && !!v.errors.fabricWidth, 'zero fabric');
}

{
  const v = validateBindingInputs(createEmptyInput());
  assert(v.result != null && Number.isFinite(v.result.fabricYardageYd), 'defaults');
}

{
  const example = calculateQuiltBinding({ ...WORKED_EXAMPLE.inputs });
  nodeAssert.equal(example.numberOfStrips, WORKED_EXAMPLE.outputs.numberOfStrips);
  nodeAssert.ok(
    Math.abs(example.perimeterIn - WORKED_EXAMPLE.outputs.perimeterIn) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(
      example.requiredBindingLengthIn - WORKED_EXAMPLE.outputs.requiredBindingLengthIn,
    ) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.assembledLengthIn! - WORKED_EXAMPLE.outputs.assembledLengthIn) <
      1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.fabricLengthIn - WORKED_EXAMPLE.outputs.fabricLengthIn) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.fabricYardageYd - WORKED_EXAMPLE.outputs.fabricYardageYd) < 1e-6,
  );
  nodeAssert.ok(
    Math.abs(example.purchaseYardageYd - WORKED_EXAMPLE.outputs.purchaseYardageYd) <
      1e-6,
  );
}

console.log('quilt-binding calculation.test.ts: ok');
