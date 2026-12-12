import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateReduceYourPlastic } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateReduceYourPlastic', () => {
  it('no items enabled → null', () => {
    assert.equal(calculateReduceYourPlastic(createDefaultInput()), null);
  });

  it('PET 7/week → 0/week saves Omni weekly bottle mass', () => {
    const input = createDefaultInput();
    input.petBottles = { enabled: true, current: '7', goal: '0' };
    const r = calculateReduceYourPlastic(input);
    assert.ok(r);
    // 7/week = 1/day * 36g * 365.25 / 1000
    const expected = (1 * 36 * 365.25) / 1000;
    assert.ok(Math.abs(r.savedKgPerYear - expected) < 0.001);
    assert.ok(Math.abs(r.beforeKgPerYear - expected) < 0.001);
    assert.equal(r.afterKgPerYear, 0);
  });
});

{
  const input = createDefaultInput();
  input.petBottles = { ...WORKED_EXAMPLE.inputs.petBottles };
  const actual = calculateReduceYourPlastic(input);
  assert.ok(actual);
  assert.ok(
    Math.abs(actual.beforeKgPerYear - WORKED_EXAMPLE.outputs.beforeKgPerYear) <
      1e-6
  );
  assert.equal(actual.afterKgPerYear, WORKED_EXAMPLE.outputs.afterKgPerYear);
  assert.ok(
    Math.abs(actual.savedKgPerYear - WORKED_EXAMPLE.outputs.savedKgPerYear) <
      1e-6
  );
  assert.ok(
    Math.abs(actual.savedLifetimeKg - WORKED_EXAMPLE.outputs.savedLifetimeKg) <
      1e-6
  );
}
