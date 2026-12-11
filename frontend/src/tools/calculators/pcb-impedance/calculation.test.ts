import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateEffectiveDielectricConstant,
  calculateMicrostripImpedance,
  convertPcbImpedance,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { toMillimeters, convertDisplayedLength } from './units';
import { evaluatePcbImpedance } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pcb impedance', () => {
  it('TEST 1 — default microstrip near 50 Ω class', () => {
    const { result, errors } = evaluatePcbImpedance(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.ok(result.z0Ohm != null);
    // W=0.2 mm, H=0.1 mm, er=4.5 → roughly 45–55 Ω class
    assert.ok(result.z0Ohm! > 30 && result.z0Ohm! < 80);
    assert.ok(result.eEff != null && result.eEff > 1 && result.eEff < 4.5);
  });

  it('TEST 2 — wider trace lowers Z0', () => {
    const base = createEmptyInput();
    const narrow = convertPcbImpedance({ ...base, w: '100' });
    const wide = convertPcbImpedance({ ...base, w: '400' });
    assert.ok(!('error' in narrow) && !('error' in wide));
    assert.ok(wide.z0Ohm! < narrow.z0Ohm!);
  });

  it('TEST 3 — taller substrate raises Z0', () => {
    const base = createEmptyInput();
    const low = convertPcbImpedance({ ...base, h: '80' });
    const high = convertPcbImpedance({ ...base, h: '200' });
    assert.ok(!('error' in low) && !('error' in high));
    assert.ok(high.z0Ohm! > low.z0Ohm!);
  });

  it('TEST 4 — higher εr lowers Z0', () => {
    const base = createEmptyInput();
    const lowEr = convertPcbImpedance({ ...base, er: '3' });
    const highEr = convertPcbImpedance({ ...base, er: '10' });
    assert.ok(!('error' in lowEr) && !('error' in highEr));
    assert.ok(highEr.z0Ohm! < lowEr.z0Ohm!);
  });

  it('TEST 6 — unit conversion consistency', () => {
    const um = convertPcbImpedance(createEmptyInput());
    const mm = convertPcbImpedance({
      ...createEmptyInput(),
      t: '0.035',
      tUnit: 'mm',
      w: '0.2',
      wUnit: 'mm',
      h: '0.1',
      hUnit: 'mm',
    });
    assert.ok(!('error' in um) && !('error' in mm));
    assert.ok(Math.abs(um.z0Ohm! - mm.z0Ohm!) < 0.05);
  });

  it('mil/inch conversion helpers', () => {
    assert.equal(toMillimeters(1000, 'um'), 1);
    assert.ok(Math.abs(toMillimeters(1, 'in') - 25.4) < 1e-9);
    assert.ok(Math.abs(toMillimeters(1000, 'mil') - 25.4) < 1e-6);
    const s = convertDisplayedLength('1000', 'um', 'mm');
    assert.equal(Number(s), 1);
  });

  it('TEST 9 — invalid width', () => {
    const { result, errors } = evaluatePcbImpedance({
      ...createEmptyInput(),
      w: '0',
    });
    assert.ok(errors.w);
    assert.equal(result, null);
  });

  it('TEST 10 — invalid dielectric', () => {
    const { result, errors } = evaluatePcbImpedance({
      ...createEmptyInput(),
      er: '-1',
    });
    assert.ok(errors.er);
    assert.equal(result, null);
  });

  it('TEST 8 blank', () => {
    const { result } = evaluatePcbImpedance(createBlankInput());
    assert.equal(result, null);
  });

  it('Hammerstad identities', () => {
    const e = calculateEffectiveDielectricConstant(4.5, 0.2, 0.1);
    const z = calculateMicrostripImpedance(0.2, 0.1, e);
    assert.ok(e > 1 && e < 4.5);
    assert.ok(z > 20 && z < 120);
  });

  it('coupled microstrip returns odd/even', () => {
    const r = convertPcbImpedance({
      ...createEmptyInput(),
      conductor: 'edge-coupled-microstrip',
    });
    assert.ok(!('error' in r));
    assert.ok(r.zOddOhm != null && r.zEvenOhm != null);
    assert.ok(r.zEvenOhm! > r.zOddOhm!);
    assert.ok(r.zDiffOhm != null);
  });

  it('symmetric stripline', () => {
    const r = convertPcbImpedance({
      ...createEmptyInput(),
      conductor: 'symmetric-stripline',
      h: '100',
      w: '100',
    });
    assert.ok(!('error' in r));
    assert.ok(r.z0Ohm != null && r.z0Ohm > 0);
  });
});

{
  const example = convertPcbImpedance(WORKED_EXAMPLE.inputs);
  assert.ok(!('error' in example));
  assert.ok(Math.abs((example.z0Ohm ?? NaN) - WORKED_EXAMPLE.outputs.z0Ohm) < 1e-6);
  assert.ok(Math.abs((example.eEff ?? NaN) - WORKED_EXAMPLE.outputs.eEff) < 1e-6);
  assert.ok(Math.abs((example.weffMm ?? NaN) - WORKED_EXAMPLE.outputs.weffMm) < 1e-6);
  assert.ok(Math.abs((example.whRatio ?? NaN) - WORKED_EXAMPLE.outputs.whRatio) < 1e-6);
}

console.log('pcb-impedance/calculation.test.ts: ok');
