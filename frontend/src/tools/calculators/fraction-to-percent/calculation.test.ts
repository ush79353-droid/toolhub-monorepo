/**
 * Fraction to Percent Calculator fixtures.
 * Run: npx tsx src/tools/calculators/fraction-to-percent/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildFractionToPercentResult,
  buildPercentToFractionResult,
  calculateGCD,
  fractionToPercentage,
  percentageToFraction,
  simplifyFraction,
} from './calculation';
import {
  createDefaultFractionInput,
  createDefaultPercentInput,
} from './types';
import {
  evaluateFractionToPercent,
  evaluatePercentToFraction,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Fraction → percent
assert.equal(fractionToPercentage(1, 2), 50);
assert.equal(fractionToPercentage(1, 4), 25);
assert.equal(fractionToPercentage(3, 4), 75);
assert.equal(fractionToPercentage(1, 5), 20);
assert.ok(Math.abs((fractionToPercentage(2, 3) ?? 0) - 200 / 3) < 1e-10);
assert.equal(fractionToPercentage(5, 4), 125);
assert.equal(fractionToPercentage(0, 5), 0);
assert.equal(fractionToPercentage(1, 0), null);

{
  const r = buildFractionToPercentResult({
    numerator: 3,
    denominator: 4,
    precision: 2,
  });
  assert.ok(r);
  assert.equal(r!.formattedPercentage, '75.00');
  assert.equal(r!.simplified.label, '3/4');
  assert.equal(r!.formattedDecimal, '0.75');
}

// Percent → fraction
{
  const p = percentageToFraction(50);
  assert.ok(p);
  assert.equal(p!.simplified.label, '1/2');
}
{
  const p = percentageToFraction(25);
  assert.ok(p);
  assert.equal(p!.simplified.label, '1/4');
}
{
  const p = percentageToFraction(75);
  assert.ok(p);
  assert.equal(p!.simplified.label, '3/4');
  assert.equal(p!.unsimplified.label, '75/100');
  assert.equal(p!.gcd, 25);
}
{
  const p = percentageToFraction(20);
  assert.ok(p);
  assert.equal(p!.simplified.label, '1/5');
}
{
  const p = percentageToFraction(100);
  assert.ok(p);
  assert.equal(p!.simplified.label, '1/1');
}
{
  const p = percentageToFraction(12.5);
  assert.ok(p);
  assert.equal(p!.simplified.label, '1/8');
}
{
  const p = percentageToFraction(150);
  assert.ok(p);
  assert.equal(p!.simplified.label, '3/2');
}
{
  const p = percentageToFraction(0);
  assert.ok(p);
  assert.equal(p!.simplified.label, '0/1');
}

// Simplification
assert.equal(simplifyFraction(4, 8)?.label, '1/2');
assert.equal(simplifyFraction(12, 16)?.label, '3/4');
assert.equal(simplifyFraction(100, 200)?.label, '1/2');
assert.equal(simplifyFraction(-2, 4)?.label, '-1/2');
assert.equal(simplifyFraction(2, -4)?.label, '-1/2');
assert.equal(simplifyFraction(0, 5)?.label, '0/1');
assert.equal(simplifyFraction(5, 4)?.label, '5/4');
assert.equal(calculateGCD(75, 100), 25);

// Validation: denom zero
{
  const e = evaluateFractionToPercent({
    numerator: '1',
    denominator: '0',
    precision: 2,
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.denominator);
}

// Defaults
{
  const e = evaluateFractionToPercent(createDefaultFractionInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedPercentage, '75.00');
}
{
  const e = evaluatePercentToFraction(createDefaultPercentInput());
  assert.ok(e.result);
  assert.equal(e.result!.simplified.label, '3/4');
}

// Negative percent
{
  const r = buildPercentToFractionResult({ percentage: -50, precision: 2 });
  assert.ok(r);
  assert.equal(r!.simplified.label, '-1/2');
}

// Precision on 2/3
{
  const r = buildFractionToPercentResult({
    numerator: 2,
    denominator: 3,
    precision: 3,
  });
  assert.ok(r);
  assert.equal(r!.formattedPercentage, '66.667');
}

{
  const example = buildFractionToPercentResult({
    numerator: WORKED_EXAMPLE.inputs.numerator,
    denominator: WORKED_EXAMPLE.inputs.denominator,
    precision: WORKED_EXAMPLE.inputs.precision,
  });
  assert.ok(example);
  assert.equal(example!.percentage, WORKED_EXAMPLE.outputs.percentage);
  assert.equal(
    example!.formattedPercentage,
    WORKED_EXAMPLE.outputs.formattedPercentage,
  );
  assert.ok(Math.abs(example!.decimal - WORKED_EXAMPLE.outputs.decimal) < 1e-6);
  assert.equal(
    example!.formattedDecimal,
    WORKED_EXAMPLE.outputs.formattedDecimal,
  );
  assert.equal(example!.original.label, WORKED_EXAMPLE.outputs.originalLabel);
  assert.equal(
    example!.simplified.label,
    WORKED_EXAMPLE.outputs.simplifiedLabel,
  );
}

console.log('fraction-to-percent calculation.test.ts: all assertions passed');
