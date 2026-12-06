import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateEpoxy } from './calculation';

describe('epoxy', () => {
  it('matches 30×15 cm × 10 mm → 450 mL', () => {
    const r = calculateEpoxy({
      shape: 'rectangular',
      thicknessMm: 10,
      lengthCm: 30,
      widthCm: 15,
      diameterCm: null,
    });
    assert.equal(r.volumeMl, 450);
    assert.equal(r.volumeL, 0.45);
  });

  it('circular diameter 20 cm × 10 mm → π×100 mL', () => {
    const r = calculateEpoxy({
      shape: 'circular',
      thicknessMm: 10,
      lengthCm: null,
      widthCm: null,
      diameterCm: 20,
    });
    // engine rounds to 4 dp
    assert.equal(r.volumeMl, Math.round(Math.PI * 100 * 1e4) / 1e4);
  });
});
