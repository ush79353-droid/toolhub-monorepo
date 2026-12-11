import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateKDRatio,
  calculateKDARatio,
  calculateRequiredKillsForTargetKD,
  generateKdResult,
} from './calculation';
import { evaluateKd } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('benchmarks', () => {
  it('10/5/0 → KD 2.00 KDA 2.00', () => {
    const r = generateKdResult({
      kills: 10,
      deaths: 5,
      assists: 0,
      targetKd: null,
    });
    assert.equal(r.kd.display, '2.00');
    assert.equal(r.kda.display, '2.00');
  });

  it('5/6/7 → KD 0.83 KDA 2.00', () => {
    const r = generateKdResult({
      kills: 5,
      deaths: 6,
      assists: 7,
      targetKd: null,
    });
    assert.equal(r.kd.display, '0.83');
    assert.equal(r.kda.display, '2.00');
  });

  it('25/10/15 → KD 2.50 KDA 4.00', () => {
    const r = generateKdResult({
      kills: 25,
      deaths: 10,
      assists: 15,
      targetKd: null,
    });
    assert.equal(r.kd.display, '2.50');
    assert.equal(r.kda.display, '4.00');
    assert.equal(r.killDeathDifference, 15);
    assert.equal(r.totalContributions, 40);
  });

  it('0/5/0 → 0.00', () => {
    const r = generateKdResult({
      kills: 0,
      deaths: 5,
      assists: 0,
      targetKd: null,
    });
    assert.equal(r.kd.display, '0.00');
    assert.equal(r.kda.display, '0.00');
  });

  it('10/0/5 → ∞', () => {
    assert.equal(calculateKDRatio(10, 0).display, '∞');
    assert.equal(calculateKDARatio(10, 0, 5).display, '∞');
  });

  it('0/0/0 → N/A', () => {
    assert.equal(calculateKDRatio(0, 0).display, 'N/A');
    assert.equal(calculateKDARatio(0, 0, 0).display, 'N/A');
  });
});

describe('target and validation', () => {
  it('target KD 3 with 20/10 → 10 additional', () => {
    assert.equal(calculateRequiredKillsForTargetKD(20, 10, 3), 10);
  });

  it('defaults evaluate 2.50 / 4.00', () => {
    const { result, errors } = evaluateKd(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.kd.display, '2.50');
    assert.equal(result?.kda.display, '4.00');
  });

  it('rejects negative kills', () => {
    const input = createEmptyInput();
    input.kills = '-1';
    const { result, errors } = evaluateKd(input);
    assert.equal(result, null);
    assert.ok(errors.kills);
  });
});

{
  const worked = generateKdResult({
    kills: WORKED_EXAMPLE.inputs.kills,
    deaths: WORKED_EXAMPLE.inputs.deaths,
    assists: WORKED_EXAMPLE.inputs.assists,
    targetKd: WORKED_EXAMPLE.inputs.targetKd,
  });
  assert.ok(Math.abs((worked.kd.value ?? NaN) - WORKED_EXAMPLE.outputs.kdValue) < 1e-6);
  assert.equal(worked.kd.display, WORKED_EXAMPLE.outputs.kdDisplay);
  assert.ok(Math.abs((worked.kda.value ?? NaN) - WORKED_EXAMPLE.outputs.kdaValue) < 1e-6);
  assert.equal(worked.kda.display, WORKED_EXAMPLE.outputs.kdaDisplay);
  assert.equal(worked.killDeathDifference, WORKED_EXAMPLE.outputs.killDeathDifference);
  assert.equal(worked.totalContributions, WORKED_EXAMPLE.outputs.totalContributions);
  assert.equal(worked.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('kd-ratio/calculation.test.ts: ok');
