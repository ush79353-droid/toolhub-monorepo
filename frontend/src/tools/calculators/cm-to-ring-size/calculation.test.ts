import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyCircumferenceCm,
  applyDiameterCm,
  buildResultFromDiameterMm,
  calculateCircumferenceFromDiameterCm,
  calculateDiameterFromCircumferenceCm,
  chartRowsForTable,
  cmToMm,
  mmToCm,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateCmToRingSize } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cm-to-ring-size', () => {
  it('cm ↔ mm', () => {
    assert.equal(cmToMm(1), 10);
    assert.equal(cmToMm(2), 20);
    assert.equal(cmToMm(5), 50);
    assert.equal(cmToMm(5.5), 55);
    assert.equal(cmToMm(6), 60);
    assert.equal(mmToCm(10), 1);
  });

  it('diameter/circumference cm sync via π', () => {
    const d = 1.735;
    const c = calculateCircumferenceFromDiameterCm(d);
    const back = calculateDiameterFromCircumferenceCm(c);
    assert.ok(Math.abs(back - d) < 1e-10);
  });

  it('6 cm circumference → diameter ≈ 1.910 cm', () => {
    const d = calculateDiameterFromCircumferenceCm(6);
    assert.ok(Math.abs(d - 60 / Math.PI / 10) < 1e-12);
    assert.ok(Math.abs(d - 1.91) < 0.005);
  });

  it('apply circumference updates diameter', () => {
    const next = applyCircumferenceCm(createEmptyInput(), '5.45');
    assert.equal(next.circumferenceCm, '5.45');
    assert.ok(Number(next.diameterCm) > 1.7);
  });

  it('apply diameter updates circumference', () => {
    const next = applyDiameterCm(createEmptyInput(), '1.735');
    assert.equal(next.diameterCm, '1.735');
    assert.ok(Number(next.circumferenceCm) > 5);
  });

  it('US 7 from diameter 17.35 mm', () => {
    const r = buildResultFromDiameterMm(17.35);
    assert.ok(r);
    assert.equal(r!.usCanada, '7');
  });

  it('chart table uses full dataset', () => {
    const rows = chartRowsForTable();
    assert.ok(rows.length >= 40);
    assert.equal(rows[0]!.usCanada, '3');
  });

  it('evaluate diameter cm', () => {
    const input = applyDiameterCm(createEmptyInput(), '1.735');
    const { result, errors } = evaluateCmToRingSize(input);
    assert.deepEqual(errors, {});
    assert.equal(result?.usCanada, '7');
  });

  it('reject zero', () => {
    const input = applyDiameterCm(createEmptyInput(), '0');
    const { errors } = evaluateCmToRingSize(input);
    assert.ok(errors.diameterCm);
  });

  it('worked example matches engine', () => {
    const worked = buildResultFromDiameterMm(WORKED_EXAMPLE.inputs.diameterMm);
    assert.ok(worked);
    assert.equal(worked!.diameterMm, WORKED_EXAMPLE.outputs.diameterMm);
    assert.ok(
      Math.abs(worked!.circumferenceMm - WORKED_EXAMPLE.outputs.circumferenceMm) < 1e-6,
    );
    assert.ok(Math.abs(worked!.diameterCm - WORKED_EXAMPLE.outputs.diameterCm) < 1e-6);
    assert.ok(
      Math.abs(worked!.circumferenceCm - WORKED_EXAMPLE.outputs.circumferenceCm) < 1e-6,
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
