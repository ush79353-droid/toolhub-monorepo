/**
 * Lost Socks Calculator — runnable assert-based self-check.
 * Run: npx tsx src/tools/calculators/lost-socks/calculation.test.ts
 */

import assertEqual from 'node:assert/strict';
import {
  calculateAnnualWashes,
  calculateAnnualReplacementCost,
  calculateAtLeastOneSockLossProbability,
  calculateCostPerSock,
  calculateExpectedAnnualSockLoss,
  calculateExpectedWeeklySockLoss,
  calculateSockLossIndex,
  calculateWeeklySocksWashed,
  fmt,
} from './calculation';
import { createEmptyInput } from './types';
import { parseLostSocksInput, validateLostSocksInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1: Weekly socks estimation
assert(calculateWeeklySocksWashed(3, 2) === 42, 'weekly socks 3×2×7');

// Test 2: Annual laundry conversion (weekly)
assert(calculateAnnualWashes(4, 'week') === 208, '4/week → 208/year');

// Test 3: Monthly laundry conversion
assert(calculateAnnualWashes(10, 'month') === 120, '10/month → 120/year');

// Test 4: Probability percentage
assert(approx(100 * 0.015, 1.5), '1.5% from p=0.015');
assert(fmt(1.5, 1) === '1.5', 'fmt 1.5');

// Test 5: Expected annual loss
{
  const weekly = calculateExpectedWeeklySockLoss(40, 0.01);
  assert(approx(weekly, 0.4), 'weekly loss 0.4');
  assert(approx(calculateExpectedAnnualSockLoss(weekly), 20.8), 'annual 20.8');
}

// Test 6: Cost per sock
assert(approx(calculateCostPerSock(6, 2), 3), 'cost per sock 3');

// Test 7: Annual replacement value
{
  const costPerSock = calculateCostPerSock(6, 2);
  const weeklyLoss = 10 / 52;
  const weeklyCost = weeklyLoss * costPerSock;
  assert(approx(calculateAnnualReplacementCost(weeklyCost), 30), 'annual cost 30');
}

// Test 8: At least one loss
{
  const p = calculateAtLeastOneSockLossProbability(0.01, 10);
  assert(approx(p, 1 - 0.99 ** 10, 1e-9), 'at least one ≈ 0.0956179');
  assert(approx(p * 100, 9.561792499, 1e-4), '~9.56%');
}

// Test 9: Invalid household size
{
  const input = createEmptyInput();
  input.peopleInHousehold = '-2';
  const parsed = parseLostSocksInput(input);
  assert(!parsed.ok, 'negative people rejected');
  assert(!!parsed.errors.peopleInHousehold, 'people error set');
}

// Test 10: Zero weekly socks
{
  const weekly = calculateExpectedWeeklySockLoss(0, 0.01);
  assert(weekly === 0, 'zero socks → zero loss');
}

// Index / SLI
assert(approx(calculateSockLossIndex(0.015), 1.5), 'SLI = 100p');

// Default form validates
{
  const v = validateLostSocksInputs(createEmptyInput());
  assert(v.result != null, 'defaults produce result');
  assert(
    Number.isFinite(v.result!.sockLossProbability) &&
      v.result!.sockLossProbability >= 0 &&
      v.result!.sockLossProbability <= 1,
    'p in [0,1]',
  );
  assert(
    !Number.isNaN(v.result!.expectedAnnualLoss) &&
      Number.isFinite(v.result!.expectedAnnualLoss),
    'no NaN/Infinity annual loss',
  );
}

{
  const example = calculateWeeklySocksWashed(
    WORKED_EXAMPLE.inputs.people,
    WORKED_EXAMPLE.inputs.socksPerPersonPerDay,
  );
  assertEqual.equal(example, WORKED_EXAMPLE.outputs.weeklySocksWashed);
}

console.log('lost-socks calculation.test.ts: ok');
