import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  inchesTo,
  maxSpanForSize,
  recommendSizeForOpening,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Door header chart', () => {
  it('4x4 → 48 in = 1.2192 m', () => {
    const r = maxSpanForSize('4x4', 'm');
    assert.equal(r.maxSpanIn, 48);
    assert.equal(r.maxSpanDisplay, 1.2192);
    assert.equal(inchesTo('m', 48), 1.2192);
  });

  it('recommends smallest size for opening', () => {
    assert.equal(recommendSizeForOpening(50, 'in').recommendedSize, '4x6');
    assert.equal(recommendSizeForOpening(48, 'in').recommendedSize, '4x4');
    assert.equal(recommendSizeForOpening(200, 'in').recommendedSize, null);
  });

  it('locks WORKED_EXAMPLE to engine output', () => {
    const r = maxSpanForSize(
      WORKED_EXAMPLE.inputs.size,
      WORKED_EXAMPLE.inputs.spanUnit,
    );
    assert.equal(r.maxSpanIn, WORKED_EXAMPLE.outputs.maxSpanIn);
    assert.ok(
      Math.abs(r.maxSpanDisplay - WORKED_EXAMPLE.outputs.maxSpanDisplay) <
        1e-6,
    );
    assert.equal(r.spanUnit, WORKED_EXAMPLE.outputs.spanUnit);
    assert.equal(r.recommendedSize, WORKED_EXAMPLE.outputs.recommendedSize);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
