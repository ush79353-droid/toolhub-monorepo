import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRabbitCageSize } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('rabbit cage size', () => {
  it('Large preset → 180×90×135 cm, 1.62 m²', () => {
    const r = calculateRabbitCageSize(createDefaultInput());
    assert.equal(r.lengthCm, 180);
    assert.equal(r.widthCm, 90);
    assert.equal(r.heightCm, 135);
    assert.equal(r.areaM2, 1.62);
  });

  it('rejects non-positive hop', () => {
    assert.throws(() =>
      calculateRabbitCageSize({
        ...createDefaultInput(),
        hopCm: '0',
      }),
    );
  });
});

const worked = calculateRabbitCageSize({
  mode: WORKED_EXAMPLE.inputs.mode,
  hopCm: WORKED_EXAMPLE.inputs.hopCm,
  widthCm: WORKED_EXAMPLE.inputs.widthCm,
  heightCm: WORKED_EXAMPLE.inputs.heightCm,
});
assert.equal(worked.lengthCm, WORKED_EXAMPLE.outputs.lengthCm);
assert.equal(worked.widthCm, WORKED_EXAMPLE.outputs.widthCm);
assert.equal(worked.heightCm, WORKED_EXAMPLE.outputs.heightCm);
assert.ok(Math.abs(worked.areaM2 - WORKED_EXAMPLE.outputs.areaM2) < 1e-6);
