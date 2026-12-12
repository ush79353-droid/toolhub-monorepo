/**
 * Pleated Skirt Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/pleated-skirt/calculation.test.ts
 */

import {
  calculateAdjustedPleatWidth,
  calculateBoxPleatFabric,
  calculateFlatFabricWidth,
  calculateKnifePleatFabric,
  calculatePleatCount,
  calculatePleatedSkirtResults,
  calculateSkirtFabricLength,
  calculateWaistbandLength,
  calculateWaistbandWidth,
  convertLengthToCm,
} from './calculation';
import { createEmptyInput } from './types';
import { validatePleatedSkirtInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1: Pleat count
assert(calculatePleatCount(72, 6) === 12, '12 pleats');

// Test 2: Knife full-depth fabric (N×3P)
assert(approx(calculateKnifePleatFabric(12, 6), 216), 'knife 216 cm');

// Test 3: Generalized W + 2ND
assert(approx(calculateFlatFabricWidth(72, 12, 6), 216), 'W+2ND = 216');
assert(approx(calculateBoxPleatFabric(72, 12, 6), 216), 'box 216');

// Test 4: Waistband length
assert(approx(calculateWaistbandLength(72, 2, 1), 76), 'WB length 76');

// Test 5: Waistband width folded
assert(approx(calculateWaistbandWidth(4, 1, 'folded'), 10), 'WB width 10');

// Test 6: Unit conversion
assert(approx(convertLengthToCm(10, 'in'), 25.4), '10 in = 25.4 cm');

// Test 7: Fabric length
assert(approx(calculateSkirtFabricLength(60, 4, 1), 65), 'skirt L 65');

// Test 8: Invalid waist
{
  const input = createEmptyInput();
  input.waist = '-10';
  const v = validatePleatedSkirtInputs(input);
  assert(v.result == null && !!v.errors.waist, 'negative waist rejected');
}

// Test 9: Zero pleat width
{
  const input = createEmptyInput();
  input.pleatWidth = '0';
  const v = validatePleatedSkirtInputs(input);
  assert(v.result == null && !!v.errors.pleatWidth, 'zero pleat width rejected');
}

// Test 10: Pleat type knife → box still computes
{
  const knife = calculatePleatedSkirtResults({
    waistCm: 72,
    skirtLengthCm: 60,
    seamAllowanceCm: 1,
    hemAllowanceCm: 4,
    pleatType: 'knife',
    desiredPleatWidthCm: 6,
    foldDepthCm: null,
    waistbandThicknessCm: 4,
    waistbandConstruction: 'folded',
    closureOverlapCm: 2,
    availableFabricWidthCm: null,
  });
  const box = calculatePleatedSkirtResults({
    ...{
      waistCm: 72,
      skirtLengthCm: 60,
      seamAllowanceCm: 1,
      hemAllowanceCm: 4,
      desiredPleatWidthCm: 6,
      foldDepthCm: null,
      waistbandThicknessCm: 4,
      waistbandConstruction: 'folded' as const,
      closureOverlapCm: 2,
      availableFabricWidthCm: null,
    },
    pleatType: 'box',
  });
  assert(knife.numberOfPleats === 12 && box.numberOfPleats === 12, 'both 12');
  assert(approx(knife.flatPleatedWidthCm, 216), 'knife flat 216');
  assert(approx(box.flatPleatedWidthCm, 216), 'box flat 216 (same 2D model)');
  assert(knife.pleatType === 'knife' && box.pleatType === 'box', 'types set');
}

// Adjusted width
assert(approx(calculateAdjustedPleatWidth(72, 12), 6), "P' = 6");

// Defaults validate
{
  const v = validatePleatedSkirtInputs(createEmptyInput());
  assert(v.result != null, 'defaults ok');
  assert(Number.isFinite(v.result!.skirtFabricWidthCm), 'finite width');
}

{
  const example = calculatePleatedSkirtResults({ ...WORKED_EXAMPLE.inputs });
  assert(example.numberOfPleats === WORKED_EXAMPLE.outputs.numberOfPleats, 'worked N');
  assert(
    approx(example.flatPleatedWidthCm, WORKED_EXAMPLE.outputs.flatPleatedWidthCm),
    'worked flat',
  );
  assert(
    approx(example.skirtFabricLengthCm, WORKED_EXAMPLE.outputs.skirtFabricLengthCm),
    'worked skirt L',
  );
  assert(
    approx(example.skirtFabricWidthCm, WORKED_EXAMPLE.outputs.skirtFabricWidthCm),
    'worked skirt W',
  );
  assert(
    approx(example.waistbandFabricLengthCm, WORKED_EXAMPLE.outputs.waistbandFabricLengthCm),
    'worked WB L',
  );
  assert(
    approx(example.waistbandFabricWidthCm, WORKED_EXAMPLE.outputs.waistbandFabricWidthCm),
    'worked WB W',
  );
}

console.log('pleated-skirt calculation.test.ts: ok');
