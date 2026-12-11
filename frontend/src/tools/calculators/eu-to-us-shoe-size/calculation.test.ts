import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertChildEUToUS,
  convertEUToUSMen,
  convertEUToUSWomen,
  convertLengthToMm,
  convertMmToLength,
  convertUSMenToEU,
  convertUSWomenToEU,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateEuToUs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('eu-to-us-shoe-size', () => {
  it('EU 42 → US Men 9 / Women 10.5', () => {
    assert.equal(convertEUToUSMen(42), 9);
    assert.equal(convertEUToUSWomen(42), 10.5);
    assert.equal(convertUSMenToEU(9), 42);
    assert.equal(convertUSWomenToEU(10.5), 42);
  });

  it('EU 40 → US Men 7.5 / Women 9', () => {
    assert.equal(convertEUToUSMen(40), 7.5);
    assert.equal(convertEUToUSWomen(40), 9);
  });

  it('half-size EU 40.5', () => {
    assert.equal(convertEUToUSMen(40.5), 8);
    assert.equal(convertEUToUSWomen(40.5), 9.5);
  });

  it('foot length unit conversions', () => {
    assert.equal(convertLengthToMm(270, 'mm'), 270);
    assert.equal(convertLengthToMm(27, 'cm'), 270);
    assert.ok(Math.abs(convertLengthToMm(10, 'in') - 254) < 1e-9);
    assert.equal(convertMmToLength(270, 'cm'), 27);
    assert.ok(Math.abs(convertMmToLength(254, 'in') - 10) < 1e-9);
  });

  it('evaluate default EU 42', () => {
    const r = evaluateEuToUs(createEmptyInput());
    assert.equal(r.result?.adult?.eu, 42);
    assert.equal(r.result?.adult?.usMen, 9);
    assert.equal(r.result?.adult?.usWomen, 10.5);
    assert.equal(r.result?.footLengthMm, 270);
  });

  it('child EU 30 → US child 12', () => {
    assert.equal(convertChildEUToUS(30), 12);
    const r = evaluateEuToUs({
      category: 'child',
      sourceSystem: 'eu-child',
      sourceValue: '30',
    });
    assert.equal(r.result?.child?.usChild, 12);
    assert.equal(r.result?.child?.euChild, 30);
  });

  it('rejects empty / out of range', () => {
    const empty = evaluateEuToUs({
      category: 'adult',
      sourceSystem: 'eu',
      sourceValue: '',
    });
    assert.ok(empty.errors.sourceValue);
    assert.equal(empty.result, null);

    const huge = evaluateEuToUs({
      category: 'adult',
      sourceSystem: 'eu',
      sourceValue: '99',
    });
    assert.equal(huge.result, null);
  });

  it('unsupported KR is not invented — adult has uk/jp only', () => {
    const r = evaluateEuToUs(createEmptyInput());
    assert.ok(r.result?.adult?.uk != null);
    assert.ok(r.result?.adult?.jpCm != null);
    assert.equal(
      Object.prototype.hasOwnProperty.call(r.result?.adult ?? {}, 'kr'),
      false
    );
  });

  it('worked example matches engine', () => {
    assert.equal(
      convertEUToUSMen(WORKED_EXAMPLE.inputs.eu),
      WORKED_EXAMPLE.outputs.usMen
    );
    assert.equal(
      convertEUToUSWomen(WORKED_EXAMPLE.inputs.eu),
      WORKED_EXAMPLE.outputs.usWomen
    );
  });
});
