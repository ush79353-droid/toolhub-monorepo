import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertChildUKToUS,
  convertChildUSToUK,
  convertLengthToMm,
  convertMmToLength,
  convertUKToEU,
  convertUKToUSMen,
  convertUKToUSWomen,
  convertUSMenToUK,
  convertUSWomenToUK,
  koreanFromFootMm,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateUkToUs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('uk-to-us-shoe-size', () => {
  it('UK 8.5 → US Men 9 / Women 10.5 / EU 42', () => {
    assert.equal(convertUKToUSMen(8.5), 9);
    assert.equal(convertUKToUSWomen(8.5), 10.5);
    assert.equal(convertUKToEU(8.5), 42);
    assert.equal(convertUSMenToUK(9), 8.5);
    assert.equal(convertUSWomenToUK(10.5), 8.5);
  });

  it('UK 5 → US Men 5.5 / Women 7', () => {
    assert.equal(convertUKToUSMen(5), 5.5);
    assert.equal(convertUKToUSWomen(5), 7);
  });

  it('UK 11 → US Men 11.5 / Women 13', () => {
    assert.equal(convertUKToUSMen(11), 11.5);
    assert.equal(convertUKToUSWomen(11), 13);
  });

  it('foot length unit conversions', () => {
    assert.equal(convertLengthToMm(270, 'mm'), 270);
    assert.equal(convertLengthToMm(27, 'cm'), 270);
    assert.ok(Math.abs(convertLengthToMm(10, 'in') - 254) < 1e-9);
    assert.equal(convertMmToLength(270, 'cm'), 27);
    assert.ok(Math.abs(convertMmToLength(254, 'in') - 10) < 1e-9);
  });

  it('Korean Mondopoint ≈ foot mm', () => {
    assert.equal(koreanFromFootMm(270), 270);
  });

  it('evaluate default UK 8.5', () => {
    const r = evaluateUkToUs(createEmptyInput());
    assert.equal(r.result?.adult?.uk, 8.5);
    assert.equal(r.result?.adult?.usMen, 9);
    assert.equal(r.result?.adult?.usWomen, 10.5);
    assert.equal(r.result?.adult?.eu, 42);
    assert.equal(r.result?.adult?.jpCm, 27);
    assert.equal(r.result?.footLengthMm, 270);
  });

  it('child UK 11.5 → US child 12', () => {
    assert.equal(convertChildUKToUS(11.5), 12);
    assert.equal(convertChildUSToUK(12), 11.5);
    const r = evaluateUkToUs({
      category: 'child',
      sourceSystem: 'uk-child',
      sourceValue: '11.5',
    });
    assert.equal(r.result?.child?.usChild, 12);
    assert.equal(r.result?.child?.ukChild, 11.5);
  });

  it('rejects empty / out of range', () => {
    const empty = evaluateUkToUs({
      category: 'adult',
      sourceSystem: 'uk',
      sourceValue: '',
    });
    assert.ok(empty.errors.sourceValue);
    assert.equal(empty.result, null);

    const huge = evaluateUkToUs({
      category: 'adult',
      sourceSystem: 'uk',
      sourceValue: '99',
    });
    assert.equal(huge.result, null);
  });

  it('WORKED_EXAMPLE locks SEO scenario', () => {
    const r = evaluateUkToUs(WORKED_EXAMPLE.inputs).result;
    assert.ok(r);
    assert.equal(r.footLengthMm, WORKED_EXAMPLE.outputs.footLengthMm);
    assert.equal(r.adult!.usMen, WORKED_EXAMPLE.outputs.usMen);
    assert.equal(r.adult!.usWomen, WORKED_EXAMPLE.outputs.usWomen);
    assert.equal(r.adult!.uk, WORKED_EXAMPLE.outputs.uk);
    assert.equal(r.adult!.eu, WORKED_EXAMPLE.outputs.eu);
    assert.equal(r.adult!.jpCm, WORKED_EXAMPLE.outputs.jpCm);
  });

  it('US women → UK round-trip', () => {
    const r = evaluateUkToUs({
      category: 'adult',
      sourceSystem: 'us-women',
      sourceValue: '10.5',
    });
    assert.equal(r.result?.adult?.uk, 8.5);
    assert.equal(r.result?.adult?.usMen, 9);
  });
});
