import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bandLabel,
  BRADEN_MAX_TOTAL,
  BRADEN_MIN_TOTAL,
  calculateBraden,
  classifyBraden,
  maximumLowRiskFixture,
  minimumHighRiskFixture,
  sumBradenPoints,
} from './calculation';
import { validateBradenInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Braden Scale scoring', () => {
  it('maximum low-risk fixture → 23 average', () => {
    const input = maximumLowRiskFixture();
    assert.equal(sumBradenPoints(input), 23);
    assert.equal(BRADEN_MAX_TOTAL, 23);
    const result = calculateBraden(input);
    assert.ok(result);
    assert.equal(result!.total, 23);
    assert.equal(result!.band, 'average');
    assert.equal(result!.bandLabel, 'Average');
    assert.equal(result!.subscaleScores.length, 6);
  });

  it('minimum fixture → 6 high', () => {
    const input = minimumHighRiskFixture();
    assert.equal(sumBradenPoints(input), 6);
    assert.equal(BRADEN_MIN_TOTAL, 6);
    const result = calculateBraden(input);
    assert.ok(result);
    assert.equal(result!.band, 'high');
  });

  it('risk band boundaries', () => {
    assert.equal(classifyBraden(23), 'average');
    assert.equal(classifyBraden(18), 'average');
    assert.equal(classifyBraden(17), 'mild');
    assert.equal(classifyBraden(16), 'mild');
    assert.equal(classifyBraden(15), 'moderate');
    assert.equal(classifyBraden(13), 'moderate');
    assert.equal(classifyBraden(12), 'high');
    assert.equal(classifyBraden(6), 'high');
    assert.equal(bandLabel('moderate'), 'Moderate');
  });

  it('out of range totals → null band', () => {
    assert.equal(classifyBraden(5), null);
    assert.equal(classifyBraden(24), null);
  });

  it('moderate example → 14', () => {
    const result = calculateBraden({
      sensoryPerception: 2,
      moisture: 2,
      activity: 3,
      mobility: 3,
      nutrition: 2,
      frictionShear: 2,
    });
    assert.ok(result);
    assert.equal(result!.total, 14);
    assert.equal(result!.band, 'moderate');
  });
});

describe('Braden validation', () => {
  it('incomplete selections → no result', () => {
    const v = validateBradenInput({
      ...createDefaultInput(),
      sensoryPerception: 4,
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.form);
  });

  it('complete valid input → result', () => {
    const v = validateBradenInput(maximumLowRiskFixture());
    assert.ok(v.result);
    assert.equal(v.isValid, true);
  });

  it('empty input → no result without form error', () => {
    const v = validateBradenInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.equal(v.errors.form, undefined);
  });
});

// WORKED_EXAMPLE lock
{
  const r = calculateBraden({ ...WORKED_EXAMPLE.inputs });
  assert.ok(r);
  assert.equal(r.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(r.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(r.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
  assert.equal(r.interpretationSentence, WORKED_EXAMPLE.outputs.interpretationSentence);
}
