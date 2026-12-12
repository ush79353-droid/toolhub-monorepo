import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertChildEUToUS,
  convertChildUSToEU,
  convertEUToUSMen,
  convertEUToUSWomen,
  convertLengthToMm,
  convertMmToLength,
  convertUSMenToEU,
  convertUSWomenToEU,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateUsToEu } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('us-to-eu-shoe-size', () => {
  it('US Men 9 → EU 42 / Women 10.5', () => {
    assert.equal(convertUSMenToEU(9), 42);
    assert.equal(convertUSWomenToEU(10.5), 42);
    assert.equal(convertEUToUSMen(42), 9);
    assert.equal(convertEUToUSWomen(42), 10.5);
  });

  it('US Men 12 → EU 46', () => {
    assert.equal(convertUSMenToEU(12), 46);
    assert.equal(convertUSWomenToEU(12), 44);
  });

  it('US Women 7.5 → EU 38', () => {
    assert.equal(convertUSWomenToEU(7.5), 38);
    assert.equal(convertEUToUSWomen(38), 7.5);
  });

  it('EU 37 → US Men 5.5 / Women 7', () => {
    assert.equal(convertEUToUSMen(37), 5.5);
    assert.equal(convertEUToUSWomen(37), 7);
  });

  it('foot length unit conversions', () => {
    assert.equal(convertLengthToMm(27, 'cm'), 270);
    assert.ok(Math.abs(convertLengthToMm(10, 'in') - 254) < 1e-9);
    assert.equal(convertMmToLength(270, 'cm'), 27);
    assert.ok(Math.abs(convertMmToLength(254, 'in') - 10) < 1e-9);
  });

  it('evaluate default US Men 9', () => {
    const r = evaluateUsToEu(createEmptyInput());
    assert.equal(r.result?.adult?.usMen, 9);
    assert.equal(r.result?.adult?.eu, 42);
    assert.equal(r.result?.adult?.usWomen, 10.5);
    assert.equal(r.result?.footLengthMm, 270);
  });

  it('child US 12 → EU 30', () => {
    assert.equal(convertChildUSToEU(12), 30);
    assert.equal(convertChildEUToUS(30), 12);
    const r = evaluateUsToEu({
      category: 'child',
      sourceSystem: 'us-child',
      sourceValue: '12',
    });
    assert.equal(r.result?.child?.euChild, 30);
    assert.equal(r.result?.child?.usChild, 12);
  });

  it('rejects empty / out of range', () => {
    const empty = evaluateUsToEu({
      category: 'adult',
      sourceSystem: 'us-men',
      sourceValue: '',
    });
    assert.ok(empty.errors.sourceValue);
    assert.equal(empty.result, null);

    const huge = evaluateUsToEu({
      category: 'adult',
      sourceSystem: 'us-men',
      sourceValue: '99',
    });
    assert.equal(huge.result, null);
  });

  it('foot-cm source syncs EU', () => {
    const r = evaluateUsToEu({
      category: 'adult',
      sourceSystem: 'foot-cm',
      sourceValue: '27',
    });
    assert.equal(r.result?.adult?.eu, 42);
    assert.equal(r.result?.adult?.usMen, 9);
  });

  it('WORKED_EXAMPLE', () => {
    const r = evaluateUsToEu({ ...WORKED_EXAMPLE.inputs }).result;
    assert.equal(r?.footLengthMm, WORKED_EXAMPLE.outputs.footLengthMm);
    assert.equal(r?.adult?.usMen, WORKED_EXAMPLE.outputs.usMen);
    assert.equal(r?.adult?.usWomen, WORKED_EXAMPLE.outputs.usWomen);
    assert.equal(r?.adult?.eu, WORKED_EXAMPLE.outputs.eu);
  });
});
