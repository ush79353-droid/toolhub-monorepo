import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  calculateAnnualToothpasteConsumption,
  calculateDailyToothpasteConsumption,
  calculateMonthlyToothpasteConsumption,
  calculateToothpasteCostPerBrushing,
  calculateToothpasteTubeDurability,
  calculateToothpasteTubesRequired,
  calculateToothpasteWastageSavings,
  calculateUsableToothpaste,
  calculateWastedToothpaste,
  calculateWeeklyToothpasteConsumption,
  convertToothpasteCapacityToMl,
  convertToothpastePortionToMl,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateToothpaste } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('toothpaste', () => {
  it('capacity conversions', () => {
    assert.equal(convertToothpasteCapacityToMl(100, 'ml', 1.3), 100);
    assert.equal(convertToothpasteCapacityToMl(1, 'l', 1.3), 1000);
    assert.ok(
      Math.abs(convertToothpasteCapacityToMl(1, 'us-fl-oz', 1.3) - 29.5735295625) <
        1e-9
    );
    assert.ok(
      Math.abs(convertToothpasteCapacityToMl(130, 'g', 1.3) - 100) < 1e-9
    );
  });

  it('portion conversions', () => {
    assert.equal(convertToothpastePortionToMl(0.25, 'ml', 1.3), 0.25);
    assert.ok(
      Math.abs(convertToothpastePortionToMl(0.325, 'g', 1.3) - 0.25) < 1e-9
    );
  });

  it('wastage 10% on 100 mL → 90 usable; 100% → 0', () => {
    assert.equal(calculateUsableToothpaste(100, 10), 90);
    assert.equal(calculateUsableToothpaste(100, 100), 0);
    assert.equal(calculateUsableToothpaste(100, 0), 100);
  });

  it('daily consumption 0.25×2×4 = 2 mL', () => {
    assert.equal(calculateDailyToothpasteConsumption(0.25, 2, 4), 2);
  });

  it('durability 90/2 = 45 days', () => {
    assert.equal(calculateToothpasteTubeDurability(90, 2), 45);
    assert.equal(calculateToothpasteTubeDurability(0, 2), null);
  });

  it('tubes ceil(250/90)=3', () => {
    assert.equal(calculateToothpasteTubesRequired(250, 90), 3);
  });

  it('cost per brushing 5×0.25/90', () => {
    const c = calculateToothpasteCostPerBrushing(5, 0.25, 90);
    assert.ok(c != null && Math.abs(c - (5 * 0.25) / 90) < 1e-12);
  });

  it('wastage savings reduces annual tubes when usable rises', () => {
    const s = calculateToothpasteWastageSavings({
      capacityMl: 100,
      currentWastage: 10,
      improvedWastage: 0,
      dailyMl: 2,
      price: 5,
    });
    assert.equal(s.extraUsableMl, 10);
    assert.ok(s.durabilityGainDays > 0);
    assert.ok(s.annualTubesDelta >= 0);
  });

  it('evaluate fixture: 100 mL, 10%, pea, 2×4 → 45 days', () => {
    const input = createEmptyInput();
    const { result, errors } = evaluateToothpaste(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.usableCapacityMl, 90);
    assert.equal(result.dailyConsumptionMl, 2);
    assert.equal(result.monthlyConsumptionMl, 60);
    assert.equal(result.yearlyConsumptionMl, 730);
    assert.equal(result.tubeDurabilityDays, 45);
    assert.equal(result.monthlyTubesRequired, 1);
  });

  it('rejects zero capacity / people / wastage > 100', () => {
    const a = createEmptyInput();
    a.capacity = '0';
    assert.equal(evaluateToothpaste(a).result, null);

    const b = createEmptyInput();
    b.people = '0';
    assert.equal(evaluateToothpaste(b).result, null);

    const c = createEmptyInput();
    c.people = '2.5';
    assert.ok(evaluateToothpaste(c).errors.people);

    const d = createEmptyInput();
    d.wastagePercent = '110';
    assert.ok(evaluateToothpaste(d).errors.wastagePercent);
  });
});

{
  const i = WORKED_EXAMPLE.inputs;
  const usable = calculateUsableToothpaste(i.capacityMl, i.wastagePercent);
  const wasted = calculateWastedToothpaste(i.capacityMl, i.wastagePercent);
  const daily = calculateDailyToothpasteConsumption(
    i.portionMl,
    i.brushesPerPerson,
    i.people
  );
  const weekly = calculateWeeklyToothpasteConsumption(daily);
  const monthly = calculateMonthlyToothpasteConsumption(daily);
  const yearly = calculateAnnualToothpasteConsumption(daily);
  const period = daily * i.periodDays;
  const durability = calculateToothpasteTubeDurability(usable, daily)!;
  assert.equal(usable, WORKED_EXAMPLE.outputs.usableCapacityMl);
  assert.equal(wasted, WORKED_EXAMPLE.outputs.wastedCapacityMl);
  assert.equal(daily, WORKED_EXAMPLE.outputs.dailyConsumptionMl);
  assert.equal(weekly, WORKED_EXAMPLE.outputs.weeklyConsumptionMl);
  assert.equal(monthly, WORKED_EXAMPLE.outputs.monthlyConsumptionMl);
  assert.equal(yearly, WORKED_EXAMPLE.outputs.yearlyConsumptionMl);
  assert.equal(period, WORKED_EXAMPLE.outputs.periodConsumptionMl);
  assert.ok(Math.abs(durability - WORKED_EXAMPLE.outputs.tubeDurabilityDays) < 1e-6);
  assert.ok(
    Math.abs(durability / 7 - WORKED_EXAMPLE.outputs.tubeDurabilityWeeks) < 1e-6
  );
  assert.ok(
    Math.abs(durability / 30 - WORKED_EXAMPLE.outputs.tubeDurabilityMonths) < 1e-6
  );
  assert.equal(
    calculateToothpasteTubesRequired(period, usable),
    WORKED_EXAMPLE.outputs.tubesRequiredPeriod
  );
  assert.equal(
    calculateToothpasteTubesRequired(monthly, usable),
    WORKED_EXAMPLE.outputs.monthlyTubesRequired
  );
  assert.equal(
    calculateToothpasteTubesRequired(yearly, usable),
    WORKED_EXAMPLE.outputs.yearlyTubesRequired
  );
}
