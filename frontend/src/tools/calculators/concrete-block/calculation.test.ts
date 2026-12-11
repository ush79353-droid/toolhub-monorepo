import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteBlock } from './calculation';

describe('concrete-block', () => {
  it('Omni sample 10×50 ft with 16×8 in → 563 blocks', () => {
    const wallAreaM2 = 10 * 0.3048 * (50 * 0.3048);
    const blockH = 8 * 0.0254;
    const blockW = 16 * 0.0254;
    const r = calculateConcreteBlock({
      wallAreaM2,
      blockHeightM: blockH,
      blockWidthM: blockW,
      pricePerBlockPkr: 1.5,
    });
    assert.equal(r.blocksNeeded, 563);
    assert.equal(r.mortarBags, 17);
    assert.ok(Math.abs((r.totalCostPkr ?? 0) - 844.5) < 1e-9);
  });

  it('10 m² with exact 16×8 in face → ceil → 122 blocks', () => {
    // Omni FAQ rounds face to 0.0826 m² → 121; exact 16×8 in → 0.08258048 m² → 122
    const r = calculateConcreteBlock({
      wallAreaM2: 10,
      blockHeightM: 8 * 0.0254,
      blockWidthM: 16 * 0.0254,
    });
    assert.equal(r.blocksNeeded, 122);
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateConcreteBlock({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.wallAreaM2 - WORKED_EXAMPLE.outputs.wallAreaM2) < 1e-6);
  assert.ok(Math.abs(r.blockAreaM2 - WORKED_EXAMPLE.outputs.blockAreaM2) < 1e-6);
  assert.equal(r.blocksNeeded, WORKED_EXAMPLE.outputs.blocksNeeded);
  assert.equal(r.mortarBags, WORKED_EXAMPLE.outputs.mortarBags);
  assert.ok(Math.abs((r.totalCostPkr ?? 0) - WORKED_EXAMPLE.outputs.totalCostPkr) < 1e-6);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
