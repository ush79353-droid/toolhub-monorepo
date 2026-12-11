import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateOneRepMax,
  epleyOneRm,
  nscaOneRm,
  NSCA_COEFFICIENTS,
} from './calculation';
import { validateOneRepMaxInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';


describe('One-rep max formulas', () => {
  it('Epley: 100 × 5 → 116.7', () => {
    assert.equal(epleyOneRm(100, 5), 100 * (1 + 5 / 30));
    const result = calculateOneRepMax({
      lift: 'notSpecified',
      weight: '100',
      unit: 'kg',
      reps: '5',
      displayMode: 'percentages',
    });
    assert.ok(result);
    assert.equal(result!.oneRm, 116.7);
    assert.match(result!.methodLabel, /Epley/i);
  });

  it('one rep returns the load', () => {
    assert.equal(epleyOneRm(225, 1), 225);
    assert.equal(nscaOneRm(225, 1, 'bench'), 225);
  });

  it('NSCA bench 5 reps uses 1.15', () => {
    assert.equal(NSCA_COEFFICIENTS.bench[5], 1.15);
    assert.ok(Math.abs(nscaOneRm(100, 5, 'bench') - 115) < 1e-9);
  });

  it('NSCA squat / deadlift sample coeffs', () => {
    assert.equal(NSCA_COEFFICIENTS.squat[10], 1.41);
    assert.equal(NSCA_COEFFICIENTS.deadlift[5], 1.164);
  });

  it('repetitions table includes 1..10 for NSCA lifts', () => {
    const result = calculateOneRepMax({
      lift: 'deadlift',
      weight: '150',
      unit: 'lb',
      reps: '3',
      displayMode: 'repetitions',
    });
    assert.ok(result);
    assert.equal(result!.rows.length, 10);
    assert.equal(result!.rows[0]?.reps, 1);
  });
});

describe('one-rep max validation', () => {
  it('empty → no result', () => {
    const v = validateOneRepMaxInput(createDefaultInput());
    assert.equal(v.result, null);
  });

  it('NSCA rejects reps > 10', () => {
    const v = validateOneRepMaxInput({
      lift: 'squat',
      weight: '100',
      unit: 'kg',
      reps: '11',
      displayMode: 'percentages',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.reps);
  });
});

{
  const example = calculateOneRepMax({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.ok(Math.abs(example!.oneRm - WORKED_EXAMPLE.outputs.oneRm) < 1e-6);
  assert.equal(example!.unit, WORKED_EXAMPLE.outputs.unit);
  assert.equal(example!.methodLabel, WORKED_EXAMPLE.outputs.methodLabel);
}
