import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTonnage } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('tonnage', () => {
  it('10 m × 5 m × 10 cm aggregate base → 11.213 t', () => {
    const r = calculateTonnage({
      areaM2: 50,
      depthM: 0.1,
      densityKgM3: 2242.6,
      wastePct: 0,
      pricePerTonne: null,
    });
    // V=5 m³; mass=11213 kg; t=11.213
    assert.ok(Math.abs(r.volumeM3 - 5) < 1e-9);
    assert.ok(Math.abs(r.tonnageT - 11.213) < 1e-6);
  });

  it('applies waste and cost', () => {
    const r = calculateTonnage({
      areaM2: 10,
      depthM: 0.2,
      densityKgM3: 2000,
      wastePct: 10,
      pricePerTonne: 100,
    });
    // V=2; t=4; with waste 4.4; cost 440
    assert.equal(r.tonnageT, 4);
    assert.ok(Math.abs(r.tonnageWithWasteT - 4.4) < 1e-9);
    assert.equal(r.totalCost, 440);
  });
});

const example = calculateTonnage({ ...WORKED_EXAMPLE.inputs });
assert.equal(example.areaM2, WORKED_EXAMPLE.outputs.areaM2);
assert.ok(Math.abs(example.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
assert.ok(Math.abs(example.densityKgM3 - WORKED_EXAMPLE.outputs.densityKgM3) < 1e-6);
assert.ok(Math.abs(example.massKg - WORKED_EXAMPLE.outputs.massKg) < 1e-6);
assert.ok(Math.abs(example.tonnageT - WORKED_EXAMPLE.outputs.tonnageT) < 1e-6);
assert.ok(Math.abs(example.tonnageWithWasteT - WORKED_EXAMPLE.outputs.tonnageWithWasteT) < 1e-6);
assert.equal(example.totalCost, WORKED_EXAMPLE.outputs.totalCost);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
