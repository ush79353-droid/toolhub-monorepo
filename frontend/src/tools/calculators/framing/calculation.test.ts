import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFraming } from './calculation';

describe('framing', () => {
  it('8 m wall @ 40 cm OC → 21 studs; +15% → 25 purchase', () => {
    const r = calculateFraming({
      wallLengthM: 8,
      ocSpacingCm: 40,
      wastePercent: 15,
      pricePerStud: 100,
    });
    assert.equal(r.studsNeeded, 21);
    assert.equal(r.purchaseStuds, 25);
    assert.equal(r.totalCostPkr, 2500);
  });

  it('non-exact span ceilings intermediate studs', () => {
    const r = calculateFraming({
      wallLengthM: 8.1,
      ocSpacingCm: 40,
      wastePercent: 0,
      pricePerStud: null,
    });
    assert.equal(r.studsNeeded, 22);
    assert.equal(r.purchaseStuds, 22);
  });
});
