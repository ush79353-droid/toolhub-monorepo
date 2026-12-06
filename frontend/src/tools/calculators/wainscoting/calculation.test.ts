import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWainscoting } from './calculation';

describe('wainscoting', () => {
  it('matches Omni recessed 3 m / 4 panels / 10 cm stile → 62.5 cm width', () => {
    const r = calculateWainscoting({
      type: 'recessed',
      wallLengthM: 3,
      panels: 4,
      spacingCm: 10,
      panelWidthCm: null,
      endMarginCm: 0,
      chairRailHeightCm: 90,
      capDepthCm: 2,
      topMarginCm: 10,
      bottomMarginCm: 0,
      baseboardCm: 10,
      panelHeightCm: null,
    });
    assert.equal(r.panelWidthCm, 62.5);
    assert.equal(r.panelHeightCm, 68);
  });

  it('uses shadow-box L = n*w + (n+1)*s', () => {
    const r = calculateWainscoting({
      type: 'shadow-box',
      wallLengthM: null,
      panels: 3,
      spacingCm: 5,
      panelWidthCm: 40,
      endMarginCm: 0,
      chairRailHeightCm: null,
      capDepthCm: 2,
      topMarginCm: 5,
      bottomMarginCm: 5,
      baseboardCm: 8,
      panelHeightCm: 50,
    });
    // Lcm = 3*40 + 4*5 = 140 → 1.4 m
    assert.equal(r.wallLengthM, 1.4);
    assert.equal(r.chairRailHeightCm, 70);
  });
});
