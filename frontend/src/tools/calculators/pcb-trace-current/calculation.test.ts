import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  K_EXTERNAL,
  K_INTERNAL,
  calculateExternalTraceCurrent,
  calculateInternalTraceCurrent,
  calculatePCBTraceCurrent,
  calculatePowerDissipation,
  calculateTraceCrossSectionMm2,
  calculateTraceCrossSectionMil2,
  calculateTraceResistance,
  calculateVoltageDrop,
  convertPcbTraceCurrent,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { dimToMillimeters, millimetersToMils } from './units';
import { evaluatePcbTraceCurrent } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pcb trace current', () => {
  it('TEST 1/2 — internal vs external (same geometry)', () => {
    const area = calculateTraceCrossSectionMil2(1, 0.035);
    const iInt = calculateInternalTraceCurrent(10, area);
    const iExt = calculateExternalTraceCurrent(10, area);
    assert.ok(iExt > iInt);
    assert.equal(K_INTERNAL, 0.024);
    assert.equal(K_EXTERNAL, 0.048);
    // External ≈ 2× internal for same A, ΔT
    assert.ok(Math.abs(iExt / iInt - 2) < 1e-9);
  });

  it('TEST 3 — wider → higher I', () => {
    const thin = calculatePCBTraceCurrent(
      'internal',
      10,
      calculateTraceCrossSectionMil2(0.5, 0.035)
    );
    const wide = calculatePCBTraceCurrent(
      'internal',
      10,
      calculateTraceCrossSectionMil2(2, 0.035)
    );
    assert.ok(wide > thin);
  });

  it('TEST 4 — thicker → higher I', () => {
    const thin = calculatePCBTraceCurrent(
      'external',
      10,
      calculateTraceCrossSectionMil2(1, 0.0175)
    );
    const thick = calculatePCBTraceCurrent(
      'external',
      10,
      calculateTraceCrossSectionMil2(1, 0.07)
    );
    assert.ok(thick > thin);
  });

  it('TEST 5 — higher ΔT → higher I', () => {
    const area = calculateTraceCrossSectionMil2(1, 0.035);
    const low = calculatePCBTraceCurrent('internal', 5, area);
    const high = calculatePCBTraceCurrent('internal', 20, area);
    assert.ok(high > low);
  });

  it('TEST 6 — cross section', () => {
    assert.equal(calculateTraceCrossSectionMm2(2, 0.035), 0.07);
    const mil2 = calculateTraceCrossSectionMil2(1, 0.035);
    const wMil = millimetersToMils(1);
    const tMil = millimetersToMils(0.035);
    assert.ok(Math.abs(mil2 - wMil * tMil) < 1e-9);
  });

  it('TEST 7 — unit consistency', () => {
    const a = convertPcbTraceCurrent(createEmptyInput());
    const b = convertPcbTraceCurrent({
      ...createEmptyInput(),
      width: '1000',
      widthUnit: 'um',
      thickness: '0.035',
      thicknessUnit: 'mm',
    });
    assert.ok(!('error' in a) && !('error' in b));
    assert.ok(Math.abs(a.maxCurrentA - b.maxCurrentA) < 1e-9);
  });

  it('TEST 8–10 — R, V, P', () => {
    const areaM2 = 1e-6 * 0.035; // 1 mm × 0.035 mm
    const R = calculateTraceResistance(1.724e-8, 0.1, areaM2);
    const I = 1;
    assert.ok(R > 0);
    assert.equal(calculateVoltageDrop(I, R), I * R);
    assert.equal(calculatePowerDissipation(I, R), I * I * R);
  });

  it('TEST 11 — invalid width', () => {
    const { result, errors } = evaluatePcbTraceCurrent({
      ...createEmptyInput(),
      width: '0',
    });
    assert.ok(errors.width);
    assert.equal(result, null);
  });

  it('default evaluates', () => {
    const { result, errors } = evaluatePcbTraceCurrent(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.ok(result.maxCurrentA > 0);
    assert.equal(result.k, K_INTERNAL);
    assert.equal(result.resistanceOhm, null);
  });

  it('length unlocks R/V/P', () => {
    const { result } = evaluatePcbTraceCurrent({
      ...createEmptyInput(),
      length: '100',
      lengthUnit: 'mm',
    });
    assert.ok(result);
    assert.ok(result.resistanceOhm != null && result.resistanceOhm > 0);
    assert.ok(result.voltageDropV != null);
    assert.ok(result.powerWV != null);
  });

  it('blank invalid', () => {
    const { result } = evaluatePcbTraceCurrent(createBlankInput());
    assert.equal(result, null);
  });

  it('dim helpers', () => {
    assert.equal(dimToMillimeters(1000, 'um'), 1);
  });
});

{
  const example = convertPcbTraceCurrent(WORKED_EXAMPLE.inputs);
  assert.ok(!('error' in example));
  assert.ok(Math.abs(example.maxCurrentA - WORKED_EXAMPLE.outputs.maxCurrentA) < 1e-6);
  assert.ok(Math.abs(example.areaMm2 - WORKED_EXAMPLE.outputs.areaMm2) < 1e-6);
  assert.ok(Math.abs(example.areaMil2 - WORKED_EXAMPLE.outputs.areaMil2) < 1e-6);
  assert.equal(example.operatingTempC, WORKED_EXAMPLE.outputs.operatingTempC);
  assert.ok(
    Math.abs(example.currentDensityAPerMm2 - WORKED_EXAMPLE.outputs.currentDensityAPerMm2) < 1e-6,
  );
  assert.equal(example.k, WORKED_EXAMPLE.outputs.k);
}

console.log('pcb-trace-current/calculation.test.ts: ok');
