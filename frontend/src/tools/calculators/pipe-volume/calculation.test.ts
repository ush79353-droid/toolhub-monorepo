import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_DENSITY_KG_M3,
  calculatePipeVolume,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('pipe volume', () => {
  it('Omni FAQ 15 cm × 6 m water → ≈106.03 L, ≈105.71 kg', () => {
    const r = calculatePipeVolume({
      innerDiameterCm: 15,
      lengthCm: 600,
    });
    assert.equal(r.densityKgM3, DEFAULT_DENSITY_KG_M3);
    assert.ok(Math.abs(r.volumeM3 - 0.10602875) < 1e-6);
    assert.ok(Math.abs(r.volumeL - 106.02875) < 1e-4);
    assert.ok(Math.abs(r.massKg - 105.7107) < 0.01);
  });

  it('rejects non-positive diameter', () => {
    assert.throws(() =>
      calculatePipeVolume({ innerDiameterCm: 0, lengthCm: 100 }),
    );
  });
});

{
  const example = calculatePipeVolume(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(example.volumeL - WORKED_EXAMPLE.outputs.volumeL) < 1e-6);
  assert.ok(Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.equal(example.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.ok(Math.abs(example.massKg - WORKED_EXAMPLE.outputs.massKg) < 1e-6);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('pipe-volume/calculation.test.ts: ok');
