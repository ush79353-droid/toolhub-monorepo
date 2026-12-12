import assert from 'node:assert/strict';
import {
  buildSmokersCtcResult,
  LIFE_MINUTES_PER_CIGARETTE,
  toHourlyWage,
  workdaysPerYear,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Defaults: 15 min × 3 breaks, 5 days/week, 10 holidays → 250 workdays
{
  const input = createDefaultInput();
  input.wage = 10;
  input.packPrice = 8;
  const result = buildSmokersCtcResult(input);
  assert.equal(result.dailySmokingMinutes, 45);
  assert.equal(result.weeklySmokingMinutes, 225);
  assert.equal(workdaysPerYear(5, 10), 250);
  assert.equal(result.workdaysPerYear, 250);
  assert.ok(result.dailyLaborCost !== null);
  assert.equal(result.dailyLaborCost, 7.5);
  assert.equal(result.weeklyLaborCost, 37.5);
  assert.equal(result.yearlyLaborCost, 1875);
  assert.equal(result.monthlyLaborCost, 156.25);
  assert.equal(result.weeklyCigaretteCost, 6);
  assert.equal(result.yearlyCigaretteCost, 300);
  // Life line uses 5×52 before holidays → 5.958 days
  assert.ok(result.lifeExpectancyDays !== null);
  assert.ok(Math.abs(result.lifeExpectancyDays! - 5.958333333333333) < 1e-9);
  assert.equal(LIFE_MINUTES_PER_CIGARETTE, 11);
}

{
  assert.equal(toHourlyWage(80, 'daily', 8, 5, 10), 10);
  assert.equal(toHourlyWage(400, 'weekly', 8, 5, 10), 10);
  assert.equal(toHourlyWage(10, 'hourly', 0, 5, 10), null);
  assert.equal(toHourlyWage(Number.NaN, 'hourly', 8, 5, 10), null);
}

{
  const blank = buildSmokersCtcResult(createDefaultInput());
  assert.equal(blank.dailyLaborCost, null);
  assert.equal(blank.weeklyCigaretteCost, null);
  assert.equal(blank.dailySmokingMinutes, 45);
}

{
  const r = buildSmokersCtcResult({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.dailySmokingMinutes, WORKED_EXAMPLE.outputs.dailySmokingMinutes);
  assert.equal(r.weeklySmokingMinutes, WORKED_EXAMPLE.outputs.weeklySmokingMinutes);
  assert.ok(Math.abs(r.monthlySmokingMinutes - WORKED_EXAMPLE.outputs.monthlySmokingMinutes) < 1e-6);
  assert.equal(r.yearlySmokingMinutes, WORKED_EXAMPLE.outputs.yearlySmokingMinutes);
  assert.ok(r.dailyLaborCost !== null);
  assert.ok(Math.abs(r.dailyLaborCost! - WORKED_EXAMPLE.outputs.dailyLaborCost) < 1e-6);
  assert.ok(r.weeklyLaborCost !== null);
  assert.ok(Math.abs(r.weeklyLaborCost! - WORKED_EXAMPLE.outputs.weeklyLaborCost) < 1e-6);
  assert.ok(r.monthlyLaborCost !== null);
  assert.ok(Math.abs(r.monthlyLaborCost! - WORKED_EXAMPLE.outputs.monthlyLaborCost) < 1e-6);
  assert.ok(r.yearlyLaborCost !== null);
  assert.ok(Math.abs(r.yearlyLaborCost! - WORKED_EXAMPLE.outputs.yearlyLaborCost) < 1e-6);
  assert.ok(r.weeklyCigaretteCost !== null);
  assert.ok(Math.abs(r.weeklyCigaretteCost! - WORKED_EXAMPLE.outputs.weeklyCigaretteCost) < 1e-6);
  assert.ok(r.yearlyCigaretteCost !== null);
  assert.ok(Math.abs(r.yearlyCigaretteCost! - WORKED_EXAMPLE.outputs.yearlyCigaretteCost) < 1e-6);
  assert.ok(r.lifeExpectancyDays !== null);
  assert.ok(Math.abs(r.lifeExpectancyDays! - WORKED_EXAMPLE.outputs.lifeExpectancyDays) < 1e-6);
  assert.equal(r.workdaysPerYear, WORKED_EXAMPLE.outputs.workdaysPerYear);
  assert.equal(r.hourlyWage, WORKED_EXAMPLE.outputs.hourlyWage);
  assert.equal(r.dailySmokingDisplay, WORKED_EXAMPLE.outputs.dailySmokingDisplay);
  assert.equal(r.yearlyLaborDisplay, WORKED_EXAMPLE.outputs.yearlyLaborDisplay);
  assert.equal(r.lifeExpectancyDisplay, WORKED_EXAMPLE.outputs.lifeExpectancyDisplay);
}

console.log('smokers-ctc calculation.test.ts: ok');
