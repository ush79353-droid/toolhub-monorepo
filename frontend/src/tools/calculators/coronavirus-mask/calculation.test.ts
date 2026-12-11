import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAdditionalMasksToBuy,
  calculateBoxesRequired,
  calculateDisposableMasksNeeded,
  calculateMasksPerActiveDayFromHours,
  calculateReusableMaskInventory,
  calculateActiveUsageDays,
  inclusiveDaysBetween,
  planningAmountToDays,
} from './calculation';
import { createEmptyInput, EXAMPLE_PATCH } from './types';
import { evaluateCoronavirusMask } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('coronavirus-mask', () => {
  it('disposable: 20 active days × 2 masks = 40', () => {
    assert.equal(calculateDisposableMasksNeeded(20, 2), 40);
  });

  it('active days from 30 calendar days × 5/7', () => {
    const d = calculateActiveUsageDays(30, 5);
    assert.ok(Math.abs(d - (30 * 5) / 7) < 1e-12);
  });

  it('hours mode: ceil(8/4) = 2 masks/day', () => {
    assert.equal(calculateMasksPerActiveDayFromHours(8, 4), 2);
  });

  it('inventory: max(0, ceil(needed) − available)', () => {
    assert.equal(calculateAdditionalMasksToBuy(40, 10), 30);
    assert.equal(calculateAdditionalMasksToBuy(5, 10), 0);
  });

  it('boxes: ceil(39/50) = 1 with surplus', () => {
    const b = calculateBoxesRequired(39, 50, 0);
    assert.equal(b.boxesToBuy, 1);
    assert.equal(b.surplusMasks, 11);
  });

  it('planning months use average month length', () => {
    const days = planningAmountToDays(1, 'months');
    assert.ok(Math.abs(days - 365.2425 / 12) < 1e-9);
  });

  it('inclusive date range spans leap day', () => {
    assert.equal(inclusiveDaysBetween('2024-02-28', '2024-03-01'), 3);
  });

  it('reusable inventory includes spare and turnaround', () => {
    const n = calculateReusableMaskInventory({
      people: 1,
      simultaneousPerPerson: 1,
      masksWornPerActiveDay: 1,
      cleaningIntervalDays: 1,
      cleaningTurnaroundDays: 1,
      spareReserve: 1,
    });
    assert.equal(n, 2);
  });

  it('evaluate example: 30d × 5/7 × 2 − 5 inventory', () => {
    const { errors, result } = evaluateCoronavirusMask({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    const expectedUsage = 30 * (5 / 7) * 2;
    assert.equal(result.totalMaskUsage, Math.ceil(expectedUsage - 1e-12));
    assert.equal(
      result.additionalMasksToBuy,
      Math.max(0, result.totalMaskUsage - 5)
    );
    assert.ok(
      Math.abs(result.totalPurchaseCost - result.additionalMasksToBuy * 0.5) <
        1e-9
    );
    assert.equal(result.estimatedWeeklyUsage, 10);
  });

  it('zero usage yields zero buy', () => {
    const { result } = evaluateCoronavirusMask({
      ...createEmptyInput(),
      masksPerActiveDay: '0',
      activeDaysPerWeek: '0',
      existingInventory: '0',
    });
    assert.ok(result);
    assert.equal(result.totalMaskUsage, 0);
    assert.equal(result.additionalMasksToBuy, 0);
  });

  it('rejects days per week > 7', () => {
    const { errors, result } = evaluateCoronavirusMask({
      ...createEmptyInput(),
      activeDaysPerWeek: '8',
    });
    assert.ok(errors.activeDaysPerWeek);
    assert.equal(result, null);
  });

  it('rejects negative price', () => {
    const { errors, result } = evaluateCoronavirusMask({
      ...createEmptyInput(),
      pricePerMask: '-1',
    });
    assert.ok(errors.pricePerMask);
    assert.equal(result, null);
  });

  it('rejects zero planning duration', () => {
    const { errors, result } = evaluateCoronavirusMask({
      ...createEmptyInput(),
      planningAmount: '0',
    });
    assert.ok(errors.planningAmount);
    assert.equal(result, null);
  });

  it('household multiplies disposable need', () => {
    const { result } = evaluateCoronavirusMask({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      householdEnabled: true,
      householdPeople: '3',
      existingInventory: '0',
    });
    assert.ok(result);
    const solo = 30 * (5 / 7) * 2;
    assert.equal(result.totalMaskUsage, Math.ceil(solo * 3 - 1e-12));
    assert.equal(result.householdPeople, 3);
  });

  it('reusable mode returns inventory not burn-rate period total', () => {
    const { errors, result } = evaluateCoronavirusMask({
      ...createEmptyInput(),
      usageModel: 'reusable',
      maskType: 'cloth',
      peopleCount: '2',
      simultaneousMasks: '1',
      masksPerActiveDay: '1',
      cleaningIntervalDays: '1',
      cleaningTurnaroundDays: '1',
      spareReserve: '1',
      existingInventory: '0',
      pricePerMask: '5',
    });
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.usageModel, 'reusable');
    assert.ok(result.reusable);
    assert.equal(result.reusable.inventoryNeeded, 4);
    assert.equal(result.additionalMasksToBuy, 4);
    assert.equal(result.totalPurchaseCost, 20);
  });

  it('bulk boxes with existing box inventory', () => {
    const { result } = evaluateCoronavirusMask({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
      existingInventory: '0',
      bulkEnabled: true,
      masksPerBox: '50',
      pricePerBox: '20',
      existingBoxes: '1',
    });
    assert.ok(result?.boxPlan);
    assert.equal(result!.boxPlan!.boxesToBuy, 0);
  });

  it('worked example matches engine', () => {
    const { result } = evaluateCoronavirusMask({
      ...createEmptyInput(),
      ...EXAMPLE_PATCH,
    });
    assert.ok(result);
    assert.ok(
      Math.abs(result.activeUsageDays - WORKED_EXAMPLE.outputs.activeUsageDays) <
        1e-6
    );
    assert.equal(result.totalMaskUsage, WORKED_EXAMPLE.outputs.totalMaskUsage);
    assert.equal(
      result.additionalMasksToBuy,
      WORKED_EXAMPLE.outputs.additionalMasksToBuy
    );
    assert.equal(
      result.totalPurchaseCost,
      WORKED_EXAMPLE.outputs.totalPurchaseCost
    );
    assert.equal(
      result.estimatedWeeklyUsage,
      WORKED_EXAMPLE.outputs.estimatedWeeklyUsage
    );
    assert.equal(
      result.estimatedAnnualUsage,
      WORKED_EXAMPLE.outputs.estimatedAnnualUsage
    );
  });
});
