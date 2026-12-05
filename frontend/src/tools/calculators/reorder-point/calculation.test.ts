import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateReorderPointFromDays,
  formatReorderResult,
  generateReorderPointResult,
} from './calculation';
import { evaluateReorderPoint } from './validation';
import { createEmptyInput } from './types';

describe('fixture (4+3+6)×10 → 130', () => {
  it('exact 130 items', () => {
    const exact = calculateReorderPointFromDays(4, 3, 6, 10);
    assert.equal(exact, 130);
    assert.equal(formatReorderResult(exact), 130);

    const r = generateReorderPointResult({
      basicStockDays: 4,
      safetyStockDays: 3,
      leadTimeDays: 6,
      unitSalesPerDay: 10,
    });
    assert.equal(r.reorderPointItems, 130);
    assert.equal(r.totalCoverageDays, 13);
    assert.equal(r.basicStockUnits, 40);
    assert.equal(r.safetyStockUnits, 30);
    assert.equal(r.leadTimeDemand, 60);
  });

  it('defaults evaluate to 130', () => {
    const { result, errors } = evaluateReorderPoint(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.reorderPointItems, 130);
  });
});

describe('rounding and edges', () => {
  it('ceils fractional ROP', () => {
    // 4.1*10 + 0 + 0 = 41 exact; 12.92 → ceil 13
    assert.equal(formatReorderResult(129.2), 130);
    assert.equal(formatReorderResult(12.01), 13);
  });

  it('decimal daily sales', () => {
    const r = generateReorderPointResult({
      basicStockDays: 2,
      safetyStockDays: 1,
      leadTimeDays: 3,
      unitSalesPerDay: 2.5,
    });
    assert.equal(r.reorderPointExact, 15);
    assert.equal(r.reorderPointItems, 15);
  });

  it('zero safety stock allowed', () => {
    const r = generateReorderPointResult({
      basicStockDays: 5,
      safetyStockDays: 0,
      leadTimeDays: 2,
      unitSalesPerDay: 10,
    });
    assert.equal(r.reorderPointItems, 70);
  });

  it('rejects zero sales', () => {
    const { result, errors } = evaluateReorderPoint({
      basicStockDays: '4',
      safetyStockDays: '3',
      leadTimeDays: '6',
      unitSalesPerDay: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.unitSalesPerDay);
  });
});
