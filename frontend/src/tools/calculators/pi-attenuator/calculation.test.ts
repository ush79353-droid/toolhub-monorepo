import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateEqualImpedancePi,
  calculateInsertionLossDb,
  calculateInputImpedance,
  calculateOutputImpedance,
  calculatePiABCDParameters,
  calculatePowerRatio,
  calculateAttenuationRatio,
  calculateUnequalImpedancePi,
  convertPiAttenuator,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { toOhms } from './units';
import { evaluatePiAttenuator } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pi attenuator', () => {
  it('TEST 1 — equal 20 dB / 50 Ω · R1=R3', () => {
    const { r1, r2, r3, k } = calculateEqualImpedancePi(50, 20);
    assert.equal(k, 10);
    assert.ok(Math.abs(r1 - r3) < 1e-12);
    assert.ok(Math.abs(r1 - (50 * 11) / 9) < 1e-9);
    assert.ok(Math.abs(r2 - 247.5) < 1e-9);
  });

  it('TEST 2 — 40 dB / 50 Ω example', () => {
    const { r1, r2, r3, k } = calculateEqualImpedancePi(50, 40);
    assert.equal(k, 100);
    assert.ok(Math.abs(r1 - (50 * 101) / 99) < 1e-9);
    assert.ok(Math.abs(r3 - r1) < 1e-12);
    assert.ok(Math.abs(r2 - (50 * 9999) / 200) < 1e-9);
    const live = convertPiAttenuator({
      ...createEmptyInput(),
      attenuationDb: '40',
      z0: '50',
    });
    assert.ok(!('error' in live));
    if ('error' in live) return;
    assert.ok(Math.abs(live.r1Ohm - r1) < 1e-9);
    assert.ok(Math.abs(live.r2Ohm - r2) < 1e-9);
  });

  it('TEST 3 — higher attenuation changes pad', () => {
    const low = calculateEqualImpedancePi(50, 10);
    const high = calculateEqualImpedancePi(50, 30);
    assert.ok(high.r2 > low.r2);
    assert.ok(high.r1 < low.r1);
  });

  it('TEST 4 — Z₀ scales resistors', () => {
    const a = calculateEqualImpedancePi(50, 20);
    const b = calculateEqualImpedancePi(100, 20);
    assert.ok(Math.abs(b.r1 / a.r1 - 2) < 1e-9);
    assert.ok(Math.abs(b.r2 / a.r2 - 2) < 1e-9);
  });

  it('TEST 5 — unequal positive + match', () => {
    const pad = calculateUnequalImpedancePi(50, 75, 20);
    assert.ok(pad.r1 > 0 && pad.r2 > 0 && pad.r3 > 0);
    assert.ok(Math.abs(pad.r1 - pad.r3) > 1e-6);
    const abcd = calculatePiABCDParameters(pad.r1, pad.r2, pad.r3);
    const zin = calculateInputImpedance(abcd, 75);
    const zout = calculateOutputImpedance(abcd, 50);
    assert.ok(Math.abs(zin - 50) / 50 < 1e-6);
    assert.ok(Math.abs(zout - 75) / 75 < 1e-6);
    const il = calculateInsertionLossDb(abcd, 50, 75);
    assert.ok(Math.abs(il - 20) < 0.05);
  });

  it('unequal reduces to equal when ZS=ZL', () => {
    const eq = calculateEqualImpedancePi(50, 20);
    const un = calculateUnequalImpedancePi(50, 50, 20);
    assert.ok(Math.abs(eq.r1 - un.r1) < 1e-9);
    assert.ok(Math.abs(eq.r2 - un.r2) < 1e-9);
    assert.ok(Math.abs(eq.r3 - un.r3) < 1e-9);
  });

  it('TEST 6–7 — ABCD and Zin for equal', () => {
    const { r1, r2, r3 } = calculateEqualImpedancePi(50, 20);
    const abcd = calculatePiABCDParameters(r1, r2, r3);
    assert.ok(Math.abs(abcd.A * abcd.D - abcd.B * abcd.C - 1) < 1e-9);
    const zin = calculateInputImpedance(abcd, 50);
    assert.ok(Math.abs(zin - 50) < 1e-6);
    const il = calculateInsertionLossDb(abcd, 50, 50);
    assert.ok(Math.abs(il - 20) < 0.05);
  });

  it('TEST 8 — unit conversion', () => {
    const a = convertPiAttenuator(createEmptyInput());
    const b = convertPiAttenuator({
      ...createEmptyInput(),
      z0: '0.05',
      z0Unit: 'kohm',
    });
    assert.ok(!('error' in a) && !('error' in b));
    if ('error' in a || 'error' in b) return;
    assert.ok(Math.abs(a.r1Ohm - b.r1Ohm) < 1e-6);
    assert.equal(toOhms(1, 'kohm'), 1000);
    assert.equal(toOhms(500, 'mohm'), 0.5);
  });

  it('TEST 9 — validation', () => {
    const blank = evaluatePiAttenuator(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.attenuationDb);

    const zero = evaluatePiAttenuator({
      ...createEmptyInput(),
      attenuationDb: '0',
    });
    assert.equal(zero.result, null);

    const impossible = evaluatePiAttenuator({
      ...createEmptyInput(),
      mode: 'unequal',
      sourceZ: '50',
      loadZ: '500',
      attenuationDb: '1',
    });
    assert.equal(impossible.result, null);
  });

  it('ratios and power ratios', () => {
    assert.equal(calculateAttenuationRatio(20), 10);
    assert.equal(calculatePowerRatio(20), 100);
    assert.equal(calculateAttenuationRatio(40), 100);
  });

  it('defaults evaluate', () => {
    const e = evaluatePiAttenuator(createEmptyInput());
    assert.equal(Object.keys(e.errors).length, 0);
    assert.ok(e.result != null);
    assert.ok(e.result?.inputMatchOk);
    assert.ok(e.result?.outputMatchOk);
  });
});

{
  const pad = calculateEqualImpedancePi(
    WORKED_EXAMPLE.inputs.z0,
    WORKED_EXAMPLE.inputs.attenuationDb,
  );
  assert.ok(Math.abs(pad.r1 - WORKED_EXAMPLE.outputs.r1) < 1e-6);
  assert.ok(Math.abs(pad.r2 - WORKED_EXAMPLE.outputs.r2) < 1e-6);
  assert.ok(Math.abs(pad.r3 - WORKED_EXAMPLE.outputs.r3) < 1e-6);
  assert.equal(pad.k, WORKED_EXAMPLE.outputs.k);
}
