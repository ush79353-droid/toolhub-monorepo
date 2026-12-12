import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFromLengthAndThreads,
  calculateFromTpiOnly,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('thread-pitch', () => {
  it('Omni FAQ: 2 in × 48 threads → P=1/24 in', () => {
    const r = calculateFromLengthAndThreads(2, 48);
    assert.equal(r.pitchIn, Math.round((2 / 48) * 1e6) / 1e6);
    assert.equal(r.tpi, 24);
  });

  it('TPI 10 → pitch 0.1 in', () => {
    const r = calculateFromTpiOnly(10);
    assert.equal(r.pitchIn, 0.1);
  });

  it('rejects non-positive length', () => {
    assert.throws(() => calculateFromLengthAndThreads(0, 10));
  });
});

const example = calculateFromLengthAndThreads(
  WORKED_EXAMPLE.inputs.lengthIn,
  WORKED_EXAMPLE.inputs.threads,
);
assert.equal(example.lengthIn, WORKED_EXAMPLE.outputs.lengthIn);
assert.equal(example.threads, WORKED_EXAMPLE.outputs.threads);
assert.equal(example.tpi, WORKED_EXAMPLE.outputs.tpi);
assert.ok(Math.abs(example.pitchIn - WORKED_EXAMPLE.outputs.pitchIn) < 1e-6);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
