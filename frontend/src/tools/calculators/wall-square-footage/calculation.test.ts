import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWallSquareFootage } from './calculation';

describe('wall-square-footage', () => {
  it('4×5 m rectangle × 2.5 m height, no openings → 45 m²', () => {
    const r = calculateWallSquareFootage({
      shape: 'rectangle',
      wall1M: 4,
      wall2M: 5,
      ceilingHeightM: 2.5,
      doorCount: 0,
      windowCount: 0,
      doorAreaM2: 1.95,
      windowAreaM2: 1.11,
    });
    assert.equal(r.perimeterM, 18);
    assert.equal(r.wallFootageM2, 45);
  });

  it('subtracts Omni default door and window areas', () => {
    const r = calculateWallSquareFootage({
      shape: 'square',
      wall1M: 4,
      ceilingHeightM: 2.5,
      doorCount: 1,
      windowCount: 2,
      doorAreaM2: 1.95,
      windowAreaM2: 1.11,
    });
    // P=16; gross=40; openings=1.95+2.22=4.17; net=35.83
    assert.ok(Math.abs(r.wallFootageM2 - 35.83) < 1e-6);
  });
});
