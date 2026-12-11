import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDrywall } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('drywall', () => {
  it('walls + ceiling, 4x8 panels, 10% waste', () => {
    // L=5 W=4 H=2.5 → walls 45; ceiling 20; gross 65; no openings
    // panel 4x8 ft = 1.2192*2.4384 ≈ 2.973
    const panel = 1.2192 * 2.4384;
    const r = calculateDrywall({
      lengthM: 5,
      widthM: 4,
      heightM: 2.5,
      includeCeiling: true,
      slopeBaseM: 0,
      slopeHeightM: 0,
      slopeCount: 0,
      doorCount: 0,
      doorHeightCm: 200,
      doorWidthCm: 90,
      windowCount: 0,
      windowHeightCm: 120,
      windowWidthCm: 90,
      panelAreaM2: panel,
      wastePercent: 10,
      costPerPanel: 1000,
    });
    assert.equal(r.grossAreaM2, 65);
    assert.equal(r.netAreaM2, 65);
    const expected = Math.ceil((65 * 1.1) / panel);
    assert.equal(r.panels, expected);
    assert.equal(r.totalCost, expected * 1000);
  });

  it('subtracts openings and adds slope triangles', () => {
    const r = calculateDrywall({
      lengthM: 4,
      widthM: 3,
      heightM: 2.5,
      includeCeiling: false,
      slopeBaseM: 2,
      slopeHeightM: 1,
      slopeCount: 2,
      doorCount: 1,
      doorHeightCm: 200,
      doorWidthCm: 90,
      windowCount: 1,
      windowHeightCm: 120,
      windowWidthCm: 90,
      panelAreaM2: 3,
      wastePercent: 0,
      costPerPanel: null,
    });
    // walls 35; slopes 2*(2*1/2)=2; openings 1.8+1.08=2.88; net 34.12
    assert.equal(r.grossAreaM2, 37);
    assert.equal(r.netAreaM2, 34.12);
    assert.equal(r.panels, Math.ceil(34.12 / 3));
  });
});

{
  const r = calculateDrywall(WORKED_EXAMPLE.inputs);
  assert.equal(r.grossAreaM2, WORKED_EXAMPLE.outputs.grossAreaM2);
  assert.equal(r.openingsAreaM2, WORKED_EXAMPLE.outputs.openingsAreaM2);
  assert.equal(r.netAreaM2, WORKED_EXAMPLE.outputs.netAreaM2);
  assert.equal(r.panelAreaM2, WORKED_EXAMPLE.outputs.panelAreaM2);
  assert.equal(r.panels, WORKED_EXAMPLE.outputs.panels);
  assert.equal(r.totalCost, WORKED_EXAMPLE.outputs.totalCost);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('drywall calculation.test.ts: ok');
