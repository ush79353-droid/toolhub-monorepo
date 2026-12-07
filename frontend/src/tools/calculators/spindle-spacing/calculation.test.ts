import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSpindleSpacing } from './calculation';

describe('spindle-spacing', () => {
  it('matches Omni 75 cm / 2 cm / 10 cm sample', () => {
    const r = calculateSpindleSpacing({
      insideDistanceCm: 75,
      spindleWidthCm: 2,
      maxSpacingCm: 10,
      spacingOption: 'both',
    });
    assert.equal(r.spindleCount, 6);
    assert.equal(r.evenSpacingCm, 9);
    assert.equal(r.centeredEndSpacingCm, 6.5);
    assert.equal(r.centeredGapCm, 10);
  });

  it('FAQ 200 cm / 3 cm / 10 cm → 15 spindles', () => {
    const r = calculateSpindleSpacing({
      insideDistanceCm: 200,
      spindleWidthCm: 3,
      maxSpacingCm: 10,
      spacingOption: 'evenly',
    });
    assert.equal(r.spindleCount, 15);
    assert.ok(Math.abs(r.evenSpacingCm! - 155 / 16) < 1e-9);
  });
});
