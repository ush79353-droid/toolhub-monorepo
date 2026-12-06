import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFencePostDepth } from './calculation';

describe('fence-post-depth', () => {
  it('matches Omni 6 ft @ 0.33 example', () => {
    const heightM = 6 * 0.3048;
    const r = calculateFencePostDepth({ heightM, ratio: 0.33 });
    const depth = Math.round(heightM * 0.33 * 1e4) / 1e4;
    const length = Math.round(heightM * 1.33 * 1e4) / 1e4;
    assert.equal(r.depthM, depth);
    assert.equal(r.postLengthM, length);
  });

  it('chart row: 1.83 m height → depth 0.6039 m @ 0.33', () => {
    const r = calculateFencePostDepth({ heightM: 1.83, ratio: 0.33 });
    assert.equal(r.depthM, 0.6039);
    assert.equal(r.postLengthM, 2.4339);
  });
});
