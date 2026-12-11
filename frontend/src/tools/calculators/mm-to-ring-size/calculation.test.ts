import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyCircumference,
  applyDiameter,
  applySizeToInput,
  buildResultFromDiameterMm,
  chartRowsForTable,
  circumferenceToDiameter,
  convertLengthToMm,
  diameterToCircumference,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateMmToRingSize } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('mm-to-ring-size', () => {
  it('18 mm diameter → C ≈ 56.55 mm', () => {
    const c = diameterToCircumference(18);
    assert.ok(Math.abs(c - Math.PI * 18) < 1e-12);
    assert.ok(Math.abs(c - 56.55) < 0.01);
  });

  it('56.55 mm circ → D ≈ 18 mm', () => {
    const d = circumferenceToDiameter(56.55);
    assert.ok(Math.abs(d - 18) < 0.01);
  });

  it('2 cm diameter = 20 mm', () => {
    assert.equal(convertLengthToMm(2, 'cm'), 20);
  });

  it('1 inch diameter = 25.4 mm', () => {
    assert.equal(convertLengthToMm(1, 'in'), 25.4);
  });

  it('50.8 mm circ → D ≈ 16.17 mm', () => {
    const d = circumferenceToDiameter(50.8);
    assert.ok(Math.abs(d - 50.8 / Math.PI) < 1e-12);
    assert.ok(Math.abs(d - 16.17) < 0.01);
  });

  it('sync diameter updates circumference', () => {
    const next = applyDiameter(createEmptyInput(), '17.35');
    assert.equal(next.diameter, '17.35');
    assert.ok(Number(next.circumference) > 54);
    assert.equal(next.ringSize, '7');
  });

  it('sync circumference updates diameter', () => {
    const next = applyCircumference(createEmptyInput(), '54.49');
    assert.ok(Number(next.diameter) > 17);
  });

  it('US 7 from diameter 17.35 mm', () => {
    const r = buildResultFromDiameterMm(17.35);
    assert.ok(r);
    assert.equal(r!.usCanada, '7');
  });

  it('16 mm diameter nearest US 5.25', () => {
    const r = buildResultFromDiameterMm(16);
    assert.ok(r);
    assert.equal(r!.usCanada, '5.25');
    assert.ok(r!.matchedApproximate);
  });

  it('size selection fills measurements', () => {
    const next = applySizeToInput(
      { ...createEmptyInput(), convertFrom: 'us-ca' },
      '7'
    );
    assert.equal(next.ringSize, '7');
    assert.ok(Number(next.diameter) > 17);
  });

  it('chart table uses full dataset with EU column', () => {
    const rows = chartRowsForTable();
    assert.ok(rows.length >= 40);
    assert.ok(rows[0]!.european);
  });

  it('evaluate diameter mm', () => {
    const input = applyDiameter(createEmptyInput(), '17.35');
    const { result, errors } = evaluateMmToRingSize(input);
    assert.deepEqual(errors, {});
    assert.equal(result?.usCanada, '7');
  });

  it('reject zero', () => {
    const input = applyDiameter(createEmptyInput(), '0');
    const { errors } = evaluateMmToRingSize(input);
    assert.ok(errors.diameter);
  });
});

{
  const worked = buildResultFromDiameterMm(WORKED_EXAMPLE.inputs.diameterMm);
  assert.ok(worked);
  assert.ok(Math.abs(worked.diameterMm - WORKED_EXAMPLE.outputs.diameterMm) < 1e-6);
  assert.ok(
    Math.abs(worked.circumferenceMm - WORKED_EXAMPLE.outputs.circumferenceMm) < 1e-6,
  );
  assert.equal(worked.usCanada, WORKED_EXAMPLE.outputs.usCanada);
  assert.equal(worked.ukAustralia, WORKED_EXAMPLE.outputs.ukAustralia);
  assert.equal(worked.european, WORKED_EXAMPLE.outputs.european);
  assert.equal(worked.germany, WORKED_EXAMPLE.outputs.germany);
  assert.equal(worked.france, WORKED_EXAMPLE.outputs.france);
  assert.equal(worked.switzerland, WORKED_EXAMPLE.outputs.switzerland);
  assert.equal(worked.japan, WORKED_EXAMPLE.outputs.japan);
  assert.equal(worked.matchedApproximate, WORKED_EXAMPLE.outputs.matchedApproximate);
  assert.equal(worked.diameterDeltaMm, WORKED_EXAMPLE.outputs.diameterDeltaMm);
}
