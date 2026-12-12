import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePhq2,
  isPhq2ScreenPositive,
  PHQ2_POSITIVE_SCREEN_THRESHOLD,
  referenceStatsForTotal,
  sumPhq2Score,
} from './calculation';
import { validatePhq2Input } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('PHQ-2 scoring', () => {
  it('sums both items 0–3 → total 0–6', () => {
    assert.equal(
      sumPhq2Score({ littleInterest: 0, feelingDown: 0 }),
      0,
    );
    assert.equal(
      sumPhq2Score({ littleInterest: 3, feelingDown: 3 }),
      6,
    );
    assert.equal(
      sumPhq2Score({ littleInterest: 1, feelingDown: 2 }),
      3,
    );
  });

  it('positive screen threshold is ≥3 (Kroenke 2003)', () => {
    assert.equal(PHQ2_POSITIVE_SCREEN_THRESHOLD, 3);
    assert.equal(isPhq2ScreenPositive(2), false);
    assert.equal(isPhq2ScreenPositive(3), true);
    assert.equal(isPhq2ScreenPositive(6), true);
  });

  it('score 1 reference stats match Kroenke 2003 task table', () => {
    const stats = referenceStatsForTotal(1);
    assert.ok(stats);
    assert.equal(stats!.mddPositivePredictiveValuePercent, 15.4);
    assert.equal(stats!.mddLikelihoodRatio, 0.3);
    assert.equal(stats!.anyDisorderPositivePredictiveValuePercent, 36.9);
    assert.equal(stats!.anyDisorderLikelihoodRatio, 0.6);
  });

  it('score 6 reference stats', () => {
    const stats = referenceStatsForTotal(6);
    assert.ok(stats);
    assert.equal(stats!.mddPositivePredictiveValuePercent, 78.6);
    assert.equal(stats!.mddLikelihoodRatio, 48.2);
  });

  it('score 0 has no reference PPV/LR row', () => {
    assert.equal(referenceStatsForTotal(0), null);
  });

  it('complete minimum → negative screen, no reference stats', () => {
    const result = calculatePhq2({ littleInterest: 0, feelingDown: 0 });
    assert.ok(result);
    assert.equal(result!.total, 0);
    assert.equal(result!.screenPositive, false);
    assert.equal(result!.referenceStats, null);
  });

  it('complete 3+3 → positive screen with score 6 stats', () => {
    const result = calculatePhq2({ littleInterest: 3, feelingDown: 3 });
    assert.ok(result);
    assert.equal(result!.total, 6);
    assert.equal(result!.screenPositive, true);
    assert.equal(
      result!.referenceStats!.anyDisorderPositivePredictiveValuePercent,
      92.9,
    );
  });

  it('validation requires both items; default is empty', () => {
    const empty = validatePhq2Input(createDefaultInput());
    assert.equal(empty.result, null);
    assert.equal(empty.answeredCount, 0);
    assert.equal(empty.errors.form, undefined);

    const partial = validatePhq2Input({
      littleInterest: 1,
      feelingDown: null,
    });
    assert.equal(partial.result, null);
    assert.ok(partial.errors.form);
  });
});

{
  const example = calculatePhq2(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.formattedTotal, WORKED_EXAMPLE.outputs.formattedTotal);
  assert.equal(example.screenPositive, WORKED_EXAMPLE.outputs.screenPositive);
  assert.equal(example.screenLabel, WORKED_EXAMPLE.outputs.screenLabel);
}
