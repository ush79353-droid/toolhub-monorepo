import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSpindleSpacing } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('locks WORKED_EXAMPLE', () => {
    const r = calculateSpindleSpacing({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.spindleCount, WORKED_EXAMPLE.outputs.spindleCount);
    assert.equal(r.unitLengthCm, WORKED_EXAMPLE.outputs.unitLengthCm);
    assert.equal(r.evenSpacingCm, WORKED_EXAMPLE.outputs.evenSpacingCm);
    assert.equal(
      r.centeredEndSpacingCm,
      WORKED_EXAMPLE.outputs.centeredEndSpacingCm,
    );
    assert.equal(r.centeredGapCm, WORKED_EXAMPLE.outputs.centeredGapCm);
  });
});
