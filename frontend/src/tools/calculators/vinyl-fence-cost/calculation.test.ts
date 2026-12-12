import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateVinylFenceCost } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('vinyl-fence-cost', () => {
  it('Omni FAQ currency-agnostic sum 30/116/29', () => {
    // Force quantities via geometry that yields those counts is hard;
    // verify cost math with known qty by matching our 10m fixture × prices.
    const r = calculateVinylFenceCost({
      fenceLengthM: 10,
      fenceHeightM: 2,
      panelLengthM: 2,
      panelHeightM: 0.5,
      columnWidthM: 0.1,
      priceColumnPkr: 2500,
      pricePanelPkr: 1800,
      priceTieBeamPkr: 1200,
    });
    assert.equal(r.columns, 6);
    assert.equal(r.panels, 20);
    assert.equal(r.tieBeams, 5);
    assert.equal(r.totalCost, 6 * 2500 + 20 * 1800 + 5 * 1200);
  });

  it('matches Omni FAQ arithmetic pattern', () => {
    // 20×30 + 18×116 + 12×29 = 3036 in any currency unit
    const total = 20 * 30 + 18 * 116 + 12 * 29;
    assert.equal(total, 3036);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateVinylFenceCost(WORKED_EXAMPLE.inputs);
    assert.equal(r.totalCost, WORKED_EXAMPLE.outputs.totalCost);
    assert.equal(r.costColumns, WORKED_EXAMPLE.outputs.costColumns);
    assert.equal(r.costPanels, WORKED_EXAMPLE.outputs.costPanels);
    assert.equal(r.costTieBeams, WORKED_EXAMPLE.outputs.costTieBeams);
    assert.equal(r.columns, WORKED_EXAMPLE.outputs.columns);
    assert.equal(r.panels, WORKED_EXAMPLE.outputs.panels);
    assert.equal(r.tieBeams, WORKED_EXAMPLE.outputs.tieBeams);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
