import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePineStraw } from './calculation';

describe('pine straw', () => {
  it('10×20 at 40 ft²/bale → 5 bales', () => {
    const r = calculatePineStraw({
      lengthFt: 10,
      widthFt: 20,
      coverageSqFtPerBale: 40,
    });
    assert.equal(r.areaSqFt, 200);
    assert.equal(r.balesNeeded, 5);
  });

  it('rounds up partial bales', () => {
    const r = calculatePineStraw({
      lengthFt: 10,
      widthFt: 15,
      coverageSqFtPerBale: 40,
    });
    assert.equal(r.areaSqFt, 150);
    assert.equal(r.balesNeeded, 4);
  });
});
