import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSizeToWeight } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('size-to-weight-rectangular-cuboid', () => {
  it('Omni brick 92×57×203 mm @ 2400 → 2.555 kg', () => {
    const r = calculateSizeToWeight({
      lengthCm: 9.2,
      widthCm: 5.7,
      heightCm: 20.3,
      densityKgM3: 2400,
    });
    assert.ok(Math.abs(r.weightKg - 2.555) < 0.002);
  });

  it('Omni iron cube 40 cm @ 7874 → ~504 kg', () => {
    const r = calculateSizeToWeight({
      lengthCm: 40,
      widthCm: 40,
      heightCm: 40,
      densityKgM3: 7874,
    });
    assert.ok(Math.abs(r.weightKg - 503.936) < 0.01);
  });

  it('rejects non-positive density', () => {
    assert.throws(() =>
      calculateSizeToWeight({
        lengthCm: 1,
        widthCm: 1,
        heightCm: 1,
        densityKgM3: 0,
      }),
    );
  });

  it('locks WORKED_EXAMPLE', () => {
    const example = calculateSizeToWeight(WORKED_EXAMPLE.inputs);
    assert.equal(example.volumeCm3, WORKED_EXAMPLE.outputs.volumeCm3);
    assert.equal(example.volumeM3, WORKED_EXAMPLE.outputs.volumeM3);
    assert.equal(example.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
    assert.equal(example.weightKg, WORKED_EXAMPLE.outputs.weightKg);
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
