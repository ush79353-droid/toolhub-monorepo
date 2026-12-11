/**
 * Doubling Time Calculator fixtures.
 * Run: npx tsx src/tools/calculators/doubling-time/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildDoublingTimeResult,
  calculateContinuousDoublingTime,
  calculateContinuousGrowthRateFromDoublingTime,
  calculateDoublingTime,
  calculateGrowthRateFromDoublingTime,
  projectAmount,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateDoublingTime } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number | null, expected: number, tol = 0.01) {
  assert.ok(actual != null);
  assert.ok(Math.abs(actual! - expected) < tol, `${actual} ≉ ${expected}`);
}

// Discrete doubling times
approx(calculateDoublingTime(0.01), 69.66);
approx(calculateDoublingTime(0.02), 35.0);
approx(calculateDoublingTime(0.03), 23.45);
approx(calculateDoublingTime(0.05), 14.21);
approx(calculateDoublingTime(0.08), 9.01);
approx(calculateDoublingTime(0.1), 7.27);
approx(calculateDoublingTime(0.15), 4.96);
approx(calculateDoublingTime(0.2), 3.8);

// Continuous
approx(calculateContinuousDoublingTime(0.01), 69.31);
approx(calculateContinuousDoublingTime(0.02), 34.66);
approx(calculateContinuousDoublingTime(0.05), 13.86);
approx(calculateContinuousDoublingTime(0.1), 6.93);

// Reverse discrete
approx(calculateGrowthRateFromDoublingTime(10)! * 100, 7.18);
approx(calculateGrowthRateFromDoublingTime(5)! * 100, 14.87);
approx(calculateGrowthRateFromDoublingTime(20)! * 100, 3.53);

// Reverse continuous
approx(calculateContinuousGrowthRateFromDoublingTime(10)! * 100, 6.93);

// Zero / negative
assert.equal(calculateDoublingTime(0), null);
assert.equal(calculateDoublingTime(-0.05), null);

// Projection discrete 8% → ~200 at doubling
{
  const t = calculateDoublingTime(0.08)!;
  const amt = projectAmount({
    initial: 100,
    rateDecimal: 0.08,
    time: t,
    model: 'discrete',
  });
  approx(amt, 200, 0.05);
}

// Default evaluation ≈ 9.01 years
{
  const e = evaluateDoublingTime(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.formattedDoublingTime, '9.01');
  assert.ok(e.result!.chartPoints.length > 2);
}

// Reverse mode
{
  const e = evaluateDoublingTime({
    ...createDefaultInput(),
    mode: 'growth-rate',
    doublingTime: '10',
  });
  assert.ok(e.result);
  approx(Number(e.result!.formattedGrowthRatePercent), 7.18);
}

// Validation: negative growth
{
  const e = evaluateDoublingTime({
    ...createDefaultInput(),
    growthRatePercent: '-5',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.growthRatePercent);
}

// Validation: zero growth
{
  const e = evaluateDoublingTime({
    ...createDefaultInput(),
    growthRatePercent: '0',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.growthRatePercent);
}

{
  const r = buildDoublingTimeResult({
    mode: 'doubling-time',
    model: 'discrete',
    period: 'year',
    growthRateDecimal: 0.08,
    doublingTime: calculateDoublingTime(0.08)!,
    initialAmount: 100,
    precision: 2,
  });
  assert.ok(r);
  assert.equal(r!.periodUnit, 'years');
}

{
  const actual = calculateDoublingTime(WORKED_EXAMPLE.inputs.rateDecimal);
  assert.ok(actual != null);
  assert.ok(
    Math.abs(actual! - WORKED_EXAMPLE.outputs.doublingTime) < 1e-6,
  );
}

console.log('doubling-time calculation.test.ts: all assertions passed');
