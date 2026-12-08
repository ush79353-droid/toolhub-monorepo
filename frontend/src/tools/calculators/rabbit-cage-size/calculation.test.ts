import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRabbitCageSize } from './calculation';
import { createDefaultInput } from './types';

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
