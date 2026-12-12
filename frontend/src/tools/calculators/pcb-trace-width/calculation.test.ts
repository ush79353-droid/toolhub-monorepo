import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  K_EXTERNAL,
  K_INTERNAL,
  calculatePCBMaximumCurrent,
  calculatePCBPowerDissipation,
  calculatePCBTraceArea,
  calculatePCBTraceResistance,
  calculatePCBTraceWidth,
  calculatePCBVoltageDrop,
  calculateTemperatureRise,
  convertPcbTraceWidth,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import {
  convertCopperWeightToThicknessMm,
  millimetersToMils,
  thicknessToMillimeters,
} from './units';
import { evaluatePcbTraceWidth } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pcb trace width', () => {
  it('TEST 1 — external width', () => {
    const area = calculatePCBTraceArea('external', 1, 10);
    const tMil = millimetersToMils(0.035);
    const w = calculatePCBTraceWidth(area, tMil);
    assert.ok(w > 0);
    assert.equal(K_EXTERNAL, 0.048);
    const iBack = calculatePCBMaximumCurrent('external', 10, area);
    assert.ok(Math.abs(iBack - 1) < 1e-9);
  });

  it('TEST 2 — internal wider than external (same I)', () => {
    const aInt = calculatePCBTraceArea('internal', 1, 10);
    const aExt = calculatePCBTraceArea('external', 1, 10);
    assert.ok(aInt > aExt);
    assert.equal(K_INTERNAL, 0.024);
    const tMil = millimetersToMils(0.035);
    assert.ok(
      calculatePCBTraceWidth(aInt, tMil) >
        calculatePCBTraceWidth(aExt, tMil)
    );
  });

  it('TEST 3 — higher current → wider', () => {
    const tMil = millimetersToMils(0.035);
    const low = calculatePCBTraceWidth(
      calculatePCBTraceArea('internal', 0.5, 10),
      tMil
    );
    const high = calculatePCBTraceWidth(
      calculatePCBTraceArea('internal', 2, 10),
      tMil
    );
    assert.ok(high > low);
  });

  it('TEST 4 — thicker → narrower', () => {
    const area = calculatePCBTraceArea('external', 1, 10);
    const thin = calculatePCBTraceWidth(area, millimetersToMils(0.0175));
    const thick = calculatePCBTraceWidth(area, millimetersToMils(0.07));
    assert.ok(thick < thin);
  });

  it('TEST 5 — higher ΔT → narrower', () => {
    const tMil = millimetersToMils(0.035);
    const cool = calculatePCBTraceWidth(
      calculatePCBTraceArea('internal', 1, 5),
      tMil
    );
    const hot = calculatePCBTraceWidth(
      calculatePCBTraceArea('internal', 1, 20),
      tMil
    );
    assert.ok(hot < cool);
  });

  it('TEST 6 — oz / µm / mil thickness consistency', () => {
    const a = convertPcbTraceWidth(createEmptyInput());
    const b = convertPcbTraceWidth({
      ...createEmptyInput(),
      thickness: '35',
      thicknessUnit: 'um',
    });
    const c = convertPcbTraceWidth({
      ...createEmptyInput(),
      thickness: String(millimetersToMils(0.035)),
      thicknessUnit: 'mil',
    });
    assert.ok(!('error' in a) && !('error' in b) && !('error' in c));
    if ('error' in a || 'error' in b || 'error' in c) return;
    assert.ok(Math.abs(a.widthMil - b.widthMil) < 1e-6);
    assert.ok(Math.abs(a.widthMil - c.widthMil) < 1e-6);
    assert.equal(convertCopperWeightToThicknessMm(1), 0.035);
    assert.equal(thicknessToMillimeters(1, 'oz'), 0.035);
  });

  it('TEST 7 — A = W × T (mil)', () => {
    const r = convertPcbTraceWidth(createEmptyInput());
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.ok(
      Math.abs(r.areaMil2 - r.widthMil * r.thicknessMil) < 1e-6
    );
  });

  it('TEST 8 — reverse current', () => {
    const area = calculatePCBTraceArea('internal', 2.5, 15);
    const i = calculatePCBMaximumCurrent('internal', 15, area);
    assert.ok(Math.abs(i - 2.5) < 1e-9);
  });

  it('TEST 9–11 — R, V, P with length', () => {
    const r = convertPcbTraceWidth({
      ...createEmptyInput(),
      length: '100',
      lengthUnit: 'mm',
    });
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.ok(r.resistanceOhm != null && r.resistanceOhm > 0);
    assert.ok(r.voltageDropV != null);
    assert.ok(r.powerWV != null);
    assert.ok(
      Math.abs(
        (r.voltageDropV ?? 0) - r.currentA * (r.resistanceOhm ?? 0)
      ) < 1e-12
    );
    assert.ok(
      Math.abs(
        (r.powerWV ?? 0) -
          r.currentA * r.currentA * (r.resistanceOhm ?? 0)
      ) < 1e-12
    );
    const rho = 1.724e-8;
    const areaM2 = r.areaMm2 * 1e-6;
    const R = calculatePCBTraceResistance(rho, 0.1, areaM2);
    assert.ok(R > 0);
    assert.equal(calculatePCBVoltageDrop(1, 0.05), 0.05);
    assert.equal(calculatePCBPowerDissipation(2, 0.05), 0.2);
  });

  it('TEST 12 — operating temperature', () => {
    const r = convertPcbTraceWidth(createEmptyInput());
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.ok(Math.abs(r.operatingTempC - (25 + 10)) < 1e-9);
  });

  it('reverse ΔT recovers input', () => {
    const area = calculatePCBTraceArea('external', 1, 10);
    const dt = calculateTemperatureRise('external', 1, area);
    assert.ok(Math.abs(dt - 10) < 1e-6);
  });

  it('TEST 13 — invalid / blank', () => {
    const blank = evaluatePcbTraceWidth(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.current);

    const zero = evaluatePcbTraceWidth({
      ...createEmptyInput(),
      current: '0',
    });
    assert.equal(zero.result, null);

    const neg = evaluatePcbTraceWidth({
      ...createEmptyInput(),
      deltaT: '-1',
    });
    assert.equal(neg.result, null);
  });

  it('no length → no R/V/P', () => {
    const r = convertPcbTraceWidth(createEmptyInput());
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.resistanceOhm, null);
    assert.equal(r.voltageDropV, null);
    assert.equal(r.powerWV, null);
  });

  it('defaults evaluate', () => {
    const e = evaluatePcbTraceWidth(createEmptyInput());
    assert.equal(Object.keys(e.errors).length, 0);
    assert.ok(e.result != null);
    assert.ok((e.result?.widthMil ?? 0) > 0);
  });
});

{
  const example = convertPcbTraceWidth(WORKED_EXAMPLE.inputs);
  assert.ok(!('error' in example));
  assert.equal(example.currentA, WORKED_EXAMPLE.outputs.currentA);
  assert.ok(Math.abs(example.widthMil - WORKED_EXAMPLE.outputs.widthMil) < 1e-6);
  assert.ok(Math.abs(example.widthMm - WORKED_EXAMPLE.outputs.widthMm) < 1e-6);
  assert.ok(Math.abs(example.areaMil2 - WORKED_EXAMPLE.outputs.areaMil2) < 1e-6);
  assert.ok(Math.abs(example.areaMm2 - WORKED_EXAMPLE.outputs.areaMm2) < 1e-6);
  assert.ok(Math.abs(example.thicknessMm - WORKED_EXAMPLE.outputs.thicknessMm) < 1e-6);
  assert.equal(example.operatingTempC, WORKED_EXAMPLE.outputs.operatingTempC);
  assert.equal(example.deltaTC, WORKED_EXAMPLE.outputs.deltaTC);
  assert.equal(example.k, WORKED_EXAMPLE.outputs.k);
}

console.log('pcb-trace-width/calculation.test.ts: ok');
