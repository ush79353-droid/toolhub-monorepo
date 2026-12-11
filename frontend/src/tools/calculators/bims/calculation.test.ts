import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bandLabel,
  calculateBims,
  classifyBims,
  formatBimsTotal,
  maximumIntactInput,
  minimumCompletedInput,
  sumBimsPoints,
} from './calculation';
import { validateBimsInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('BIMS scoring (MDS 3.0)', () => {
  it('maximum intact fixture → 15', () => {
    const input = maximumIntactInput();
    assert.equal(sumBimsPoints(input), 15);
    const result = calculateBims(input);
    assert.ok(result);
    assert.equal(result!.total, 15);
    assert.equal(result!.totalDisplay, '15');
    assert.equal(result!.band, 'intact');
    assert.equal(result!.bandLabel, 'Intact cognitive response');
  });

  it('completed all-minimum fixture → 0 severe (not incomplete)', () => {
    const input = minimumCompletedInput();
    assert.equal(sumBimsPoints(input), 0);
    const result = calculateBims(input);
    assert.ok(result);
    assert.equal(result!.totalDisplay, '00');
    assert.equal(result!.band, 'severe');
    assert.equal(classifyBims(0), 'severe');
  });

  it('interpretation band boundaries', () => {
    assert.equal(classifyBims(7), 'severe');
    assert.equal(classifyBims(8), 'moderate');
    assert.equal(classifyBims(12), 'moderate');
    assert.equal(classifyBims(13), 'intact');
    assert.equal(bandLabel('moderate'), 'Moderate impairment');
  });

  it('independent mixed fixture → 10 moderate', () => {
    const result = calculateBims({
      wordsRepeated: 2,
      yearOrientation: 2,
      monthOrientation: 1,
      dayOfWeekOrientation: 1,
      recallSock: 1,
      recallBlue: 2,
      recallBed: 1,
    });
    assert.ok(result);
    assert.equal(result!.total, 10);
    assert.equal(result!.band, 'moderate');
  });

  it('formatBimsTotal pads single digits', () => {
    assert.equal(formatBimsTotal(0), '00');
    assert.equal(formatBimsTotal(7), '07');
    assert.equal(formatBimsTotal(15), '15');
  });
});

describe('BIMS validation', () => {
  it('incomplete interview → no result', () => {
    const v = validateBimsInput({
      ...createDefaultInput(),
      wordsRepeated: 3,
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.form);
  });

  it('complete valid input → result', () => {
    const v = validateBimsInput(maximumIntactInput());
    assert.ok(v.result);
    assert.equal(v.isValid, true);
  });

  it('empty input → no result without form error', () => {
    const v = validateBimsInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.equal(v.errors.form, undefined);
  });
});

{
  const example = calculateBims({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.totalDisplay, WORKED_EXAMPLE.outputs.totalDisplay);
  assert.equal(example.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
  assert.equal(
    example.interpretationSentence,
    WORKED_EXAMPLE.outputs.interpretationSentence,
  );
}
