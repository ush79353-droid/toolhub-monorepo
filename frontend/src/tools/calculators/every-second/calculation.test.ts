import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCurrentEstimate,
  calculateMonthlyRate,
  calculateRatePerSecond,
  formatStatisticValue,
  getElapsedSeconds,
  getStatisticsSnapshot,
} from './calculation';
import { countActiveStatistics, getActiveCategories } from './data';
import { MEAN_GREGORIAN_YEAR_SECONDS, type EverySecondStatistic } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function flowStat(
  baseValue: number,
  periodSeconds: number
): EverySecondStatistic {
  return {
    id: 't',
    category: 'people',
    label: 't',
    baseValue,
    baseUnit: 'x/year',
    periodSeconds,
    projection: 'session-flow',
    format: 'number',
    precision: 4,
    source: 'test',
    referenceYear: 2024,
    methodology: 'test',
    confidence: 'modeled',
    isActive: true,
  };
}

describe('every-second', () => {
  it('converts annual to per-second', () => {
    const rate = calculateRatePerSecond(
      flowStat(MEAN_GREGORIAN_YEAR_SECONDS, MEAN_GREGORIAN_YEAR_SECONDS)
    );
    assert.ok(Math.abs(rate - 1) < 1e-12);
  });

  it('monthly rate helper', () => {
    const perSec = calculateMonthlyRate(12_000, 30);
    // 1000 / month / (30*86400)
    assert.ok(Math.abs(perSec - 1000 / (30 * 86400)) < 1e-12);
  });

  it('handles zero and negative rates', () => {
    assert.equal(calculateRatePerSecond(flowStat(0, 100)), 0);
    assert.ok(calculateRatePerSecond(flowStat(-100, 50)) < 0);
  });

  it('session flow and stock projections', () => {
    const flow = flowStat(100, 10); // 10/s
    assert.equal(calculateCurrentEstimate(flow, 5), 50);

    const stock: EverySecondStatistic = {
      ...flowStat(1000, 1),
      projection: 'stock',
      growthValue: 100,
      growthPeriodSeconds: 10,
    };
    assert.equal(calculateCurrentEstimate(stock, 5), 1000 + 50);
  });

  it('constant rate ignores elapsed', () => {
    const c: EverySecondStatistic = {
      ...flowStat(29.78, 1),
      projection: 'constant-rate',
      baseUnit: 'km/s',
    };
    assert.equal(calculateCurrentEstimate(c, 0), 29.78);
    assert.equal(calculateCurrentEstimate(c, 100), 29.78);
  });

  it('formats large and currency values', () => {
    assert.match(formatStatisticValue(2.5e12, 'compact', 2), /T$/);
    assert.match(formatStatisticValue(1.5e9, 'currency-usd', 0), /\$/);
    assert.equal(formatStatisticValue(Number.NaN, 'number', 2), '—');
  });

  it('elapsed seconds and snapshot sync', () => {
    assert.equal(getElapsedSeconds(1000, 3500), 2.5);
    const snap = getStatisticsSnapshot(0, 10_000);
    assert.equal(snap.elapsedSeconds, 10);
    assert.ok(snap.rows.length >= 20);
    assert.equal(snap.rows.length, countActiveStatistics());
  });

  it('seven categories present', () => {
    const cats = getActiveCategories();
    assert.equal(cats.length, 7);
    assert.deepEqual(
      cats.map((c) => c.id),
      [
        'people',
        'life-death',
        'internet',
        'economy',
        'money',
        'earth-universe',
        'nature',
      ]
    );
  });

  it('no cumulative drift — recompute from baseline', () => {
    const stat = flowStat(MEAN_GREGORIAN_YEAR_SECONDS, MEAN_GREGORIAN_YEAR_SECONDS);
    const a = calculateCurrentEstimate(stat, 100);
    const b = calculateCurrentEstimate(stat, 100);
    assert.equal(a, b);
    assert.ok(Math.abs(a - 100) < 1e-9);
  });
});

{
  const stat = flowStat(
    WORKED_EXAMPLE.inputs.baseValue,
    WORKED_EXAMPLE.inputs.periodSeconds,
  );
  assert.equal(stat.projection, WORKED_EXAMPLE.inputs.projection);
  assert.ok(
    Math.abs(
      calculateRatePerSecond(stat) - WORKED_EXAMPLE.outputs.ratePerSecond,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      calculateCurrentEstimate(stat, WORKED_EXAMPLE.inputs.elapsedSeconds) -
        WORKED_EXAMPLE.outputs.currentEstimate,
    ) < 1e-6,
  );
}
