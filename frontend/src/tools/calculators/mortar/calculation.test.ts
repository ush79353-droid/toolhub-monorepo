import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMortar } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('mortar', () => {
  it('Omni FAQ 5000 bricks / yield 24 → 209 bags', () => {
    const r = calculateMortar({
      unit: 'bricks',
      count: 5000,
      yieldPerBag: 24,
      bagWeightKg: 36.2874,
    });
    assert.equal(r.bags, 209);
    assert.ok(Math.abs(r.totalWeightKg! - 209 * 36.2874) < 1e-6);
  });

  it('default brick yield 40', () => {
    const r = calculateMortar({
      unit: 'bricks',
      count: 40,
      yieldPerBag: 40,
    });
    assert.equal(r.bags, 1);
    assert.equal(r.totalWeightKg, null);
  });

  it('rejects zero yield', () => {
    assert.throws(() =>
      calculateMortar({ unit: 'blocks', count: 10, yieldPerBag: 0 }),
    );
  });

  it('worked example matches engine', () => {
    const example = calculateMortar({
      unit: WORKED_EXAMPLE.inputs.unit,
      count: WORKED_EXAMPLE.inputs.count,
      yieldPerBag: WORKED_EXAMPLE.inputs.yieldPerBag,
      bagWeightKg: WORKED_EXAMPLE.inputs.bagWeightKg,
    });
    assert.equal(example.bags, WORKED_EXAMPLE.outputs.bags);
    assert.ok(Math.abs(example.bagWeightKg! - WORKED_EXAMPLE.outputs.bagWeightKg) < 1e-6);
    assert.ok(Math.abs(example.totalWeightKg! - WORKED_EXAMPLE.outputs.totalWeightKg) < 1e-6);
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
