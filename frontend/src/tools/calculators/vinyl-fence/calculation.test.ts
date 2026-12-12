import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateVinylFence } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('vinyl-fence', () => {
  it('10 m × 2 m with 2 m × 0.5 m panels and 0.1 m columns', () => {
    const r = calculateVinylFence({
      fenceLengthM: 10,
      fenceHeightM: 2,
      panelLengthM: 2,
      panelHeightM: 0.5,
      columnWidthM: 0.1,
    });
    assert.equal(r.spans, 5);
    assert.equal(r.layers, 4);
    assert.equal(r.columns, 6);
    assert.equal(r.panels, 20);
    assert.equal(r.tieBeams, 5);
  });

  it('exact fit does not over-ceil', () => {
    // (L - col) / (panel + col) = (6.3 - 0.1) / 2.1 = 3 exactly
    const r = calculateVinylFence({
      fenceLengthM: 6.3,
      fenceHeightM: 1.5,
      panelLengthM: 2,
      panelHeightM: 0.5,
      columnWidthM: 0.1,
    });
    assert.equal(r.spans, 3);
    assert.equal(r.layers, 3);
    assert.equal(r.columns, 4);
    assert.equal(r.panels, 9);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateVinylFence(WORKED_EXAMPLE.inputs);
    assert.equal(r.spans, WORKED_EXAMPLE.outputs.spans);
    assert.equal(r.layers, WORKED_EXAMPLE.outputs.layers);
    assert.equal(r.columns, WORKED_EXAMPLE.outputs.columns);
    assert.equal(r.panels, WORKED_EXAMPLE.outputs.panels);
    assert.equal(r.tieBeams, WORKED_EXAMPLE.outputs.tieBeams);
    assert.equal(r.spanLengthM, WORKED_EXAMPLE.outputs.spanLengthM);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
