import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePertEstimate,
  calculatePertStandardDeviation,
  calculateZScore,
  fromHours,
  generatePertResult,
  standardNormalCDF,
  toHours,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluatePert } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pert-calculator', () => {
  it('TE and SD for 5/6/9 days', () => {
    const o = toHours(5, 'days');
    const m = toHours(6, 'days');
    const p = toHours(9, 'days');
    const teH = calculatePertEstimate(o, m, p);
    const sdH = calculatePertStandardDeviation(o, p);
    assert.ok(Math.abs(fromHours(teH, 'days') - 38 / 6) < 1e-9);
    assert.ok(Math.abs(fromHours(sdH, 'days') - 4 / 6) < 1e-9);

    const r = generatePertResult({
      optimisticHours: o,
      mostProbableHours: m,
      pessimisticHours: p,
      desiredHours: toHours(7, 'days'),
      displayUnit: 'days',
    });
    assert.equal(r.teLabel, '6.33 days');
    assert.equal(r.sdLabel, '0.67 days');
    assert.ok(r.zScore != null && Math.abs(r.zScore - 1) < 1e-9);
    assert.ok(r.probability != null);
    assert.ok(Math.abs(r.probability - standardNormalCDF(1)) < 1e-12);
    assert.match(r.probabilityLabel, /^84\.13%/);
  });

  it('Φ(0)=0.5; Φ(1)≈0.8413', () => {
    assert.equal(standardNormalCDF(0), 0.5);
    assert.ok(Math.abs(standardNormalCDF(1) - 0.841344746) < 1e-6);
  });

  it('zero variance: no Z / probability', () => {
    const h = toHours(6, 'days');
    const r = generatePertResult({
      optimisticHours: h,
      mostProbableHours: h,
      pessimisticHours: h,
      desiredHours: h,
      displayUnit: 'days',
    });
    assert.equal(r.sdDisplay, 0);
    assert.equal(r.zeroVariance, true);
    assert.equal(r.zScore, null);
    assert.equal(r.probability, null);
  });

  it('rejects O > M and missing fields', () => {
    const bad = evaluatePert({
      ...createEmptyInput(),
      optimistic: '10',
      mostProbable: '6',
      pessimistic: '9',
    });
    assert.equal(bad.result, null);
    assert.ok(bad.errors.optimistic);

    const blank = evaluatePert({
      ...createEmptyInput(),
      optimistic: '',
    });
    assert.equal(blank.result, null);
    assert.ok(blank.errors.optimistic);
  });

  it('mixed units normalize before ordering check', () => {
    // 48 hours = 2 days; M=3 days; P=1 week → valid
    const ok = evaluatePert({
      ...createEmptyInput(),
      optimistic: '48',
      optimisticUnit: 'hours',
      mostProbable: '3',
      mostProbableUnit: 'days',
      pessimistic: '1',
      pessimisticUnit: 'weeks',
      desired: '',
    });
    assert.ok(ok.result);
    assert.equal(ok.result!.desiredHours, null);
  });

  it('Z throws when SD is 0', () => {
    assert.throws(() => calculateZScore(7, 6, 0));
  });
});

{
  const example = generatePertResult({
    optimisticHours: toHours(WORKED_EXAMPLE.inputs.optimisticDays, 'days'),
    mostProbableHours: toHours(WORKED_EXAMPLE.inputs.mostProbableDays, 'days'),
    pessimisticHours: toHours(WORKED_EXAMPLE.inputs.pessimisticDays, 'days'),
    desiredHours: toHours(WORKED_EXAMPLE.inputs.desiredDays, 'days'),
    displayUnit: WORKED_EXAMPLE.inputs.displayUnit,
  });
  assert.ok(Math.abs(example.teDisplay - WORKED_EXAMPLE.outputs.teDisplay) < 1e-6);
  assert.ok(Math.abs(example.sdDisplay - WORKED_EXAMPLE.outputs.sdDisplay) < 1e-6);
  assert.equal(example.teLabel, WORKED_EXAMPLE.outputs.teLabel);
  assert.equal(example.sdLabel, WORKED_EXAMPLE.outputs.sdLabel);
  assert.ok(example.zScore != null);
  assert.ok(Math.abs(example.zScore - WORKED_EXAMPLE.outputs.zScore) < 1e-6);
  assert.ok(example.probability != null);
  assert.ok(Math.abs(example.probability - WORKED_EXAMPLE.outputs.probability) < 1e-6);
  assert.equal(example.probabilityLabel, WORKED_EXAMPLE.outputs.probabilityLabel);
}

console.log('pert calculation.test.ts: worked-example ok');
