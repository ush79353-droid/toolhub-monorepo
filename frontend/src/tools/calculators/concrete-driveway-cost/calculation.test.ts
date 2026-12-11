import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateConcreteDrivewayCost } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('concrete-driveway-cost', () => {
  it('Omni 100×4 m ×15 cm → 60/32 m³, ~2556 m rebar, 426 pcs, 208 m forms', () => {
    const r = calculateConcreteDrivewayCost({
      lengthM: 100,
      widthM: 4,
      depthM: 0.15,
      gravelDepthM: 0.08,
      edgeRebarSpacingM: 0.08,
      rebarSpacingM: 0.3,
      singleRebarLengthM: 6,
      priceConcretePkrM3: 90,
      priceGravelPkrM3: 15,
      priceRebarPkrM: 2,
      priceFormsPkrM: 0.8,
    });
    assert.equal(r.concreteM3, 60);
    assert.equal(r.gravelM3, 32);
    assert.ok(Math.abs(r.rebarLengthM - 2555.904) < 0.01);
    assert.ok(Math.abs(r.rebarPieces - 425.984) < 0.01);
    assert.equal(r.formsLengthM, 208);
    assert.equal(r.costConcretePkr, 5400);
    assert.equal(r.costGravelPkr, 480);
    assert.ok(Math.abs((r.costRebarPkr ?? 0) - 5111.808) < 0.02);
    assert.equal(r.costFormsPkr, 166.4);
  });
});

{
  const r = calculateConcreteDrivewayCost({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.concreteM3, WORKED_EXAMPLE.outputs.concreteM3);
  assert.equal(r.gravelM3, WORKED_EXAMPLE.outputs.gravelM3);
  assert.ok(Math.abs(r.rebarLengthM - WORKED_EXAMPLE.outputs.rebarLengthM) < 1e-6);
  assert.ok(Math.abs(r.rebarPieces - WORKED_EXAMPLE.outputs.rebarPieces) < 1e-6);
  assert.equal(r.formsLengthM, WORKED_EXAMPLE.outputs.formsLengthM);
  assert.equal(r.costConcretePkr, WORKED_EXAMPLE.outputs.costConcretePkr);
  assert.equal(r.costGravelPkr, WORKED_EXAMPLE.outputs.costGravelPkr);
  assert.equal(r.costRebarPkr, WORKED_EXAMPLE.outputs.costRebarPkr);
  assert.equal(r.costFormsPkr, WORKED_EXAMPLE.outputs.costFormsPkr);
  assert.equal(r.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
