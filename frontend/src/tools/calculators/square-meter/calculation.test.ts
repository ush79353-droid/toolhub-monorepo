import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateSquareMeter,
  regularOctagonArea,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const result = calculateSquareMeter({ ...WORKED_EXAMPLE.inputs });
  assert.equal(result.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.equal(result.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  assert.equal(result.sourceNote, WORKED_EXAMPLE.outputs.sourceNote);
  assert.equal(result.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
}

describe('square-meter', () => {
  it('FAQ: 5 m × 2 m rectangle → 10 m²', () => {
    const r = calculateSquareMeter({
      shape: 'rectangle',
      sideAM: 5,
      sideBM: 2,
    });
    assert.equal(r.areaM2, 10);
  });

  it('Omni UFC octagon side 3.8 m ≈ 69.72 m²', () => {
    const expected = regularOctagonArea(3.8);
    const r = calculateSquareMeter({ shape: 'octagon', sideM: 3.8 });
    assert.ok(Math.abs(r.areaM2 - expected) < 1e-5);
    assert.ok(Math.abs(r.areaM2 - 69.72) < 0.01);
  });

  it('circle and triangle formulas', () => {
    const c = calculateSquareMeter({ shape: 'circle', radiusM: 2 });
    assert.ok(Math.abs(c.areaM2 - Math.PI * 4) < 1e-6);
    const t = calculateSquareMeter({
      shape: 'triangle',
      baseM: 4,
      heightM: 3,
    });
    assert.equal(t.areaM2, 6);
  });
});

console.log('square-meter calculation.test.ts: ok');
