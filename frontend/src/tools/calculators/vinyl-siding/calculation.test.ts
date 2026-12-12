import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateVinylSiding } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('vinyl-siding', () => {
  it('plain 3×10 m wall, 365×25 cm panels, 10% waste', () => {
    const r = calculateVinylSiding({
      wallHeightM: 3,
      wallWidthM: 10,
      doorCount: 0,
      windowCount: 0,
      doorWidthM: 0.9,
      doorHeightM: 2.1,
      windowWidthM: 1.2,
      windowHeightM: 1.5,
      panelLengthM: 3.65,
      panelHeightM: 0.25,
      pricePerM2Pkr: 50,
      wastePct: 10,
      jChannelPricePerM: 1.5,
      undersillPricePerM: 2,
      starterPricePerM: 2,
    });
    assert.equal(r.netAreaM2, 30);
    assert.ok(Math.abs(r.areaWithWasteM2 - 33) < 1e-9);
    const panelA = 3.65 * 0.25;
    assert.equal(r.pieces, Math.ceil(33 / panelA));
    assert.equal(r.starterLengthM, 10);
    assert.equal(r.undersillLengthM, 10);
    assert.equal(r.jChannelLengthM, 6);
  });

  it('Omni-style openings reduce net area', () => {
    const r = calculateVinylSiding({
      wallHeightM: 3.048,
      wallWidthM: 9.144,
      doorCount: 1,
      windowCount: 2,
      doorWidthM: 0.9144,
      doorHeightM: 2.4384,
      windowWidthM: 1.524,
      windowHeightM: 0.9144,
      panelLengthM: 3.6576,
      panelHeightM: 0.254,
      pricePerM2Pkr: 50,
      wastePct: 10,
      jChannelPricePerM: 1.5,
      undersillPricePerM: 2,
      starterPricePerM: 2,
    });
    assert.ok(r.openingsAreaM2 > 0);
    assert.ok(r.netAreaM2 < r.grossAreaM2);
    assert.ok(r.pieces >= 1);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateVinylSiding(WORKED_EXAMPLE.inputs);
    assert.equal(r.pieces, WORKED_EXAMPLE.outputs.pieces);
    assert.equal(r.netAreaM2, WORKED_EXAMPLE.outputs.netAreaM2);
    assert.equal(r.totalCost, WORKED_EXAMPLE.outputs.totalCost);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
    assert.ok(
      Math.abs(r.areaWithWasteM2 - WORKED_EXAMPLE.outputs.areaWithWasteM2) < 1e-6,
    );
    assert.ok(Math.abs(r.vinylCost - WORKED_EXAMPLE.outputs.vinylCost) < 1e-6);
  });
});
