import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateInsulation,
  layerRUs,
  US_R_TO_RSI,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Insulation R-value', () => {
  it('Omni FAQ: 6 in dense-pack fiberglass → R-24 / RSI ~4.226', () => {
    assert.equal(layerRUs(4, 6), 24);
    const r = calculateInsulation({
      system: 'imperial',
      layers: [{ materialId: 'fiberglass-dense-pack', thickness: 6 }],
    });
    assert.equal(r.totalRUs, 24);
    assert.ok(Math.abs(r.totalRsi - 24 * US_R_TO_RSI) < 1e-6);
    assert.ok(Math.abs(r.totalRsi - 4.226) < 0.002);
  });

  it('Brick 90 PCF 2 in → R 0.4', () => {
    const r = calculateInsulation({
      system: 'imperial',
      layers: [{ materialId: 'brick-90-pcf', thickness: 2 }],
    });
    assert.equal(r.totalRUs, 0.4);
  });
});

const example = calculateInsulation(WORKED_EXAMPLE.inputs);
assert.equal(example.totalThicknessIn, WORKED_EXAMPLE.outputs.totalThicknessIn);
assert.ok(Math.abs(example.totalThicknessCm - WORKED_EXAMPLE.outputs.totalThicknessCm) < 1e-6);
assert.equal(example.totalRUs, WORKED_EXAMPLE.outputs.totalRUs);
assert.ok(Math.abs(example.totalRsi - WORKED_EXAMPLE.outputs.totalRsi) < 1e-6);
assert.equal(example.displayThickness, WORKED_EXAMPLE.outputs.displayThickness);
assert.equal(example.displayR, WORKED_EXAMPLE.outputs.displayR);
assert.equal(example.thicknessUnit, WORKED_EXAMPLE.outputs.thicknessUnit);
assert.equal(example.rLabel, WORKED_EXAMPLE.outputs.rLabel);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('insulation/calculation.test.ts: ok');
