import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRectangleFencePerimeter } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rectangle-fence-perimeter', () => {
  it('matches Omni 30 × 20 → perimeter 100', () => {
    const r = calculateRectangleFencePerimeter({
      lengthM: 30,
      widthM: 20,
      gateWidthM: 0,
    });
    assert.equal(r.areaM2, 600);
    assert.equal(r.areaHa, 0.06);
    assert.equal(r.perimeterM, 100);
  });

  it('subtracts gate opening when provided', () => {
    const r = calculateRectangleFencePerimeter({
      lengthM: 30,
      widthM: 20,
      gateWidthM: 2,
    });
    assert.equal(r.perimeterM, 98);
  });
});

{
  const actual = calculateRectangleFencePerimeter(WORKED_EXAMPLE.inputs);
  assert.equal(actual.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.ok(Math.abs(actual.areaHa - WORKED_EXAMPLE.outputs.areaHa) < 1e-6);
  assert.equal(actual.perimeterM, WORKED_EXAMPLE.outputs.perimeterM);
  assert.equal(actual.gateWidthM, WORKED_EXAMPLE.outputs.gateWidthM);
}
