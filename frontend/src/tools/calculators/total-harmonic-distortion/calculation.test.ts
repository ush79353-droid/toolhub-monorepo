import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  attenuationDbToThdPercent,
  formatDb,
  formatThdPercent,
  generateThdResult,
  thdPercentToAttenuationDb,
} from './calculation';
import { evaluateThd } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, eps = 1e-10) {
  assert.ok(
    Math.abs(actual - expected) < eps,
    `expected ${expected}, got ${actual}`
  );
}

describe('THD ↔ dB math', () => {
  it('TEST 1 — THD 1% → −40 dB', () => {
    approx(thdPercentToAttenuationDb(1), -40);
  });

  it('TEST 2 — THD 0.1% → −60 dB', () => {
    approx(thdPercentToAttenuationDb(0.1), -60);
  });

  it('TEST 3 — THD 10% → −20 dB', () => {
    approx(thdPercentToAttenuationDb(10), -20);
  });

  it('TEST 4 — −40 dB → 1%', () => {
    approx(attenuationDbToThdPercent(-40), 1);
  });

  it('TEST 5 — −60 dB → 0.1%', () => {
    approx(attenuationDbToThdPercent(-60), 0.1);
  });

  it('TEST 6 — −20 dB → 10%', () => {
    approx(attenuationDbToThdPercent(-20), 10);
  });

  it('TEST 7 — THD 100% → 0 dB', () => {
    approx(thdPercentToAttenuationDb(100), 0);
  });

  it('round-trip preserves ratio', () => {
    const db = thdPercentToAttenuationDb(2.5);
    approx(attenuationDbToThdPercent(db), 2.5, 1e-12);
  });
});

describe('evaluateThd two-way + validation', () => {
  it('THD drives attenuation string', () => {
    const { next, result, errors } = evaluateThd({
      ...createEmptyInput(),
      thdPercent: '1',
      lastEdited: 'thdPercent',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(next.attenuationDb, formatDb(-40));
    assert.equal(result?.zeroDistortion, false);
    approx(result!.attenuationDb!, -40);
  });

  it('attenuation drives THD string', () => {
    const { next, result } = evaluateThd({
      ...createEmptyInput(),
      attenuationDb: '-60',
      lastEdited: 'attenuationDb',
    });
    assert.equal(next.thdPercent, formatThdPercent(0.1));
    approx(result!.thdPercent!, 0.1);
  });

  it('TEST 8 — zero THD → zero-distortion state', () => {
    const { next, result, errors } = evaluateThd({
      ...createEmptyInput(),
      thdPercent: '0',
      lastEdited: 'thdPercent',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(next.attenuationDb, '');
    assert.equal(result?.zeroDistortion, true);
    assert.equal(result?.thdPercent, 0);
    assert.equal(result?.attenuationDb, null);
  });

  it('TEST 9 — negative THD rejected', () => {
    const { errors, result } = evaluateThd({
      ...createEmptyInput(),
      thdPercent: '-1',
      lastEdited: 'thdPercent',
    });
    assert.ok(errors.thdPercent);
    assert.equal(result, null);
  });

  it('TEST 10 — empty input', () => {
    const { result } = evaluateThd({
      ...createEmptyInput(),
      thdPercent: '',
      lastEdited: 'thdPercent',
    });
    assert.equal(result, null);
  });

  it('TEST 11 — invalid characters', () => {
    const { errors, result } = evaluateThd({
      ...createEmptyInput(),
      attenuationDb: 'abc',
      lastEdited: 'attenuationDb',
    });
    assert.ok(errors.attenuationDb);
    assert.equal(result, null);
  });

  it('TEST 12/13 — very small / decimal THD', () => {
    const { result } = evaluateThd({
      ...createEmptyInput(),
      thdPercent: '0.001',
      lastEdited: 'thdPercent',
    });
    approx(result!.attenuationDb!, -100);
  });
});

{
  const attenuationDb = thdPercentToAttenuationDb(
    WORKED_EXAMPLE.inputs.thdPercent
  );
  assert.ok(
    Math.abs(attenuationDb - WORKED_EXAMPLE.outputs.attenuationDb) < 1e-6
  );
  assert.equal(formatDb(attenuationDb), WORKED_EXAMPLE.outputs.formatDb);
  assert.equal(
    formatThdPercent(WORKED_EXAMPLE.inputs.thdPercent),
    WORKED_EXAMPLE.outputs.formatThdPercent
  );
  const result = generateThdResult({
    attenuationDb,
    thdPercent: WORKED_EXAMPLE.inputs.thdPercent,
    zeroDistortion: false,
  });
  assert.equal(result.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
  assert.equal(result.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}
