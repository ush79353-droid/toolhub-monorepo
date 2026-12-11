import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateGad7,
  GAD7_POSITIVE_SCREEN_THRESHOLD,
  isGad7ScreenPositive,
  severityBandForTotal,
  severityLabel,
  sumGad7Score,
} from './calculation';
import { validateGad7Input } from './validation';
import { createDefaultInput, type Gad7Input } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function fullInput(score: 0 | 1 | 2 | 3): Gad7Input {
  return {
    nervousAnxious: score,
    cannotStopWorrying: score,
    worryTooMuch: score,
    troubleRelaxing: score,
    restless: score,
    irritable: score,
    fearAwful: score,
  };
}

describe('GAD-7 scoring', () => {
  it('sums seven items 0–3 → total 0–21', () => {
    assert.equal(sumGad7Score(fullInput(0)), 0);
    assert.equal(sumGad7Score(fullInput(3)), 21);
    assert.equal(
      sumGad7Score({
        ...fullInput(0),
        nervousAnxious: 2,
        cannotStopWorrying: 1,
      }),
      3,
    );
  });

  it('severity bands match Spitzer 2006 cut points 5/10/15', () => {
    assert.equal(severityBandForTotal(0), 'minimal');
    assert.equal(severityBandForTotal(4), 'minimal');
    assert.equal(severityBandForTotal(5), 'mild');
    assert.equal(severityBandForTotal(9), 'mild');
    assert.equal(severityBandForTotal(10), 'moderate');
    assert.equal(severityBandForTotal(14), 'moderate');
    assert.equal(severityBandForTotal(15), 'severe');
    assert.equal(severityBandForTotal(21), 'severe');
  });

  it('severity labels include band ranges', () => {
    assert.equal(severityLabel('minimal'), 'Minimal anxiety (0–4)');
    assert.equal(severityLabel('severe'), 'Severe anxiety (15–21)');
  });

  it('positive screen threshold is ≥10 (Spitzer 2006)', () => {
    assert.equal(GAD7_POSITIVE_SCREEN_THRESHOLD, 10);
    assert.equal(isGad7ScreenPositive(9), false);
    assert.equal(isGad7ScreenPositive(10), true);
    assert.equal(isGad7ScreenPositive(21), true);
  });

  it('all zeros → minimal, negative screen', () => {
    const result = calculateGad7(fullInput(0));
    assert.ok(result);
    assert.equal(result!.total, 0);
    assert.equal(result!.severityBand, 'minimal');
    assert.equal(result!.screenPositive, false);
  });

  it('all threes → severe, positive screen', () => {
    const result = calculateGad7(fullInput(3));
    assert.ok(result);
    assert.equal(result!.total, 21);
    assert.equal(result!.severityBand, 'severe');
    assert.equal(result!.screenPositive, true);
  });

  it('total 10 → moderate band and positive screen', () => {
    const result = calculateGad7({
      nervousAnxious: 2,
      cannotStopWorrying: 2,
      worryTooMuch: 2,
      troubleRelaxing: 1,
      restless: 1,
      irritable: 1,
      fearAwful: 1,
    });
    assert.ok(result);
    assert.equal(result!.total, 10);
    assert.equal(result!.severityBand, 'moderate');
    assert.equal(result!.screenPositive, true);
  });

  it('returns null when any item is unanswered', () => {
    assert.equal(calculateGad7(createDefaultInput()), null);
    assert.equal(
      calculateGad7({ ...fullInput(1), irritable: null }),
      null,
    );
  });

  it('validation requires all seven items; default is empty', () => {
    const empty = validateGad7Input(createDefaultInput());
    assert.equal(empty.result, null);
    assert.equal(empty.answeredCount, 0);
    assert.equal(empty.errors.form, undefined);

    const partial = validateGad7Input({
      ...fullInput(1),
      fearAwful: null,
    });
    assert.equal(partial.result, null);
    assert.ok(partial.errors.form);
    assert.equal(partial.answeredCount, 6);
  });
});

{
  const example = calculateGad7(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.formattedTotal, WORKED_EXAMPLE.outputs.formattedTotal);
  assert.equal(example.severityBand, WORKED_EXAMPLE.outputs.severityBand);
  assert.equal(example.severityLabel, WORKED_EXAMPLE.outputs.severityLabel);
  assert.equal(example.screenPositive, WORKED_EXAMPLE.outputs.screenPositive);
  assert.equal(example.screenLabel, WORKED_EXAMPLE.outputs.screenLabel);
}
