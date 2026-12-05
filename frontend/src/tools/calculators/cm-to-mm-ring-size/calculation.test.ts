import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyMeasurementToInput,
  applySizeToInput,
  buildResult,
  cmToMm,
  circumferenceToDiameter,
  diameterToCircumference,
  mmToCm,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateCmToMmRingSize } from './validation';

describe('cm-to-mm-ring-size', () => {
  it('cm ↔ mm', () => {
    assert.equal(cmToMm(1), 10);
    assert.equal(cmToMm(1.5), 15);
    assert.equal(cmToMm(2), 20);
    assert.equal(cmToMm(5.5), 55);
    assert.equal(cmToMm(6), 60);
    assert.equal(mmToCm(10), 1);
    assert.equal(mmToCm(15), 1.5);
    assert.equal(mmToCm(20), 2);
  });

  it('diameter ↔ circumference with π', () => {
    const d = 17.35;
    const c = diameterToCircumference(d);
    assert.ok(Math.abs(c - Math.PI * d) < 1e-12);
    assert.ok(Math.abs(circumferenceToDiameter(c) - d) < 1e-12);
  });

  it('65.5 mm circ → diameter ≈ 20.85', () => {
    const d = circumferenceToDiameter(65.5);
    assert.ok(Math.abs(d - 65.5 / Math.PI) < 1e-12);
    assert.ok(Math.abs(d - 20.85) < 0.01);
  });

  it('four-way sync from diameter mm', () => {
    const next = applyMeasurementToInput(
      createEmptyInput(),
      'diameterMm',
      '17.35'
    );
    assert.equal(next.diameterMm, '17.35');
    assert.ok(Number(next.diameterCm) > 1.7);
    assert.ok(Number(next.circumferenceMm) > 50);
  });

  it('US size 7 fills measurements', () => {
    const next = applySizeToInput(
      { ...createEmptyInput(), convertFrom: 'us-ca' },
      '7'
    );
    assert.equal(next.ringSize, '7');
    assert.ok(Number(next.diameterMm) > 17);
  });

  it('buildResult for US 7 diameter', () => {
    const r = buildResult(17.35);
    assert.ok(r);
    assert.equal(r!.usCanada, '7');
  });

  it('evaluate empty', () => {
    const { result } = evaluateCmToMmRingSize(createEmptyInput());
    assert.equal(result, null);
  });

  it('evaluate diameter mm', () => {
    const input = applyMeasurementToInput(
      createEmptyInput(),
      'diameterMm',
      '17.35'
    );
    const { result, errors } = evaluateCmToMmRingSize(input);
    assert.deepEqual(errors, {});
    assert.equal(result?.usCanada, '7');
  });

  it('reject zero / negative', () => {
    const input = applyMeasurementToInput(
      createEmptyInput(),
      'diameterMm',
      '0'
    );
    const { errors } = evaluateCmToMmRingSize(input);
    assert.ok(errors.diameterMm);
  });
});
