/**
 * Self-check for quit-smoking savings formulas.
 * Run: npx tsx --test src/tools/calculators/quit-smoking-and-save/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateAnnualCost,
  calculateCigarettesAvoided,
  calculateDailyCost,
  calculateMoneySaved,
  calculatePacksPerDay,
  calculateQuitSmoking,
  calculateWeeklyCost,
  futureValueAnnuity,
  periodRateFromAnnual,
  roundN,
} from './calculation';
import { validateQuitSmokingInputs } from './validation';
import { createEmptyInput, DAYS_PER_AVG_YEAR } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Test 1 — One pack per day
{
  assert.equal(calculatePacksPerDay(20, 20), 1);
  assert.equal(calculateDailyCost(20, 20, 10), 10);
  assert.equal(calculateWeeklyCost(10), 70);
}

// Test 2 — Half pack
assert.equal(calculateDailyCost(10, 20, 12), 6);

// Test 3 — Annual cost
assert.equal(calculateAnnualCost(10), 10 * DAYS_PER_AVG_YEAR);
assert.equal(roundN(calculateAnnualCost(10), 3), 3652.425);

// Test 4 — Savings 30 days
assert.equal(calculateMoneySaved(10, 30), 300);

// Test 5 — Cigarettes avoided
assert.equal(calculateCigarettesAvoided(20, 100), 2000);

// Test 6 — Packs avoided
assert.equal(2000 / 20, 100);

// Test 7 — Zero interest investment
{
  const fv = futureValueAnnuity(100, 0, 12, 0);
  assert.equal(fv.endingBalance, 1200);
  assert.equal(fv.contributions, 1200);
  assert.equal(fv.growth, 0);
}

// Test 8 — Positive return (known annuity)
{
  // PMT=100, r=1% per period, n=12 → FV = 100 * ((1.01^12 - 1) / 0.01)
  const expected = 100 * ((1.01 ** 12 - 1) / 0.01);
  const fv = futureValueAnnuity(100, 0.01, 12, 0);
  assert.ok(Math.abs(fv.endingBalance - expected) < 1e-9);
  const r = periodRateFromAnnual(0.12, 12);
  assert.ok(Math.abs(r - ((1.12) ** (1 / 12) - 1)) < 1e-12);
}

// Test 9 — Invalid pack size
{
  const input = createEmptyInput();
  input.packSize = '0';
  const { ok, errors } = validateQuitSmokingInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.packSize);
}

// Test 10 — Invalid cigarette count
{
  const input = createEmptyInput();
  input.cigarettes = '-5';
  const { ok, errors } = validateQuitSmokingInputs(input);
  assert.equal(ok, false);
  assert.ok(errors.cigarettes);
}

// Test 11 — Zero smoking
{
  assert.equal(calculateDailyCost(0, 20, 10), 0);
  assert.equal(calculateMoneySaved(0, 100), 0);
}

{
  const example = calculateQuitSmoking({ ...WORKED_EXAMPLE.inputs });
  const b = example.breakdown;
  assert.equal(b.packsPerDay, WORKED_EXAMPLE.outputs.packsPerDay);
  assert.equal(b.cigarettesAvoided, WORKED_EXAMPLE.outputs.cigarettesAvoided);
  assert.equal(b.packsAvoided, WORKED_EXAMPLE.outputs.packsAvoided);
  assert.ok(Math.abs(b.dailyCost - WORKED_EXAMPLE.outputs.dailyCost) < 1e-6);
  assert.ok(Math.abs(b.weeklyCost - WORKED_EXAMPLE.outputs.weeklyCost) < 1e-6);
  assert.ok(Math.abs(b.monthlyCost - WORKED_EXAMPLE.outputs.monthlyCost) < 1e-6);
  assert.ok(Math.abs(b.annualCost - WORKED_EXAMPLE.outputs.annualCost) < 1e-6);
  assert.ok(Math.abs(b.moneySaved - WORKED_EXAMPLE.outputs.moneySaved) < 1e-6);
  assert.ok(Math.abs(b.endingBalance - WORKED_EXAMPLE.outputs.endingBalance) < 1e-6);
}

console.log('quit-smoking-and-save calculation.test.ts: ok');
