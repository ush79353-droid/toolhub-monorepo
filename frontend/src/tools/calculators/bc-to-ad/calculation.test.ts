import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  calculateADToADDifference,
  calculateBCToAD,
  calculateBCToADDifference,
  calculateBCToBCDifference,
  convertAstronomicalToHistorical,
  convertHistoricalYearToAstronomical,
  convertYearsToCenturies,
  convertYearsToMillennia,
  formatHistoricalDifference,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateBCToAD, validateADYear, validateBCYear } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('bc-to-ad', () => {
  it('BC to AD fixtures including missing year zero', () => {
    assert.equal(calculateBCToADDifference(1, 1), 1);
    assert.equal(calculateBCToADDifference(2, 1), 2);
    assert.equal(calculateBCToADDifference(100, 2022), 2121);
    assert.equal(calculateBCToADDifference(500, 500), 999);
    assert.equal(calculateBCToADDifference(1000, 2000), 2999);
    assert.equal(calculateBCToADDifference(44, 2026), 2069);
    assert.equal(calculateBCToADDifference(100, 1), 100);
    assert.equal(calculateBCToADDifference(1, 100), 100);
  });

  it('BC to BC and AD to AD spans', () => {
    assert.equal(calculateBCToBCDifference(500, 300), 200);
    assert.equal(calculateBCToBCDifference(1000, 500), 500);
    assert.equal(calculateBCToBCDifference(100, 1), 99);
    assert.equal(calculateADToADDifference(1500, 2026), 526);
    assert.equal(calculateADToADDifference(1, 100), 99);
    assert.equal(calculateADToADDifference(500, 1000), 500);
  });

  it('unit conversions and formatting', () => {
    assert.equal(convertYearsToCenturies(2121), 21.21);
    assert.equal(convertYearsToMillennia(2121), 2.121);
    assert.equal(formatHistoricalDifference(2121, 'years'), '2,121 years');
    assert.match(formatHistoricalDifference(2121, 'centuries'), /21\.21/);
    assert.match(formatHistoricalDifference(2121, 'millennia'), /2\.121/);
    assert.equal(calculateBCToADDifference(1, 1), 1);
    const zeroish = calculateBCToAD(1, 1, 'years');
    assert.equal(zeroish.totalYears, 1);
  });

  it('astronomical round-trip (no year 0 in historical labels)', () => {
    assert.equal(convertHistoricalYearToAstronomical(1, 'BC'), 0);
    assert.equal(convertHistoricalYearToAstronomical(2, 'BC'), -1);
    assert.equal(convertHistoricalYearToAstronomical(1, 'AD'), 1);
    assert.deepEqual(convertAstronomicalToHistorical(0), {
      year: 1,
      era: 'BC',
    });
    assert.deepEqual(convertAstronomicalToHistorical(1), {
      year: 1,
      era: 'AD',
    });
    const span =
      convertHistoricalYearToAstronomical(2022, 'AD') -
      convertHistoricalYearToAstronomical(100, 'BC');
    assert.equal(span, 2121);
  });

  it('validation rejects empty, zero, decimal, negative, huge', () => {
    assert.equal(validateBCYear('').error != null, true);
    assert.equal(validateADYear('').error != null, true);
    assert.equal(validateBCYear('0').error != null, true);
    assert.equal(validateADYear('-5').error != null, true);
    assert.equal(validateBCYear('1.5').error != null, true);
    assert.equal(validateADYear('abc').error != null, true);
    assert.equal(validateBCYear('1000000').error != null, true);

    const blank = evaluateBCToAD(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.bcYear);
    assert.ok(blank.errors.adYear);

    const ok = evaluateBCToAD(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.totalYears, 2121);
    assert.equal(ok.result!.formattedResult, '2,121 years');
  });

  it('unit switch updates formatted primary result', () => {
    const centuries = evaluateBCToAD({
      ...createEmptyInput(),
      outputUnit: 'centuries',
    });
    assert.ok(centuries.result);
    assert.match(centuries.result!.formattedResult, /centuries/);
    assert.equal(centuries.result!.centuries, 21.21);
  });
});

const worked = calculateBCToAD(
  WORKED_EXAMPLE.inputs.bcYear,
  WORKED_EXAMPLE.inputs.adYear,
  WORKED_EXAMPLE.inputs.outputUnit,
);
assert.equal(worked.totalYears, WORKED_EXAMPLE.outputs.totalYears);
assert.ok(Math.abs(worked.centuries - WORKED_EXAMPLE.outputs.centuries) < 1e-6);
assert.ok(Math.abs(worked.millennia - WORKED_EXAMPLE.outputs.millennia) < 1e-6);
assert.equal(worked.formattedResult, WORKED_EXAMPLE.outputs.formattedResult);
