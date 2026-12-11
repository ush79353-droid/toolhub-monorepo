import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  US_GAL_PER_FT3,
  calculateGallonsPerSquareFoot,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('gallons-per-square-foot', () => {
  it('100 ft² × 1 ft → ≈748.05 US gal', () => {
    const r = calculateGallonsPerSquareFoot({ areaFt2: 100, heightFt: 1 });
    assert.equal(r.volumeGal, Math.round(100 * US_GAL_PER_FT3 * 1e6) / 1e6);
    assert.equal(r.galPerFt2, Math.round(US_GAL_PER_FT3 * 1e6) / 1e6);
  });
});

{
  const example = calculateGallonsPerSquareFoot(WORKED_EXAMPLE.inputs);
  assert.equal(example.areaFt2, WORKED_EXAMPLE.outputs.areaFt2);
  assert.equal(example.heightFt, WORKED_EXAMPLE.outputs.heightFt);
  assert.ok(Math.abs(example.volumeGal - WORKED_EXAMPLE.outputs.volumeGal) < 1e-6);
  assert.ok(Math.abs(example.galPerFt2 - WORKED_EXAMPLE.outputs.galPerFt2) < 1e-6);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
