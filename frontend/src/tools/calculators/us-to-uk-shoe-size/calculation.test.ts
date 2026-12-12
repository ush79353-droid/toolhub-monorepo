import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertAUMenToUK,
  convertChildUKToUS,
  convertChildUSToUK,
  convertLengthToMm,
  convertMmToLength,
  convertUKToAUMen,
  convertUKToUSMen,
  convertUKToUSWomen,
  convertUSMenToUK,
  convertUSWomenToUK,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateUsToUk } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('us-to-uk-shoe-size', () => {
  it('US Men 9 → UK 8.5 / Women 10.5', () => {
    assert.equal(convertUSMenToUK(9), 8.5);
    assert.equal(convertUSWomenToUK(10.5), 8.5);
    assert.equal(convertUKToUSMen(8.5), 9);
    assert.equal(convertUKToUSWomen(8.5), 10.5);
  });

  it('US Men 10 → UK 9.5; US Women 10 → UK 8', () => {
    assert.equal(convertUSMenToUK(10), 9.5);
    assert.equal(convertUSWomenToUK(10), 8);
  });

  it('AU men shares UK column', () => {
    assert.equal(convertAUMenToUK(8.5), 8.5);
    assert.equal(convertUKToAUMen(8.5), 8.5);
  });

  it('foot length unit conversions', () => {
    assert.equal(convertLengthToMm(27, 'cm'), 270);
    assert.ok(Math.abs(convertLengthToMm(10, 'in') - 254) < 1e-9);
    assert.equal(convertMmToLength(270, 'cm'), 27);
    assert.ok(Math.abs(convertMmToLength(254, 'in') - 10) < 1e-9);
  });

  it('evaluate default US Men 9', () => {
    const r = evaluateUsToUk(createEmptyInput());
    assert.equal(r.result?.adult?.usMen, 9);
    assert.equal(r.result?.adult?.uk, 8.5);
    assert.equal(r.result?.adult?.usWomen, 10.5);
    assert.equal(r.result?.footLengthMm, 270);
  });

  it('child US 12 → UK 11.5', () => {
    assert.equal(convertChildUSToUK(12), 11.5);
    assert.equal(convertChildUKToUS(11.5), 12);
    const r = evaluateUsToUk({
      category: 'child',
      sourceSystem: 'us-child',
      sourceValue: '12',
    });
    assert.equal(r.result?.child?.ukChild, 11.5);
    assert.equal(r.result?.child?.usChild, 12);
  });

  it('rejects empty / out of range', () => {
    const empty = evaluateUsToUk({
      category: 'adult',
      sourceSystem: 'us-men',
      sourceValue: '',
    });
    assert.ok(empty.errors.sourceValue);
    assert.equal(empty.result, null);

    const huge = evaluateUsToUk({
      category: 'adult',
      sourceSystem: 'uk',
      sourceValue: '99',
    });
    assert.equal(huge.result, null);
  });

  it('foot-cm source syncs UK', () => {
    const r = evaluateUsToUk({
      category: 'adult',
      sourceSystem: 'foot-cm',
      sourceValue: '27',
    });
    assert.equal(r.result?.adult?.uk, 8.5);
    assert.equal(r.result?.adult?.usMen, 9);
  });

  it('WORKED_EXAMPLE', () => {
    const r = evaluateUsToUk({ ...WORKED_EXAMPLE.inputs }).result;
    assert.equal(r?.footLengthMm, WORKED_EXAMPLE.outputs.footLengthMm);
    assert.equal(r?.adult?.usMen, WORKED_EXAMPLE.outputs.usMen);
    assert.equal(r?.adult?.usWomen, WORKED_EXAMPLE.outputs.usWomen);
    assert.equal(r?.adult?.uk, WORKED_EXAMPLE.outputs.uk);
  });
});
