import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateIdealLM317Output,
  calculateLM317Output,
  calculateLM317R1,
  calculateLM317R2,
  convertLm317,
  normalizeResistance,
  voltageHeadroomWarning,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateLm317 } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const VREF = 1.25;
const IADJ = 50e-6;

describe('lm317', () => {
  it('TEST 1 — defaults full & ideal', () => {
    const ideal = calculateIdealLM317Output(240, 1200, VREF);
    const full = calculateLM317Output(240, 1200, VREF, IADJ);
    assert.ok(Math.abs(ideal - 7.5) < 1e-9);
    assert.ok(Math.abs(full - 7.56) < 1e-9);

    const r = convertLm317({
      mode: 'vout',
      equation: 'full',
      r1Ohm: 240,
      r2Ohm: 1200,
      vTarget: 0,
      vin: null,
      vref: VREF,
      iadjA: IADJ,
    });
    assert.ok(!('error' in r));
    assert.ok(Math.abs(r.vout - 7.56) < 1e-9);
  });

  it('TEST 2 — 5 V ideal', () => {
    const ideal = calculateIdealLM317Output(240, 720, VREF);
    const full = calculateLM317Output(240, 720, VREF, IADJ);
    assert.ok(Math.abs(ideal - 5) < 1e-9);
    assert.ok(Math.abs(full - 5.036) < 1e-9);
  });

  it('TEST 3 — zero Iadj', () => {
    const v = calculateLM317Output(240, 1200, VREF, 0);
    assert.ok(Math.abs(v - 7.5) < 1e-9);
  });

  it('TEST 4 — kiloohm normalization', () => {
    assert.equal(normalizeResistance(0.24, 'kohm'), 240);
    assert.equal(normalizeResistance(1.2, 'kohm'), 1200);
    const r = convertLm317({
      mode: 'vout',
      equation: 'full',
      r1Ohm: normalizeResistance(0.24, 'kohm'),
      r2Ohm: normalizeResistance(1.2, 'kohm'),
      vTarget: 0,
      vin: null,
      vref: VREF,
      iadjA: IADJ,
    });
    assert.ok(!('error' in r));
    assert.ok(Math.abs(r.vout - 7.56) < 1e-9);
  });

  it('TEST 5 — required R2', () => {
    const r2 = calculateLM317R2(240, 7.56, VREF, IADJ);
    assert.ok(typeof r2 === 'number');
    assert.ok(Math.abs(r2 - 1200) < 1e-6);
  });

  it('required R1 round-trip', () => {
    const r1 = calculateLM317R1(1200, 7.56, VREF, IADJ);
    assert.ok(typeof r1 === 'number');
    assert.ok(Math.abs(r1 - 240) < 1e-6);
  });

  it('TEST 6 — invalid R1', () => {
    const { errors, result } = evaluateLm317({
      ...createEmptyInput(),
      r1: '0',
    });
    assert.ok(errors.r1);
    assert.equal(result, null);
  });

  it('TEST 7 — negative R2', () => {
    const { errors, result } = evaluateLm317({
      ...createEmptyInput(),
      r2: '-10',
    });
    assert.ok(errors.r2);
    assert.equal(result, null);
  });

  it('TEST 8 — low Vin warning', () => {
    const w = voltageHeadroomWarning(8, 7.56);
    assert.ok(w);
    assert.match(w!, /dropout|headroom|not above/i);
  });

  it('TEST 10 — MΩ unit', () => {
    assert.equal(normalizeResistance(0.00024, 'mohm'), 240);
  });

  it('defaults evaluate', () => {
    const { result, errors } = evaluateLm317(createEmptyInput());
    assert.equal(errors.form, undefined);
    assert.ok(result);
    assert.ok(Math.abs(result.vout - 7.56) < 1e-6);
  });

  it('locks WORKED_EXAMPLE to engine output', () => {
    const r = convertLm317({ ...WORKED_EXAMPLE.inputs });
    assert.ok(!('error' in r));
    assert.ok(Math.abs(r.vout - WORKED_EXAMPLE.outputs.vout) < 1e-6);
    assert.ok(Math.abs(r.voutIdeal - WORKED_EXAMPLE.outputs.voutIdeal) < 1e-6);
    assert.ok(
      Math.abs(r.iadjContributionV - WORKED_EXAMPLE.outputs.iadjContributionV) < 1e-6,
    );
    assert.equal(r.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
  });
});
