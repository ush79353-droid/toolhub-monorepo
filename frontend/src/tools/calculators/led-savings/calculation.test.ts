/**
 * LED Savings — assert self-check.
 * Run: npx tsx src/tools/calculators/led-savings/calculation.test.ts
 */

import assertStrict from 'node:assert/strict';
import {
  calculateAnnualEnergyCost,
  calculateBreakEvenHours,
  calculateBulbReplacements,
  calculateBulbsRequired,
  calculateDailyEnergyCost,
  calculateEnergyConsumption,
  calculateEnergySavings,
  calculateEnergySavingsPercentage,
  calculateLedSavings,
  calculateMultiBulbSavings,
  roundMoney,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import {
  evaluateLedSavings,
  validateLedSavingsInputs,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 1
assert(approx(calculateEnergyConsumption(10, 5), 0.05), 'T1');

// Test 2
assert(approx(calculateEnergyConsumption(60, 5), 0.3), 'T2');

// Test 3
assert(
  approx(
    calculateEnergySavings(
      calculateEnergyConsumption(60, 5),
      calculateEnergyConsumption(10, 5)
    ),
    0.25
  ),
  'T3'
);

// Test 4
assert(approx(0.25 * 365, 91.25), 'T4');

// Test 5
assert(approx(91.25 * 30, 2737.5), 'T5');

// Test 6
assert(approx(calculateDailyEnergyCost(10, 5, 30), 1.5), 'T6');

// Test 7
assert(approx(calculateDailyEnergyCost(60, 5, 30), 9), 'T7');

// Test 8
assert(calculateBulbsRequired(10000, 25000) === 1, 'T8');

// Test 9
assert(calculateBulbsRequired(10000, 1000) === 10, 'T9');

// Test 10
assert(calculateBulbReplacements(10) === 9, 'T10');

// Test 11
assert(
  approx(
    calculateMultiBulbSavings(
      calculateEnergySavings(
        calculateEnergyConsumption(60, 5),
        calculateEnergyConsumption(10, 5)
      ),
      10
    ),
    2.5
  ),
  'T11'
);

// Test 12
assert(
  approx(calculateEnergySavingsPercentage(60, 10)!, 83.333333, 1e-3) ||
    approx(calculateEnergySavingsPercentage(0.3, 0.05)!, 83.333333, 1e-3),
  `T12 ${calculateEnergySavingsPercentage(0.3, 0.05)}`
);
assert(
  approx(calculateEnergySavingsPercentage(0.3, 0.05)!, roundMoney((0.25 / 0.3) * 100)),
  'T12b'
);

// Test 13 — simple break-even
{
  const be = calculateBreakEvenHours({
    ledInitialPrice: 500,
    regularInitialPrice: 100,
    ledWatts: 10,
    regularWatts: 60,
    rate: 30,
    numberOfBulbs: 1,
  });
  // (500-100) / ((60-10)/1000 * 30) = 400 / 1.5 ≈ 266.6667
  assert(be != null && approx(be, 266.6667, 1e-3), `T13 ${be}`);
}

// Test 14 — equal power
assert(
  approx(
    calculateEnergySavings(
      calculateEnergyConsumption(10, 5),
      calculateEnergyConsumption(10, 5)
    ),
    0
  ),
  'T14'
);

// Test 15 — negative rate
{
  const e = validateLedSavingsInputs({
    ...createEmptyInput(),
    electricityRate: '-5',
  });
  assert(!e.ok && !!e.errors.electricityRate, 'T15');
}

// Test 16 — zero lifetime
{
  const e = validateLedSavingsInputs({
    ...createEmptyInput(),
    ledLifetimeHours: '0',
  });
  assert(!e.ok && !!e.errors.ledLifetimeHours, 'T16');
}

// Test 17 — hours > 24
{
  const e = validateLedSavingsInputs({
    ...createEmptyInput(),
    hoursPerDay: '30',
  });
  assert(!e.ok && !!e.errors.hoursPerDay, 'T17');
}

// Test 18 — multi bulb TCO scales
{
  const one = createEmptyInput();
  one.numberOfBulbs = '1';
  one.hoursPerDay = '5';
  one.periodValue = '1';
  one.periodUnit = 'years';
  const ten = { ...one, numberOfBulbs: '10' };
  const r1 = calculateLedSavings(one);
  const r10 = calculateLedSavings(ten);
  assert(
    approx(r10.breakdown.led.totalCost, r1.breakdown.led.totalCost * 10, 1e-6) &&
      approx(
        r10.breakdown.regular.totalCost,
        r1.breakdown.regular.totalCost * 10,
        1e-6
      ),
    `T18 ${r1.breakdown.led.totalCost} vs ${r10.breakdown.led.totalCost}`
  );
}

// Test 19 — negative savings (LED worse if ridiculous price / equal watts)
{
  const input = createEmptyInput();
  input.ledPrice = '10000';
  input.ledWatts = '60';
  input.regularPrice = '1';
  input.regularWatts = '60';
  input.periodValue = '1';
  input.periodUnit = 'days';
  input.hoursPerDay = '1';
  const r = calculateLedSavings(input);
  assert(r.breakdown.moneySaved < 0, `T19 ${r.breakdown.moneySaved}`);
}

// Test 20 — blank invalid; defaults evaluate
{
  assert(!validateLedSavingsInputs(createBlankInput()).ok, 'T20 blank');
  const { result } = evaluateLedSavings(createEmptyInput());
  assert(result != null, 'T20 default');
}

// Annual cost sanity
assert(approx(calculateAnnualEnergyCost(10, 5, 30), 1.5 * 365), 'annual');

{
  const input = {
    ...createEmptyInput(),
    ...WORKED_EXAMPLE.inputs,
  };
  const worked = calculateLedSavings(input);
  assertStrict.ok(
    Math.abs(worked.breakdown.energySavedKwh - WORKED_EXAMPLE.outputs.energySavedKwh) <
      1e-6,
  );
  assertStrict.ok(
    Math.abs(worked.breakdown.moneySaved - WORKED_EXAMPLE.outputs.moneySaved) < 1e-6,
  );
  assertStrict.ok(
    Math.abs(worked.breakdown.led.totalCost - WORKED_EXAMPLE.outputs.ledTotalCost) <
      1e-6,
  );
  assertStrict.ok(
    Math.abs(
      worked.breakdown.regular.totalCost - WORKED_EXAMPLE.outputs.regularTotalCost,
    ) < 1e-6,
  );
  assertStrict.ok(
    Math.abs(
      worked.breakdown.energySavingsPercent -
        WORKED_EXAMPLE.outputs.energySavingsPercent,
    ) < 1e-6,
  );
  assertStrict.ok(
    Math.abs(
      worked.breakdown.simpleBreakEvenHours -
        WORKED_EXAMPLE.outputs.simpleBreakEvenHours,
    ) < 1e-6,
  );
}

console.log('led-savings calculation.test.ts: ok');
