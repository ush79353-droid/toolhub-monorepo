import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePottingSoil } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('potting soil', () => {
  it('rectangular 40×20×15 cm ×1 → 12 L', () => {
    const r = calculatePottingSoil({
      ...createDefaultInput(),
      shape: 'rectangular',
      lengthCm: '40',
      widthCm: '20',
      depthCm: '15',
      quantity: '1',
    });
    assert.equal(r.volumeL, 12);
  });

  it('round diameter 30 cm, depth 40 cm → ~28.274 L', () => {
    const r = calculatePottingSoil({
      ...createDefaultInput(),
      shape: 'round',
      diameterCm: '30',
      depthCm: '40',
      quantity: '1',
    });
    assert.ok(Math.abs(r.volumeL - 28.274) < 0.002);
  });

  it('flower pot truncated cone matches Omni formula', () => {
    // d_R=20, d_r=14, depth=15, qty=1
    // R=10, r=7 → (1/3)π·15·(100+70+49) = 5π·219 = 1095π ≈ 3439.822 cm³ ≈ 3.44 L
    const r = calculatePottingSoil({
      ...createDefaultInput(),
      shape: 'flowerPot',
      topDiameterCm: '20',
      bottomDiameterCm: '14',
      depthCm: '15',
      quantity: '1',
    });
    const expected =
      Math.round((((1 / 3) * Math.PI * 15 * (100 + 70 + 49)) / 1000) * 1000) /
      1000;
    assert.equal(r.volumeL, expected);
  });

  it('quantity multiplies volume', () => {
    const one = calculatePottingSoil({
      ...createDefaultInput(),
      quantity: '1',
    });
    const three = calculatePottingSoil({
      ...createDefaultInput(),
      quantity: '3',
    });
    assert.equal(three.volumeL, one.volumeL * 3);
  });
});

{
  const example = calculatePottingSoil({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.volumeCm3, WORKED_EXAMPLE.outputs.volumeCm3);
  assert.equal(example.volumeL, WORKED_EXAMPLE.outputs.volumeL);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('potting-soil/calculation.test.ts: ok');
