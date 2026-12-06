import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePaverSand, DEFAULT_DENSITY } from './calculation';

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
