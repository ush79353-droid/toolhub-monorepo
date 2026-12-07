import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFt2Yd3 } from './calculation';

describe('ft2-yd3', () => {
  it('54 ft² × 6 in → 1 yd³', () => {
    const r = calculateFt2Yd3({ areaFt2: 54, depthIn: 6 });
    assert.equal(r.volumeYd3, 1);
  });

  it('solves depth from area and volume', () => {
    const r = calculateFt2Yd3({ areaFt2: 54, volumeYd3: 1 });
    assert.equal(r.depthIn, 6);
  });
});
