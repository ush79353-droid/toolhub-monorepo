import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateRivetSize,
  closingHeadMultiplier,
  selectStandardRivet,
} from './calculation';
import { validateRivetSizeInput } from './validation';
import { createDefaultInput } from './types';

describe('rivet-size', () => {
  it('selects 3/16 for D_min 4.5 mm (t_max 1.5)', () => {
    const selected = selectStandardRivet(4.5);
    assert.equal(selected.label, '3/16"');
    assert.equal(selected.diameterMm, 4.7625);
    const r = calculateRivetSize({
      thickestMm: 1.5,
      otherPlatesMm: 0,
      head: 'button',
      application: 'general',
    });
    assert.equal(r.minDiameterMm, 4.5);
    assert.equal(r.selected.diameterMm, 4.7625);
    assert.equal(r.allowanceMm, 7.14375);
    assert.equal(r.shankLengthMm, 8.64375);
  });

  it('matches Omni FAQ 2 mm thickest / 5 mm clamp → 1/4" length 14.525', () => {
    const r = calculateRivetSize({
      thickestMm: 2,
      otherPlatesMm: 3,
      head: 'button',
      application: 'general',
    });
    assert.equal(r.selected.diameterMm, 6.35);
    assert.equal(r.shankLengthMm, 14.525);
  });

  it('applies boiler and countersunk multipliers', () => {
    assert.equal(closingHeadMultiplier('button', 'boiler', 10), 1.7);
    assert.equal(closingHeadMultiplier('button', 'boiler', 22), 1.8);
    assert.equal(closingHeadMultiplier('countersunk', 'general', 10), 0.5);
  });

  it('exposes chart hole diameters and rejects blank thickest', () => {
    assert.equal(validateRivetSizeInput(createDefaultInput()).isValid, false);
    const ok = validateRivetSizeInput({
      ...createDefaultInput(),
      thickestMm: '1.5',
      otherPlatesMm: '0',
    });
    assert.equal(ok.isValid, true);
    assert.equal(ok.result?.selected.holeMaxMm, 4.9149);
  });
});
