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
import { WORKED_EXAMPLE } from './worked-example';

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

  it('worked example matches engine', () => {
    const worked = buildResult(WORKED_EXAMPLE.inputs.diameterMm);
    assert.ok(worked);
    assert.ok(Math.abs(worked!.diameterCm - WORKED_EXAMPLE.outputs.diameterCm) < 1e-6);
    assert.equal(worked!.diameterMm, WORKED_EXAMPLE.outputs.diameterMm);
    assert.ok(
      Math.abs(worked!.circumferenceCm - WORKED_EXAMPLE.outputs.circumferenceCm) < 1e-6,
    );
    assert.ok(
      Math.abs(worked!.circumferenceMm - WORKED_EXAMPLE.outputs.circumferenceMm) < 1e-6,
    );
    assert.equal(worked!.usCanada, WORKED_EXAMPLE.outputs.usCanada);
    assert.equal(worked!.ukAustralia, WORKED_EXAMPLE.outputs.ukAustralia);
    assert.equal(worked!.franceRussia, WORKED_EXAMPLE.outputs.franceRussia);
    assert.equal(worked!.germany, WORKED_EXAMPLE.outputs.germany);
    assert.equal(worked!.switzerland, WORKED_EXAMPLE.outputs.switzerland);
    assert.equal(worked!.japan, WORKED_EXAMPLE.outputs.japan);
    assert.equal(worked!.matchedApproximate, WORKED_EXAMPLE.outputs.matchedApproximate);
    assert.equal(worked!.diameterDeltaMm, WORKED_EXAMPLE.outputs.diameterDeltaMm);
    assert.equal(worked!.chartSource, WORKED_EXAMPLE.outputs.chartSource);
    assert.equal(worked!.modelNote, WORKED_EXAMPLE.outputs.modelNote);
    assert.equal(worked!.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
  });
});
