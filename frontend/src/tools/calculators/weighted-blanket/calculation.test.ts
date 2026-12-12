/**
 * Weighted Blanket Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/weighted-blanket/calculation.test.ts
 */

import {
  KG_PER_LB,
  LB_PER_KG,
  calculateCoupleBlanketWeight,
  calculateSingleBlanketWeight,
  calculateWeightedBlanket,
  convertKgToLb,
  convertLbToKg,
  convertWeight,
  findClosestCommercialSize,
  getCommercialSizes,
} from './calculation';
import { createEmptyInput } from './types';
import { validateWeightedBlanketInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1 — 70 kg × 10% = 7 kg
{
  assert(approx(calculateSingleBlanketWeight(70, 10), 7), '7kg');
  const v = validateWeightedBlanketInputs({
    ...createEmptyInput(),
    person1Weight: '70',
    preferencePreset: 'standard',
  });
  assert(v.result != null, 'r1');
  assert(approx(v.result!.estimatedBlanketWeightKg, 7), 'est7');
  assert(!v.result!.safetyBlocked, 'not blocked');
}

// Test 2 — 154.3236 lb × 10% ≈ 15.4324 lb
{
  const kg = convertLbToKg(154.3236);
  const blanketKg = calculateSingleBlanketWeight(kg, 10);
  const blanketLb = convertKgToLb(blanketKg);
  assert(approx(blanketLb, 15.43236, 1e-4), `lb ${blanketLb}`);
}

// Test 3 — couple 70+60 @10% → 130 / 13
{
  const c = calculateCoupleBlanketWeight(70, 60, 10);
  assert(approx(c.combinedKg, 130), '130');
  assert(approx(c.blanketKg, 13), '13');
  const v = validateWeightedBlanketInputs({
    ...createEmptyInput(),
    mode: 'couple',
    person1Weight: '70',
    person2Weight: '60',
    preferencePreset: 'standard',
  });
  assert(v.result != null && approx(v.result.estimatedBlanketWeightKg, 13), 'c13');
  assert(approx(v.result!.individual1Kg, 7), 'i1');
  assert(approx(v.result!.individual2Kg!, 6), 'i2');
}

// Test 4 — light 7%
{
  assert(approx(calculateSingleBlanketWeight(70, 7), 4.9), '4.9');
}

// Test 5 — heavier 12% + warning
{
  assert(approx(calculateSingleBlanketWeight(70, 12), 8.4), '8.4');
  const v = validateWeightedBlanketInputs({
    ...createEmptyInput(),
    preferencePreset: 'heavier',
  });
  assert(v.result != null, 'h');
  assert(v.result!.warnings.some((w) => /Heavier|12%/i.test(w)), 'warn');
}

// Test 6 — zero
{
  const v = validateWeightedBlanketInputs({
    ...createEmptyInput(),
    person1Weight: '0',
  });
  assert(v.result == null && !!v.errors.person1Weight, 'zero');
}

// Test 7 — negative
{
  const v = validateWeightedBlanketInputs({
    ...createEmptyInput(),
    person1Weight: '-70',
  });
  assert(v.result == null && !!v.errors.person1Weight, 'neg');
}

// Test 8 — missing couple weight
{
  const v = validateWeightedBlanketInputs({
    ...createEmptyInput(),
    mode: 'couple',
    person2Weight: '',
  });
  assert(v.result == null && !!v.errors.person2Weight, 'missing p2');
}

// Test 9 — 70 kg ≈ 154.3236 lb
{
  assert(approx(convertKgToLb(70), 70 * LB_PER_KG, 1e-12), '70lb');
  assert(approx(convertKgToLb(70), 154.3235835, 1e-6), '70approx');
  assert(approx(KG_PER_LB, 0.45359237), 'const');
}

// Test 10 — closest to 7 kg
{
  const closest = findClosestCommercialSize(7);
  assert(closest != null, 'closest');
  // 15 lb ≈ 6.80 kg is closer than 20 lb ≈ 9.07
  assert(closest!.weightLb === 15, `got ${closest!.weightLb} lb`);
}

// Test 11 — mode switch: single has no person2
{
  const v = validateWeightedBlanketInputs({
    ...createEmptyInput(),
    mode: 'single',
    person2Weight: '999',
  });
  assert(v.result != null && v.result.person2Kg == null, 'no stale p2');
  assert(v.result!.mode === 'single', 'single');
}

// Test 12 — invalid percent
{
  const v = validateWeightedBlanketInputs({
    ...createEmptyInput(),
    preferencePreset: 'custom',
    customPercent: '50',
  });
  assert(v.result == null && !!v.errors.customPercent, 'pct');
}

// Pediatric block
{
  const v = validateWeightedBlanketInputs({
    ...createEmptyInput(),
    person1Weight: '20',
  });
  assert(v.result != null && v.result.safetyBlocked, 'blocked');
}

// Unit drift kg→lb→kg
{
  const a = convertWeight(70, 'kg', 'lb');
  const b = convertWeight(a, 'lb', 'kg');
  assert(approx(b, 70, 1e-12), 'no drift');
}

// Commercial sizes generated
{
  const sizes = getCommercialSizes();
  assert(sizes.length === 8, '8 sizes');
  assert(approx(sizes[0]!.weightKg, 5 * KG_PER_LB), '5lb');
}

{
  const r = calculateWeightedBlanket({
    mode: WORKED_EXAMPLE.inputs.mode,
    person1Kg: WORKED_EXAMPLE.inputs.person1Kg,
    person2Kg: null,
    preferencePercent: WORKED_EXAMPLE.inputs.preferencePercent,
  });
  assert(
    approx(r.estimatedBlanketWeightKg, WORKED_EXAMPLE.outputs.estimatedBlanketWeightKg),
    'worked kg',
  );
  assert(
    approx(
      r.estimatedBlanketWeightLb,
      WORKED_EXAMPLE.outputs.estimatedBlanketWeightLb,
    ),
    'worked lb',
  );
  assert(
    r.closest?.weightLb === WORKED_EXAMPLE.outputs.closestCommercialLb,
    'worked closest',
  );
  assert(approx(r.individual1Kg, WORKED_EXAMPLE.outputs.individual1Kg), 'worked ind');
}

console.log('weighted-blanket calculation.test.ts: ok');
