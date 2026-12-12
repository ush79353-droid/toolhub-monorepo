import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWainscoting } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('locks WORKED_EXAMPLE to calculation.ts', () => {
    const worked = calculateWainscoting({ ...WORKED_EXAMPLE.inputs });
    assert.equal(worked.wallLengthM, WORKED_EXAMPLE.outputs.wallLengthM);
    assert.equal(worked.panels, WORKED_EXAMPLE.outputs.panels);
    assert.equal(worked.spacingCm, WORKED_EXAMPLE.outputs.spacingCm);
    assert.equal(worked.panelWidthCm, WORKED_EXAMPLE.outputs.panelWidthCm);
    assert.equal(worked.endMarginCm, WORKED_EXAMPLE.outputs.endMarginCm);
    assert.equal(worked.chairRailHeightCm, WORKED_EXAMPLE.outputs.chairRailHeightCm);
    assert.equal(worked.capDepthCm, WORKED_EXAMPLE.outputs.capDepthCm);
    assert.equal(worked.topMarginCm, WORKED_EXAMPLE.outputs.topMarginCm);
    assert.equal(worked.bottomMarginCm, WORKED_EXAMPLE.outputs.bottomMarginCm);
    assert.equal(worked.baseboardCm, WORKED_EXAMPLE.outputs.baseboardCm);
    assert.equal(worked.panelHeightCm, WORKED_EXAMPLE.outputs.panelHeightCm);
    assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
