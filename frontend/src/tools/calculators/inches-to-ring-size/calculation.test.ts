import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  MM_PER_INCH,
  applyCircumference,
  applyDiameter,
  applyDiameterUnit,
  buildResultFromDiameterMm,
  chartRowsForTable,
  convertLengthToMm,
  convertMmToLength,
  diameterToCircumference,
  circumferenceToDiameter,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateInchesToRingSize } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('inches-to-ring-size', () => {
  it('inch ↔ mm constants', () => {
    assert.equal(MM_PER_INCH, 25.4);
    assert.equal(convertLengthToMm(1, 'in'), 25.4);
    assert.equal(convertLengthToMm(1, 'cm'), 10);
    assert.equal(convertMmToLength(25.4, 'in'), 1);
  });

  it('C = πd for 0.70 in', () => {
    const dMm = convertLengthToMm(0.7, 'in');
    const cMm = diameterToCircumference(dMm);
    const cIn = convertMmToLength(cMm, 'in');
    assert.ok(Math.abs(cIn - Math.PI * 0.7) < 1e-12);
    assert.ok(Math.abs(cIn - 2.199) < 0.001);
  });

  it('diameter/circumference sync in inches', () => {
    const next = applyDiameter(createEmptyInput(), '0.683');
    assert.equal(next.diameter, '0.683');
    assert.ok(Number(next.circumference) > 2);
    const back = applyCircumference(createEmptyInput(), next.circumference);
    assert.ok(Math.abs(Number(back.diameter) - 0.683) < 0.001);
  });

  it('US 7 from 17.35 mm diameter', () => {
    const r = buildResultFromDiameterMm(17.35);
    assert.ok(r);
    assert.equal(r!.usCanada, '7');
  });

  it('US 7 from ~0.683 in diameter', () => {
    const input = applyDiameter(createEmptyInput(), '0.683');
    const { result, errors } = evaluateInchesToRingSize(input);
    assert.deepEqual(errors, {});
    assert.equal(result?.usCanada, '7');
  });

  it('unit switch diameter in → mm', () => {
    let input = applyDiameter(createEmptyInput(), '1');
    input = applyDiameterUnit(input, 'mm');
    assert.equal(input.diameterUnit, 'mm');
    assert.ok(Math.abs(Number(input.diameter) - 25.4) < 0.01);
  });

  it('chart table in inches uses full dataset', () => {
    const rows = chartRowsForTable();
    assert.ok(rows.length >= 40);
    assert.equal(rows[0]!.usCanada, '3');
    assert.ok(rows[0]!.diameterIn < 1);
  });

  it('reject zero diameter', () => {
    const input = applyDiameter(createEmptyInput(), '0');
    const { errors } = evaluateInchesToRingSize(input);
    assert.ok(errors.diameter);
  });

  it('2.25 in circumference maps near adult size', () => {
    const input = applyCircumference(createEmptyInput(), '2.25');
    const { result, errors } = evaluateInchesToRingSize(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.ok(Number(result!.usCanada) >= 7);
  });

  it('circumference ↔ diameter inverse', () => {
    const c = 54.5;
    const d = circumferenceToDiameter(c);
    assert.ok(Math.abs(diameterToCircumference(d) - c) < 1e-10);
  });
});

{
  const actual = buildResultFromDiameterMm(WORKED_EXAMPLE.inputs.diameterMm);
  assert.ok(actual);
  assert.ok(Math.abs(actual!.diameterMm - WORKED_EXAMPLE.outputs.diameterMm) < 1e-6);
  assert.ok(Math.abs(actual!.circumferenceMm - WORKED_EXAMPLE.outputs.circumferenceMm) < 1e-6);
  assert.ok(Math.abs(actual!.diameterIn - WORKED_EXAMPLE.outputs.diameterIn) < 1e-6);
  assert.ok(Math.abs(actual!.circumferenceIn - WORKED_EXAMPLE.outputs.circumferenceIn) < 1e-6);
  assert.equal(actual!.usCanada, WORKED_EXAMPLE.outputs.usCanada);
  assert.equal(actual!.ukAustralia, WORKED_EXAMPLE.outputs.ukAustralia);
  assert.equal(actual!.european, WORKED_EXAMPLE.outputs.european);
  assert.equal(actual!.germany, WORKED_EXAMPLE.outputs.germany);
  assert.equal(actual!.switzerland, WORKED_EXAMPLE.outputs.switzerland);
  assert.equal(actual!.japan, WORKED_EXAMPLE.outputs.japan);
  assert.equal(actual!.matchedApproximate, WORKED_EXAMPLE.outputs.matchedApproximate);
  assert.equal(actual!.diameterDeltaMm, WORKED_EXAMPLE.outputs.diameterDeltaMm);
}

console.log('inches-to-ring-size calculation.test.ts: ok');
