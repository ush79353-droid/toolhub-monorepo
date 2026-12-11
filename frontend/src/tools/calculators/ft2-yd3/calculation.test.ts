import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFt2Yd3 } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ft2-yd3', () => {
  it('54 ft² × 6 in → 1 yd³', () => {
    const r = calculateFt2Yd3({ areaFt2: 54, depthIn: 6 });
    assert.equal(r.volumeYd3, 1);
  });

  it('solves depth from area and volume', () => {
    const r = calculateFt2Yd3({ areaFt2: 54, volumeYd3: 1 });
    assert.equal(r.depthIn, 6);
  });

  it('matches WORKED_EXAMPLE literals', () => {
    const r = calculateFt2Yd3(WORKED_EXAMPLE.inputs);
    assert.equal(r.areaFt2, WORKED_EXAMPLE.outputs.areaFt2);
    assert.equal(r.depthIn, WORKED_EXAMPLE.outputs.depthIn);
    assert.equal(r.volumeYd3, WORKED_EXAMPLE.outputs.volumeYd3);
    assert.equal(r.solvedField, WORKED_EXAMPLE.outputs.solvedField);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
