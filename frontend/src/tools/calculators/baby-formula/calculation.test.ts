import assert from 'node:assert/strict';
import {
  DAYS_PER_MONTH,
  calculateBabyFormula,
  rateForAgeDays,
} from './calculation';
import { createDefaultInput } from './types';
import { validateBabyFormulaInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Fixture: 2 months, 5 kg → 750 mL/day
{
  const r = calculateBabyFormula({
    ageRaw: '2',
    ageUnit: 'mos',
    weightRaw: '5',
    weightUnit: 'kg',
  });
  assert.ok(r);
  assert.equal(r!.dailyMl, 750);
  assert.equal(r!.rateLabel.includes('150'), true);
}

// Blank → no result
{
  const v = validateBabyFormulaInput(createDefaultInput());
  assert.equal(v.result, null);
  assert.equal(Object.keys(v.errors).length, 0);
}

// Boundary: just below 3 months → 150; at 3 months → 120
{
  const below = rateForAgeDays(3 * DAYS_PER_MONTH - 0.01);
  const at = rateForAgeDays(3 * DAYS_PER_MONTH);
  assert.equal(below!.rateLow, 150);
  assert.equal(at!.rateLow, 120);
}

// Boundary: just below 6 months → 120; at 6 → 100
{
  const below = rateForAgeDays(6 * DAYS_PER_MONTH - 0.01);
  const at = rateForAgeDays(6 * DAYS_PER_MONTH);
  assert.equal(below!.rateLow, 120);
  assert.equal(at!.rateLow, 100);
}

// Days 1–4 range
{
  const r = calculateBabyFormula({
    ageRaw: '2',
    ageUnit: 'days',
    weightRaw: '3',
    weightUnit: 'kg',
  });
  assert.ok(r);
  assert.equal(r!.dailyMl, null);
  assert.equal(r!.dailyMlLow, 90);
  assert.equal(r!.dailyMlHigh, 180);
}

// Day 5 → 150
{
  const r = calculateBabyFormula({
    ageRaw: '5',
    ageUnit: 'days',
    weightRaw: '3',
    weightUnit: 'kg',
  });
  assert.ok(r);
  assert.equal(r!.dailyMl, 450);
}

{
  const example = calculateBabyFormula(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example!.dailyMl, WORKED_EXAMPLE.outputs.dailyMl);
  assert.equal(example!.rateLabel, WORKED_EXAMPLE.outputs.rateLabel);
  assert.equal(example!.feedsLabel, WORKED_EXAMPLE.outputs.feedsLabel);
  assert.ok(Math.abs(example!.feedsMid - WORKED_EXAMPLE.outputs.feedsMid) < 1e-6);
  assert.ok(Math.abs(example!.perFeedMl! - WORKED_EXAMPLE.outputs.perFeedMl) < 1e-6);
}

console.log('baby-formula calculation.test.ts: ok');
