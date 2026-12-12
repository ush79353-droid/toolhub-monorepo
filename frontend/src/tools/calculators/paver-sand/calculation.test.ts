import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePaverSand, DEFAULT_DENSITY } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Paver sand', () => {
  it('10 m² × 5 cm @ 1602 kg/m³', () => {
    const r = calculatePaverSand({
      areaM2: 10,
      depthCm: 5,
      densityKgPerM3: DEFAULT_DENSITY,
      pricePerTonne: 2000,
      pricePerM3: null,
    });
    assert.equal(r.volumeM3, 0.5);
    assert.equal(r.weightTonnes, 0.801);
    assert.equal(r.totalCost, 1602);
  });
});

const example = calculatePaverSand({
  areaM2: WORKED_EXAMPLE.inputs.areaM2,
  depthCm: WORKED_EXAMPLE.inputs.depthCm,
  densityKgPerM3: WORKED_EXAMPLE.inputs.densityKgPerM3,
  pricePerTonne: WORKED_EXAMPLE.inputs.pricePerTonne,
  pricePerM3: WORKED_EXAMPLE.inputs.pricePerM3,
});
assert.equal(example.areaM2, WORKED_EXAMPLE.outputs.areaM2);
assert.equal(example.volumeM3, WORKED_EXAMPLE.outputs.volumeM3);
assert.equal(example.weightTonnes, WORKED_EXAMPLE.outputs.weightTonnes);
assert.equal(example.totalCost, WORKED_EXAMPLE.outputs.totalCost);

console.log('paver-sand/calculation.test.ts: ok');
