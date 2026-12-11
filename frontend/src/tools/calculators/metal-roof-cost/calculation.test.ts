import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMetalRoofCost } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('metal roof cost', () => {
  it('accessible roof 10×12 m with 100×50 cm panels @10% waste', () => {
    const r = calculateMetalRoofCost({
      access: 'yes',
      lengthM: 10,
      widthM: 12,
      panelLengthCm: 100,
      panelWidthCm: 50,
      wastePct: 10,
      costPerPanelPkr: 500,
    });
    // roof 120 m²; panel 0.5 m²; raw=240; ×1.1=264
    assert.equal(r.roofAreaM2, 120);
    assert.equal(r.panelsNeeded, 264);
    assert.equal(r.totalExpensePkr, 132000);
  });

  it('footprint with pitch multiplier 1.25', () => {
    const r = calculateMetalRoofCost({
      access: 'no',
      lengthM: 10,
      widthM: 12,
      pitchMultiplier: 1.25,
      panelLengthCm: 100,
      panelWidthCm: 50,
      wastePct: 0,
    });
    assert.equal(r.roofAreaM2, 150);
    assert.equal(r.panelsNeeded, 300);
  });

  it('rejects non-positive panels', () => {
    assert.throws(() =>
      calculateMetalRoofCost({
        access: 'yes',
        lengthM: 5,
        widthM: 5,
        panelLengthCm: 0,
        panelWidthCm: 50,
      }),
    );
  });
});

const example = calculateMetalRoofCost({
  access: WORKED_EXAMPLE.inputs.access,
  lengthM: WORKED_EXAMPLE.inputs.lengthM,
  widthM: WORKED_EXAMPLE.inputs.widthM,
  panelLengthCm: WORKED_EXAMPLE.inputs.panelLengthCm,
  panelWidthCm: WORKED_EXAMPLE.inputs.panelWidthCm,
  wastePct: WORKED_EXAMPLE.inputs.wastePct,
  costPerPanelPkr: WORKED_EXAMPLE.inputs.costPerPanelPkr,
});
assert.equal(example.roofAreaM2, WORKED_EXAMPLE.outputs.roofAreaM2);
assert.equal(example.panelAreaCm2, WORKED_EXAMPLE.outputs.panelAreaCm2);
assert.ok(Math.abs(example.panelAreaM2 - WORKED_EXAMPLE.outputs.panelAreaM2) < 1e-6);
assert.equal(example.panelsNeeded, WORKED_EXAMPLE.outputs.panelsNeeded);
assert.equal(example.wastePct, WORKED_EXAMPLE.outputs.wastePct);
assert.equal(example.costPerPanelPkr, WORKED_EXAMPLE.outputs.costPerPanelPkr);
assert.equal(example.totalExpensePkr, WORKED_EXAMPLE.outputs.totalExpensePkr);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('metal-roof-cost/calculation.test.ts: ok');
