import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTimeTotal,
  convertFromBaseUnit,
  convertToBaseUnit,
  formatTimeResult,
} from './calculation';
import {
  createEmptyInput,
  maybeGrowEntries,
  resizeEntries,
} from './types';
import { evaluateAddMinutes } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('add-minutes', () => {
  it('42 + 16 = 58 minutes', () => {
    const r = calculateTimeTotal(
      [
        { value: 42, unit: 'minutes', sign: 1 },
        { value: 16, unit: 'minutes', sign: 1 },
      ],
      'minutes'
    );
    assert.equal(r.totalValue, 58);
    assert.equal(r.formattedResult, '58 minutes');
  });

  it('45 + 45 = 90 minutes', () => {
    const r = calculateTimeTotal(
      [
        { value: 45, unit: 'minutes', sign: 1 },
        { value: 45, unit: 'minutes', sign: 1 },
      ],
      'minutes'
    );
    assert.equal(r.totalValue, 90);
  });

  it('60 + 60 = 120 minutes = 2 hours', () => {
    const r = calculateTimeTotal(
      [
        { value: 60, unit: 'minutes', sign: 1 },
        { value: 60, unit: 'minutes', sign: 1 },
      ],
      'hours'
    );
    assert.equal(r.totalValue, 2);
    assert.equal(r.formattedResult, '2 hours');
  });

  it('50 − 15 = 35 minutes', () => {
    const r = calculateTimeTotal(
      [
        { value: 50, unit: 'minutes', sign: 1 },
        { value: 15, unit: 'minutes', sign: -1 },
      ],
      'minutes'
    );
    assert.equal(r.totalValue, 35);
  });

  it('30 − 45 = −15 minutes', () => {
    const r = calculateTimeTotal(
      [
        { value: 30, unit: 'minutes', sign: 1 },
        { value: 45, unit: 'minutes', sign: -1 },
      ],
      'minutes'
    );
    assert.equal(r.totalValue, -15);
    assert.equal(r.isNegative, true);
    assert.equal(r.formattedResult, '−15 minutes');
  });

  it('1 hour + 30 minutes = 90 minutes', () => {
    const r = calculateTimeTotal(
      [
        { value: 1, unit: 'hours', sign: 1 },
        { value: 30, unit: 'minutes', sign: 1 },
      ],
      'minutes'
    );
    assert.equal(r.totalValue, 90);
  });

  it('unit conversions', () => {
    assert.equal(convertToBaseUnit(1, 'hours'), 3600);
    assert.equal(convertToBaseUnit(1, 'days'), 86_400);
    assert.equal(convertFromBaseUnit(7200, 'minutes'), 120);
    assert.equal(convertFromBaseUnit(90 * 60, 'hours'), 1.5);
  });

  it('cinema example 12+15+20 = 47', () => {
    const r = calculateTimeTotal(
      [
        { value: 12, unit: 'minutes', sign: 1 },
        { value: 15, unit: 'minutes', sign: 1 },
        { value: 20, unit: 'minutes', sign: 1 },
      ],
      'minutes'
    );
    assert.equal(r.totalValue, 47);
  });

  it('no negative zero', () => {
    const r = calculateTimeTotal(
      [
        { value: 10, unit: 'minutes', sign: 1 },
        { value: 10, unit: 'minutes', sign: -1 },
      ],
      'minutes'
    );
    assert.equal(r.totalSeconds, 0);
    assert.equal(r.formattedResult, '0 minutes');
    assert.equal(Object.is(r.totalValue, -0), false);
  });

  it('maybeGrowEntries adds a row when last is filled', () => {
    const base = createEmptyInput().entries;
    base[1]!.value = '16';
    const grown = maybeGrowEntries(base);
    assert.equal(grown.length, 3);
    assert.equal(grown[1]!.value, '16');
    assert.equal(grown[2]!.value, '');
  });

  it('maybeGrowEntries caps at 20', () => {
    let entries = createEmptyInput().entries;
    entries = resizeEntries(entries, 20);
    entries[19]!.value = '1';
    const grown = maybeGrowEntries(entries);
    assert.equal(grown.length, 20);
  });

  it('evaluate 42+16', () => {
    const input = createEmptyInput();
    input.entries[0]!.value = '42';
    input.entries[1]!.value = '16';
    const { result, errors } = evaluateAddMinutes(input);
    assert.deepEqual(errors, {});
    assert.equal(result!.totalValue, 58);
  });

  it('evaluate rejects invalid text', () => {
    const input = createEmptyInput();
    input.entries[0]!.value = 'abc';
    const { result, errors } = evaluateAddMinutes(input);
    assert.equal(result, null);
    assert.ok(Object.keys(errors).length > 0);
  });

  it('formatTimeResult', () => {
    assert.equal(formatTimeResult(58, 'minutes'), '58 minutes');
    assert.equal(formatTimeResult(-15, 'minutes'), '−15 minutes');
    assert.equal(formatTimeResult(1.5, 'hours'), '1.5 hours');
  });

});

{
  const example = calculateTimeTotal(
    WORKED_EXAMPLE.inputs.entries,
    WORKED_EXAMPLE.inputs.resultUnit,
  );
  assert.equal(example.totalSeconds, WORKED_EXAMPLE.outputs.totalSeconds);
  assert.equal(example.totalValue, WORKED_EXAMPLE.outputs.totalValue);
  assert.equal(example.formattedResult, WORKED_EXAMPLE.outputs.formattedResult);
}
