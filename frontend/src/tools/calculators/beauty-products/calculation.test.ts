import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCompleteApplications,
  calculateCostPerApplication,
  calculateProductLifespanDays,
  calculateTheoreticalApplications,
  calculateUsableQuantity,
  compareBeautyProducts,
  computeSide,
  toCanonical,
  unitsCompatible,
} from './calculation';
import { createEmptyInput, EXAMPLE_PATCH, ML_PER_US_FL_OZ } from './types';
import { evaluateBeautyProducts } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('beauty-products', () => {
  it('usable product: 10 mL × 90% = 9 mL', () => {
    assert.equal(calculateUsableQuantity(10, 90), 9);
  });

  it('theoretical applications: 9 / 0.1 = 90', () => {
    assert.equal(calculateTheoreticalApplications(9, 0.1), 90);
  });

  it('complete applications floors fractional leftover', () => {
    assert.equal(calculateCompleteApplications(90.7), 90);
    assert.equal(calculateCompleteApplications(0.4), 0);
  });

  it('cost per application: 15 / 90 ≈ 0.1667', () => {
    const c = calculateCostPerApplication(15, 90);
    assert.ok(c != null);
    assert.ok(Math.abs(c - 15 / 90) < 1e-12);
  });

  it('lifespan: 90 apps / 1 per calendar day = 90 days', () => {
    assert.equal(calculateProductLifespanDays(90, 1), 90);
  });

  it('weekday schedule: 1 app × 5/7 ≈ 0.714 apps/day → longer lifespan', () => {
    const side = computeSide({
      quantity: 10,
      quantityUnit: 'mL',
      usablePercent: 90,
      price: 15,
      quantityPerAppCanonical: 0.1,
      appsPerUsageDay: 1,
      usageDaysPerWeek: 5,
      startDate: '2024-01-01',
    });
    assert.ok(side.estimatedCalendarLifespanDays != null);
    assert.ok(
      Math.abs(side.estimatedCalendarLifespanDays - 90 / (5 / 7)) < 1e-9
    );
  });

  it('unit conversion: 1 US fl oz → mL', () => {
    assert.equal(toCanonical(1, 'fl_oz'), ML_PER_US_FL_OZ);
  });

  it('mass and volume units are incompatible', () => {
    assert.equal(unitsCompatible('mL', 'g'), false);
    assert.equal(unitsCompatible('g', 'oz'), true);
  });

  it('zero usage days → null lifespan', () => {
    const side = computeSide({
      quantity: 10,
      quantityUnit: 'mL',
      usablePercent: 100,
      price: 10,
      quantityPerAppCanonical: 0.1,
      appsPerUsageDay: 1,
      usageDaysPerWeek: 0,
      startDate: '2024-01-01',
    });
    assert.equal(side.appsPerCalendarDay, 0);
    assert.equal(side.estimatedCalendarLifespanDays, null);
  });

  it('zero usable % → zero applications', () => {
    assert.equal(calculateTheoreticalApplications(0, 0.1), 0);
    assert.equal(calculateCompleteApplications(0), 0);
  });

  it('leap-year run-out date uses calendar-safe add', () => {
    const side = computeSide({
      quantity: 29,
      quantityUnit: 'mL',
      usablePercent: 100,
      price: 10,
      quantityPerAppCanonical: 1,
      appsPerUsageDay: 1,
      usageDaysPerWeek: 7,
      startDate: '2024-02-01',
    });
    // 29 apps → 29 whole days from Feb 1 2024 → Mar 1 2024
    assert.equal(side.completeApplications, 29);
    assert.equal(side.estimatedRunOutDate, '2024-03-01');
    assert.equal(side.estimatedReplacementDate, '2024-03-02');
  });

  it('evaluate mascara example: 90 apps, ~$0.17/app', () => {
    const { errors, result } = evaluateBeautyProducts({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      startDate: '2024-01-01',
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.primary.usableQuantity, 9);
    assert.equal(result.primary.theoreticalApplications, 90);
    assert.equal(result.primary.completeApplications, 90);
    assert.ok(result.primary.costPerApplication !== null);
    assert.ok(
      Math.abs((result.primary.costPerApplication as number) - 15 / 90) < 1e-12
    );
    assert.equal(result.primary.estimatedCalendarLifespanDays, 90);
    assert.equal(result.primary.estimatedRunOutDate, '2024-03-31');
    assert.ok(Math.abs(result.primary.weeklyCost - (15 / 90) * 7) < 1e-12);
    assert.ok(
      Math.abs(result.primary.annualCost - (15 / 90) * 7 * 52) < 1e-9
    );
  });

  it('rejects mass/volume mismatch', () => {
    const { errors, result } = evaluateBeautyProducts({
      ...createEmptyInput(),
      quantityUnit: 'mL',
      appUnit: 'g',
    });
    assert.ok(errors.units);
    assert.equal(result, null);
  });

  it('rejects zero per-application amount', () => {
    const { errors, result } = evaluateBeautyProducts({
      ...createEmptyInput(),
      quantityPerApp: '0',
    });
    assert.ok(errors.quantityPerApp);
    assert.equal(result, null);
  });

  it('product comparison ranks lower cost/app', () => {
    const a = computeSide({
      quantity: 10,
      quantityUnit: 'mL',
      usablePercent: 90,
      price: 15,
      quantityPerAppCanonical: 0.1,
      appsPerUsageDay: 1,
      usageDaysPerWeek: 7,
      startDate: '2024-01-01',
    });
    const b = computeSide({
      quantity: 12,
      quantityUnit: 'mL',
      usablePercent: 100,
      price: 16.8,
      quantityPerAppCanonical: 0.1,
      appsPerUsageDay: 1,
      usageDaysPerWeek: 7,
      startDate: '2024-01-01',
    });
    // A: 90 apps @ 15 → 0.1667; B: 120 apps @ 16.8 → 0.14
    const ranked = compareBeautyProducts(a, b);
    assert.equal(ranked.cheaper, 'B');
  });

  it('shelf life earlier than consumption is reported', () => {
    const { result } = evaluateBeautyProducts({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      startDate: '2024-01-01',
      openingDate: '2024-01-01',
      paoMonths: '1',
      expirationDate: '',
    });
    assert.ok(result);
    assert.equal(result.shelfLimitDate, '2024-02-01');
    assert.equal(result.earlierConstraintDate, '2024-02-01');
    assert.ok(
      result.earlierConstraintLabel?.toLowerCase().includes('shelf')
    );
  });

  it('100% usable and zero price still yields apps with $0 cost', () => {
    const { result } = evaluateBeautyProducts({
      ...createEmptyInput(),
      usablePercent: '100',
      price: '0',
      quantity: '10',
      quantityPerApp: '0.1',
    });
    assert.ok(result);
    assert.equal(result.primary.theoreticalApplications, 100);
    assert.equal(result.primary.costPerApplication, 0);
  });

  it('worked example locks', () => {
    const side = computeSide({ ...WORKED_EXAMPLE.inputs });
    assert.equal(side.usableQuantity, WORKED_EXAMPLE.outputs.usableQuantity);
    assert.equal(
      side.theoreticalApplications,
      WORKED_EXAMPLE.outputs.theoreticalApplications,
    );
    assert.equal(
      side.completeApplications,
      WORKED_EXAMPLE.outputs.completeApplications,
    );
    assert.equal(
      side.estimatedCalendarLifespanDays,
      WORKED_EXAMPLE.outputs.estimatedCalendarLifespanDays,
    );
    assert.ok(
      Math.abs(
        (side.costPerApplication as number) -
          WORKED_EXAMPLE.outputs.costPerApplication,
      ) < 1e-6,
    );
    assert.equal(
      side.estimatedRunOutDate,
      WORKED_EXAMPLE.outputs.estimatedRunOutDate,
    );
  });
});
