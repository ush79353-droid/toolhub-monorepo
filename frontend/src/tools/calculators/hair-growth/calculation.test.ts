import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateEstimatedTargetDate,
  calculateFinalHairLength,
  calculateHairGrowth,
  calculateHaircutCount,
  calculateNetHairGrowth,
  calculateRemainingGrowth,
  calculateTimeToTargetDays,
  convertLength,
  normalizeGrowthRateCmPerDay,
  timeToDays,
  toCm,
} from './calculation';
import {
  CM_PER_INCH,
  DAYS_PER_AVG_MONTH,
  createEmptyInput,
  EXAMPLE_PATCH,
} from './types';
import { evaluateHairGrowth } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('hair-growth', () => {
  it('1 cm/month × 6 months = 6 cm growth', () => {
    const rate = normalizeGrowthRateCmPerDay(1, 'cm/month');
    const days = timeToDays(6, 'month');
    assert.ok(Math.abs(calculateHairGrowth(rate, days) - 6) < 1e-9);
  });

  it('final length: 10 + 6 = 16 cm', () => {
    assert.equal(calculateFinalHairLength(10, 6), 16);
  });

  it('remaining growth and time to target', () => {
    assert.equal(calculateRemainingGrowth(10, 25), 15);
    const rate = normalizeGrowthRateCmPerDay(1, 'cm/month');
    const days = calculateTimeToTargetDays(15, rate);
    assert.ok(days != null);
    assert.ok(Math.abs(days - 15 * DAYS_PER_AVG_MONTH) < 1e-9);
  });

  it('length conversions', () => {
    assert.equal(toCm(10, 'mm'), 1);
    assert.equal(toCm(1, 'm'), 100);
    assert.ok(Math.abs(toCm(1, 'in') - CM_PER_INCH) < 1e-12);
    assert.ok(Math.abs(convertLength(1, 'ft', 'in') - 12) < 1e-12);
  });

  it('rate unit: 10 mm/month ≈ 1 cm/month', () => {
    const a = normalizeGrowthRateCmPerDay(10, 'mm/month');
    const b = normalizeGrowthRateCmPerDay(1, 'cm/month');
    assert.ok(Math.abs(a - b) < 1e-12);
  });

  it('zero duration → zero growth', () => {
    const rate = normalizeGrowthRateCmPerDay(1, 'cm/month');
    assert.equal(calculateHairGrowth(rate, 0), 0);
  });

  it('target already reached → zero time', () => {
    assert.equal(calculateTimeToTargetDays(0, 0.01), 0);
    assert.equal(calculateTimeToTargetDays(-2, 0.01), 0);
  });

  it('leap-year target date from start', () => {
    const rate = normalizeGrowthRateCmPerDay(1, 'cm/month');
    const days = calculateTimeToTargetDays(1, rate)!;
    // ~1 avg month from Feb 1 2024
    const date = calculateEstimatedTargetDate('2024-02-01', days);
    assert.ok(date);
    assert.match(date!, /^\d{4}-\d{2}-\d{2}$/);
  });

  it('haircut net growth', () => {
    assert.equal(calculateHaircutCount(180, 60), 3);
    assert.equal(calculateNetHairGrowth(6, 2, 1), 4);
  });

  it('evaluate example: 6 cm growth, 16 cm final, 15 cm remaining', () => {
    const { errors, result } = evaluateHairGrowth({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.ok(Math.abs(result.estimatedGrowthCm - 6) < 1e-9);
    assert.ok(Math.abs(result.estimatedFinalLengthCm - 16) < 1e-9);
    assert.ok(result.remainingGrowthCm != null);
    assert.ok(Math.abs(result.remainingGrowthCm! - 15) < 1e-9);
    assert.ok(result.estimatedTimeToTargetMonths != null);
    assert.ok(Math.abs(result.estimatedTimeToTargetMonths! - 15) < 1e-9);
    assert.equal(result.timeline.length, 8);
    assert.equal(result.timeline[0]!.estimatedLengthCm, 10);
  });

  it('rejects zero growth rate', () => {
    const { errors, result } = evaluateHairGrowth({
      ...createEmptyInput(),
      growthRate: '0',
    });
    assert.ok(errors.growthRate);
    assert.equal(result, null);
  });

  it('rejects negative length', () => {
    const { errors, result } = evaluateHairGrowth({
      ...createEmptyInput(),
      currentLength: '-1',
    });
    assert.ok(errors.currentLength);
    assert.equal(result, null);
  });

  it('target shorter than current marks already reached', () => {
    const { result } = evaluateHairGrowth({
      ...createEmptyInput(),
      currentLength: '30',
      targetLength: '20',
      startDate: '2024-01-01',
    });
    assert.ok(result);
    assert.equal(result.targetAlreadyReached, true);
    assert.equal(result.estimatedTimeToTargetDays, 0);
    assert.equal(result.estimatedTargetDate, '2024-01-01');
  });

  it('haircut planning subtracts removals', () => {
    const { result } = evaluateHairGrowth({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      haircutEnabled: true,
      haircutInterval: '1',
      haircutIntervalUnit: 'month',
      lengthRemovedPerCut: '0.5',
      haircutLengthUnit: 'cm',
    });
    assert.ok(result);
    assert.equal(result.haircutCount, 6);
    assert.ok(result.netGrowthAfterHaircutsCm != null);
    assert.ok(Math.abs(result.netGrowthAfterHaircutsCm! - 3) < 1e-9);
  });

  it('worked example matches engine', () => {
    const rate = normalizeGrowthRateCmPerDay(
      WORKED_EXAMPLE.inputs.growthRate,
      WORKED_EXAMPLE.inputs.rateUnit,
    );
    const days = timeToDays(
      WORKED_EXAMPLE.inputs.duration,
      WORKED_EXAMPLE.inputs.durationUnit,
    );
    assert.ok(Math.abs(rate - WORKED_EXAMPLE.outputs.rateCmPerDay) < 1e-6);
    assert.ok(Math.abs(days - WORKED_EXAMPLE.outputs.days) < 1e-6);
    const growthCm = calculateHairGrowth(rate, days);
    assert.equal(growthCm, WORKED_EXAMPLE.outputs.growthCm);
  });
});
