import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFraming } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

describe('worked example', () => {
  it('locks WORKED_EXAMPLE to the engine', () => {
    const example = calculateFraming({
      wallLengthM: WORKED_EXAMPLE.inputs.wallLengthM,
      ocSpacingCm: WORKED_EXAMPLE.inputs.ocSpacingCm,
      wastePercent: WORKED_EXAMPLE.inputs.wastePercent,
      pricePerStud: WORKED_EXAMPLE.inputs.pricePerStud,
    });
    assert.equal(example.studsNeeded, WORKED_EXAMPLE.outputs.studsNeeded);
    assert.equal(example.purchaseStuds, WORKED_EXAMPLE.outputs.purchaseStuds);
    assert.equal(example.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
    assert.ok(
      Math.abs(example.wallLengthM - WORKED_EXAMPLE.outputs.wallLengthM) < 1e-6,
    );
    assert.ok(
      Math.abs(example.ocSpacingM - WORKED_EXAMPLE.outputs.ocSpacingM) < 1e-6,
    );
    assert.equal(example.wastePercent, WORKED_EXAMPLE.outputs.wastePercent);
    assert.equal(example.pricePerStud, WORKED_EXAMPLE.outputs.pricePerStud);
  });
});
