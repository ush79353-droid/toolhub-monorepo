/**
 * Weight Calculator — self-check (run: npx tsx calculation.test.ts)
 */

import assert from 'node:assert/strict';
import {
  calculateWeight,
  convertWeight,
  formatWeightResult,
  getConversionFactor,
  swapWeightUnits,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';
import {
  KG_PER_OUNCE,
  KG_PER_POUND,
  createDefaultInput,
  type WeightInput,
} from './types';
import {
  clearWeightCalculator,
  evaluateWeight,
  resetWeightCalculator,
} from './validation';

function almostEqual(a: number, b: number, eps = 1e-12): void {
  assert.ok(
    Math.abs(a - b) <= eps * Math.max(1, Math.abs(a), Math.abs(b)),
    `expected ${a} ≈ ${b}`,
  );
}

// TEST 1 — Pound → kilogram
{
  const kg = convertWeight(1, 'lb', 'kg');
  almostEqual(kg, 0.45359237);
  almostEqual(kg, KG_PER_POUND);
}

// TEST 2 — Kilogram → pound
{
  const lb = convertWeight(1, 'kg', 'lb');
  almostEqual(lb, 1 / KG_PER_POUND);
  almostEqual(lb, 2.2046226218487757, 1e-12);
}

// TEST 3 — Gram → kilogram
{
  almostEqual(convertWeight(1000, 'g', 'kg'), 1);
}

// TEST 4 — Ounce → gram
{
  const g = convertWeight(1, 'oz', 'g');
  almostEqual(g, KG_PER_OUNCE * 1000);
  almostEqual(g, 28.349523125);
}

// TEST 5 — Metric tonne → kilogram
{
  almostEqual(convertWeight(1, 't', 'kg'), 1000);
}

// TEST 6 — Zero
{
  for (const to of ['kg', 'lb', 'oz', 'ug', 'solar'] as const) {
    assert.equal(convertWeight(0, 'lb', to), 0);
  }
}

// TEST 7 — Decimal pounds
{
  almostEqual(convertWeight(1.5, 'lb', 'kg'), 1.5 * KG_PER_POUND);
}

// TEST 8 — Large / scientific
{
  const kg = convertWeight(1, 'solar', 'kg');
  almostEqual(kg, 1.9891e30);
  assert.match(formatWeightResult(kg), /e/i);
}

// TEST 9 — Small values
{
  almostEqual(convertWeight(1, 'ug', 'kg'), 1e-9);
  almostEqual(convertWeight(1, 'mg', 'g'), 0.001);
}

// TEST 10 — Unit swap
{
  const swapped = swapWeightUnits({
    value: '1',
    fromUnit: 'lb',
    toUnit: 'kg',
  });
  assert.equal(swapped.fromUnit, 'kg');
  assert.equal(swapped.toUnit, 'lb');
  assert.equal(swapped.value, '1');
}

// TEST 11 — Clear / reset
{
  const cleared = clearWeightCalculator();
  assert.equal(cleared.value, '');
  const reset = resetWeightCalculator();
  assert.equal(reset.value, '1');
  assert.equal(reset.fromUnit, 'lb');
  assert.equal(reset.toUnit, 'kg');
}

// TEST 12 — Validation
{
  const empty = evaluateWeight({ ...createDefaultInput(), value: '' });
  assert.ok(empty.incomplete || empty.errors.value);

  const bad = evaluateWeight({ ...createDefaultInput(), value: 'abc' });
  assert.ok(bad.errors.value);

  const neg = evaluateWeight({ ...createDefaultInput(), value: '-1' });
  assert.ok(neg.errors.value);

  const inf = evaluateWeight({ ...createDefaultInput(), value: 'Infinity' });
  assert.ok(inf.errors.value);

  const ok = evaluateWeight(createDefaultInput());
  assert.ok(ok.result);
  almostEqual(ok.result!.outputValue, KG_PER_POUND);

  // Unsupported unit id via cast
  const badUnit = evaluateWeight({
    value: '1',
    fromUnit: 'nope' as WeightInput['fromUnit'],
    toUnit: 'kg',
  });
  assert.ok(badUnit.errors.fromUnit);
}

// Factor sanity
{
  almostEqual(getConversionFactor('lb'), KG_PER_POUND);
  almostEqual(getConversionFactor('shortTon'), KG_PER_POUND * 2000);
  almostEqual(getConversionFactor('longTon'), KG_PER_POUND * 2240);
}

{
  const r = calculateWeight(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(r.outputValue - WORKED_EXAMPLE.outputs.outputValue) < 1e-6);
  assert.equal(r.outputFormatted, WORKED_EXAMPLE.outputs.outputFormatted);
  assert.equal(r.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
  assert.ok(Math.abs(r.kilograms - WORKED_EXAMPLE.outputs.kilograms) < 1e-6);
}

console.log('weight-calculator calculation.test.ts: all assertions passed');
