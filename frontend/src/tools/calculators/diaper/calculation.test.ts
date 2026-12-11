import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAdditionalDiapers,
  calculateBoxesRequired,
  calculateDiaperRequirements,
  calculateTotalCost,
  calculateTotalDiapers,
  getDailyDiaperUsage,
  normalizeAgeToMonths,
  normalizePeriodToDays,
  normalizeWeightToKg,
  recommendDiaperSize,
} from './calculation';
import { AVG_DAYS_PER_MONTH, createBlankInput, createEmptyInput } from './types';
import { evaluateDiaper } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('diaper-calculator', () => {
  it('normalizes age, period, weight', () => {
    assert.equal(normalizeAgeToMonths(1, 'years'), 12);
    assert.equal(normalizeAgeToMonths(6, 'months'), 6);
    assert.equal(normalizePeriodToDays(7, 'days'), 7);
    assert.equal(normalizePeriodToDays(2, 'weeks'), 14);
    assert.equal(normalizePeriodToDays(1, 'months'), AVG_DAYS_PER_MONTH);
    assert.ok(Math.abs(normalizeWeightToKg(22.0462262, 'lb') - 10) < 1e-6);
    assert.equal(normalizeWeightToKg(7, 'kg'), 7);
  });

  it('recommends size by weight', () => {
    assert.equal(recommendDiaperSize(3), 'newborn');
    assert.equal(recommendDiaperSize(7), 'size-3');
    assert.equal(recommendDiaperSize(16), 'size-6');
  });

  it('daily usage by age band', () => {
    assert.equal(getDailyDiaperUsage(0.5), 11);
    assert.equal(getDailyDiaperUsage(6), 7);
    assert.equal(getDailyDiaperUsage(18), 6);
    assert.equal(getDailyDiaperUsage(30), 5);
  });

  it('totals, additional, boxes, cost', () => {
    assert.equal(calculateTotalDiapers(8, 7), 56);
    assert.equal(calculateAdditionalDiapers(100, 20), 80);
    assert.equal(calculateAdditionalDiapers(50, 60), 0);
    assert.equal(calculateBoxesRequired(80, 40), 2);
    assert.equal(calculateBoxesRequired(81, 40), 3);
    assert.equal(calculateBoxesRequired(0, 40), 0);
    assert.equal(calculateTotalCost(2, 1500), 3000);
  });

  it('end-to-end fixture: 6 mo, 7 kg, 7 days, 10 available, 40/box', () => {
    const r = calculateDiaperRequirements({
      age: 6,
      ageUnit: 'months',
      period: 7,
      periodUnit: 'days',
      availableDiapers: 10,
      babyWeight: 7,
      weightUnit: 'kg',
      diaperSize: 'auto',
      diapersPerBox: 40,
      costPerBox: 1500,
      currency: 'USD',
      dailyUsageOverride: null,
    });
    assert.equal(r.recommendedDiaperSize, 'size-3');
    assert.equal(r.estimatedDailyUsage, 7);
    assert.equal(r.totalEstimatedDiapers, 49);
    assert.equal(r.additionalDiapersRequired, 39);
    assert.equal(r.boxesRequired, 1);
    assert.equal(r.estimatedTotalCost, 1500);
  });

  it('override daily usage and inventory surplus', () => {
    const r = calculateDiaperRequirements({
      age: 6,
      ageUnit: 'months',
      period: 7,
      periodUnit: 'days',
      availableDiapers: 100,
      babyWeight: 7,
      weightUnit: 'kg',
      diaperSize: 'size-2',
      diapersPerBox: 40,
      costPerBox: null,
      currency: 'USD',
      dailyUsageOverride: 8,
    });
    assert.equal(r.estimatedDailyUsage, 8);
    assert.equal(r.dailyUsageSource, 'override');
    assert.equal(r.totalEstimatedDiapers, 56);
    assert.equal(r.additionalDiapersRequired, 0);
    assert.equal(r.boxesRequired, 0);
    assert.equal(r.estimatedTotalCost, null);
    assert.equal(r.sizeMismatch, true);
  });

  it('evaluate defaults and validation', () => {
    const ok = evaluateDiaper(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result?.recommendedDiaperSize, 'size-3');

    const blank = evaluateDiaper(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.age);

    const badBox = evaluateDiaper({
      ...createEmptyInput(),
      diapersPerBox: '0',
    });
    assert.ok(badBox.errors.diapersPerBox);
  });
});

{
  const actual = calculateDiaperRequirements(WORKED_EXAMPLE.inputs);
  assert.equal(
    actual.recommendedDiaperSize,
    WORKED_EXAMPLE.outputs.recommendedDiaperSize
  );
  assert.equal(
    actual.estimatedDailyUsage,
    WORKED_EXAMPLE.outputs.estimatedDailyUsage
  );
  assert.equal(
    actual.totalEstimatedDiapers,
    WORKED_EXAMPLE.outputs.totalEstimatedDiapers
  );
  assert.equal(
    actual.additionalDiapersRequired,
    WORKED_EXAMPLE.outputs.additionalDiapersRequired
  );
  assert.equal(actual.boxesRequired, WORKED_EXAMPLE.outputs.boxesRequired);
  assert.equal(
    actual.estimatedTotalCost,
    WORKED_EXAMPLE.outputs.estimatedTotalCost
  );
  assert.equal(
    actual.formattedTotalCost,
    WORKED_EXAMPLE.outputs.formattedTotalCost
  );
  assert.equal(actual.primaryLabel, WORKED_EXAMPLE.outputs.primaryLabel);
}
