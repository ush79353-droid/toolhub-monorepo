/**
 * Decimal to Percent Converter fixtures.
 * Run: npx tsx src/tools/calculators/decimal-to-percent/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildDecimalToPercentResult,
  buildPercentToDecimalResult,
  decimalToPercentage,
  formatCompact,
  formatFixed,
  parseNumber,
  percentageToDecimal,
} from './calculation';
import {
  createDefaultDecimalInput,
  createDefaultPercentInput,
} from './types';
import {
  evaluateDecimalToPercent,
  evaluatePercentToDecimal,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Decimal → percent
assert.equal(decimalToPercentage(0.5), 50);
assert.equal(decimalToPercentage(0.25), 25);
assert.equal(decimalToPercentage(0.75), 75);
assert.equal(decimalToPercentage(0.1), 10);
assert.equal(decimalToPercentage(0.125), 12.5);
assert.equal(decimalToPercentage(0.37), 37);
assert.equal(decimalToPercentage(1), 100);
assert.equal(decimalToPercentage(1.5), 150);
assert.equal(decimalToPercentage(2.75), 275);
assert.equal(decimalToPercentage(0.001), 0.1);
assert.equal(decimalToPercentage(0.005), 0.5);
assert.equal(decimalToPercentage(-0.5), -50);
assert.equal(decimalToPercentage(-0.25), -25);
assert.equal(decimalToPercentage(0), 0);

// Percent → decimal
assert.equal(percentageToDecimal(50), 0.5);
assert.equal(percentageToDecimal(25), 0.25);
assert.equal(percentageToDecimal(75), 0.75);
assert.equal(percentageToDecimal(12.5), 0.125);
assert.equal(percentageToDecimal(150), 1.5);
assert.equal(percentageToDecimal(0.5), 0.005);
assert.equal(percentageToDecimal(-25), -0.25);

// Formatting
assert.equal(formatFixed(12.5, 2), '12.50');
assert.equal(formatCompact(0.75, 4), '0.75');
assert.equal(formatFixed(0.1, 2), '0.10');

// Scientific parse
assert.equal(parseNumber('1e-3'), 0.001);
assert.equal(parseNumber('abc'), null);
assert.equal(parseNumber(''), null);

{
  const r = buildDecimalToPercentResult({ decimal: 0.75, precision: 2 });
  assert.ok(r);
  assert.equal(r!.formattedPercentage, '75.00');
}

{
  const r = buildPercentToDecimalResult({ percentage: 75, precision: 2 });
  assert.ok(r);
  assert.equal(r!.formattedDecimal, '0.75');
}

// Defaults
{
  const e = evaluateDecimalToPercent(createDefaultDecimalInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPercentage, '75.00');
}
{
  const e = evaluatePercentToDecimal(createDefaultPercentInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedDecimal, '0.75');
}

// Validation
{
  const e = evaluateDecimalToPercent({ decimal: 'xyz', precision: 2 });
  assert.equal(e.result, null);
  assert.ok(e.errors.decimal);
}
{
  const e = evaluateDecimalToPercent({ decimal: '', precision: 2 });
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

// Small + precision 6
{
  const r = buildDecimalToPercentResult({ decimal: 0.0001, precision: 6 });
  assert.ok(r);
  assert.equal(r!.formattedPercentage, '0.010000');
}

{
  const r = buildDecimalToPercentResult(WORKED_EXAMPLE.inputs);
  assert.ok(r);
  assert.equal(r!.decimal, WORKED_EXAMPLE.outputs.decimal);
  assert.equal(r!.formattedDecimal, WORKED_EXAMPLE.outputs.formattedDecimal);
  assert.equal(r!.percentage, WORKED_EXAMPLE.outputs.percentage);
  assert.equal(r!.formattedPercentage, WORKED_EXAMPLE.outputs.formattedPercentage);
  assert.equal(r!.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('decimal-to-percent calculation.test.ts: all assertions passed');
