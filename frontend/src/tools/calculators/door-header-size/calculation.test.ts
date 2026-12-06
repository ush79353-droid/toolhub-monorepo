import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  inchesTo,
  maxSpanForSize,
  recommendSizeForOpening,
} from './calculation';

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
});
