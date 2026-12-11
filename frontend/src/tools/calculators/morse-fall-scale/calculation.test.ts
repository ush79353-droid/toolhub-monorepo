import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  AMBULATORY_AID_POINTS,
  GAIT_POINTS,
  HISTORY_POINTS,
  IV_THERAPY_POINTS,
  MENTAL_STATUS_POINTS,
  MORSE_MAX_TOTAL,
  MORSE_MIN_TOTAL,
  SECONDARY_DIAGNOSIS_POINTS,
  bandLabel,
  calculateMorse,
  classifyMorse,
  maximumRiskFixture,
  sumMorsePoints,
  scoreMorseItems,
  zeroRiskFixture,
} from './calculation';
import { coalesceMorseInput, validateMorseInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Morse Fall Scale scoring', () => {
  it('zero-risk fixture → 0 low', () => {
    const input = zeroRiskFixture();
    const items = scoreMorseItems(input);
    assert.ok(items);
    assert.equal(sumMorsePoints(items!), 0);
    assert.equal(MORSE_MIN_TOTAL, 0);
    const result = calculateMorse(input);
    assert.ok(result);
    assert.equal(result!.total, 0);
    assert.equal(result!.band, 'low');
    assert.equal(result!.bandLabel, 'Low');
    assert.equal(result!.itemScores.length, 6);
  });

  it('maximum fixture → 125 high', () => {
    const input = maximumRiskFixture();
    const items = scoreMorseItems(input);
    assert.ok(items);
    assert.equal(sumMorsePoints(items!), MORSE_MAX_TOTAL);
    assert.equal(MORSE_MAX_TOTAL, 125);
    const result = calculateMorse(input);
    assert.ok(result);
    assert.equal(result!.total, 125);
    assert.equal(result!.band, 'high');
  });

  it('item weights match Morse table', () => {
    assert.equal(HISTORY_POINTS.yes, 25);
    assert.equal(SECONDARY_DIAGNOSIS_POINTS.yes, 15);
    assert.equal(IV_THERAPY_POINTS.yes, 20);
    assert.equal(AMBULATORY_AID_POINTS.none, 0);
    assert.equal(AMBULATORY_AID_POINTS.crutches, 15);
    assert.equal(AMBULATORY_AID_POINTS.furniture, 30);
    assert.equal(GAIT_POINTS.normal, 0);
    assert.equal(GAIT_POINTS.weak, 10);
    assert.equal(GAIT_POINTS.impaired, 20);
    assert.equal(MENTAL_STATUS_POINTS.oriented, 0);
    assert.equal(MENTAL_STATUS_POINTS.overestimates, 15);
  });

  it('risk band boundaries 24/25 and 45/46', () => {
    assert.equal(classifyMorse(0), 'low');
    assert.equal(classifyMorse(24), 'low');
    assert.equal(classifyMorse(25), 'medium');
    assert.equal(classifyMorse(45), 'medium');
    assert.equal(classifyMorse(46), 'high');
    assert.equal(classifyMorse(125), 'high');
    assert.equal(bandLabel('medium'), 'Medium');
  });

  it('out of range totals → null band', () => {
    assert.equal(classifyMorse(-1), null);
    assert.equal(classifyMorse(126), null);
  });

  it('history alone → 25 medium', () => {
    const result = calculateMorse({
      ...zeroRiskFixture(),
      historyOfFalling: true,
    });
    assert.ok(result);
    assert.equal(result!.total, 25);
    assert.equal(result!.band, 'medium');
  });

  it('history + secondary → 40 medium', () => {
    const result = calculateMorse({
      ...zeroRiskFixture(),
      historyOfFalling: true,
      secondaryDiagnosis: true,
    });
    assert.ok(result);
    assert.equal(result!.total, 40);
    assert.equal(result!.band, 'medium');
  });

  it('history + secondary + IV → 60 high', () => {
    const result = calculateMorse({
      ...zeroRiskFixture(),
      historyOfFalling: true,
      secondaryDiagnosis: true,
      intravenousTherapy: true,
    });
    assert.ok(result);
    assert.equal(result!.total, 60);
    assert.equal(result!.band, 'high');
  });
});

describe('Morse validation', () => {
  it('incomplete selections → no result', () => {
    const v = validateMorseInput({
      ...createDefaultInput(),
      historyOfFalling: true,
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.form);
    assert.equal(v.answeredCount, 1);
  });

  it('complete valid input → result', () => {
    const v = validateMorseInput(zeroRiskFixture());
    assert.ok(v.result);
    assert.equal(v.isValid, true);
  });

  it('empty input → no result without form error', () => {
    const v = validateMorseInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.equal(v.errors.form, undefined);
  });

  it('unchecked tick items coalesce to no when choice groups are complete', () => {
    const partial = {
      ...createDefaultInput(),
      ambulatoryAid: 'none' as const,
      gait: 'normal' as const,
      mentalStatus: 'oriented' as const,
    };
    const coalesced = coalesceMorseInput(partial);
    assert.equal(coalesced.historyOfFalling, false);
    const v = validateMorseInput(partial);
    assert.ok(v.result);
    assert.equal(v.result!.total, 0);
  });

  it('checkbox transition yes → no changes score', () => {
    const base = {
      ...zeroRiskFixture(),
      historyOfFalling: true,
    };
    assert.equal(calculateMorse(base)!.total, 25);
    assert.equal(calculateMorse({ ...base, historyOfFalling: false })!.total, 0);
  });

  it('worked example matches engine', () => {
    const example = calculateMorse({ ...WORKED_EXAMPLE.inputs });
    assert.ok(example);
    assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
    assert.equal(example.band, WORKED_EXAMPLE.outputs.band);
    assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
    assert.equal(
      example.interpretationSentence,
      WORKED_EXAMPLE.outputs.interpretationSentence,
    );
  });
});
