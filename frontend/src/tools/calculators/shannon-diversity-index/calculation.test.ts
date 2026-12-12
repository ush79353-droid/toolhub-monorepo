import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  NATURAL_LOG_BASE,
  calculateShannonDiversityIndex,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateShannonDiversityIndex', () => {
  it('empty → null', () => {
    assert.equal(calculateShannonDiversityIndex([], NATURAL_LOG_BASE), null);
  });

  it('equal abundances: H′ = ln(S)', () => {
    const r = calculateShannonDiversityIndex([10, 10, 10], NATURAL_LOG_BASE, 6);
    assert.ok(r);
    const expected = Math.log(3);
    assert.ok(Math.abs(r.shannon - Number(expected.toPrecision(6))) < 1e-9);
    assert.equal(r.evenness, 1);
    assert.equal(r.richness, 3);
  });

  it('ignores zeros', () => {
    const r = calculateShannonDiversityIndex([5, 0, 5], NATURAL_LOG_BASE, 6);
    assert.ok(r);
    assert.equal(r.richness, 2);
    assert.ok(Math.abs(r.shannon - Number(Math.log(2).toPrecision(6))) < 1e-9);
  });

  it('worked example lock', () => {
    const example = calculateShannonDiversityIndex(
      [...WORKED_EXAMPLE.inputs.abundances],
      WORKED_EXAMPLE.inputs.logBase,
      WORKED_EXAMPLE.inputs.precision,
    );
    assert.ok(example);
    assert.ok(Math.abs(example.shannon - WORKED_EXAMPLE.outputs.shannon) < 1e-6);
    assert.equal(example.evenness, WORKED_EXAMPLE.outputs.evenness);
    assert.equal(example.richness, WORKED_EXAMPLE.outputs.richness);
    assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
