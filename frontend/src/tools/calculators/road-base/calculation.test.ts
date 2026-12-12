import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRoadBase, DEFAULT_DENSITY_KG_M3 } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('road-base', () => {
  it('Omni FAQ: 1 yd³ @ 1430 kg/m³ → 1.09 t', () => {
    const r = calculateRoadBase({
      lengthM: 1,
      widthM: 1,
      depthM: 0.76,
      densityKgM3: DEFAULT_DENSITY_KG_M3,
      compressionPct: 0,
      priceBasis: 'ton',
    });
    assert.ok(Math.abs(r.estimatedTonnes - 1.09) < 0.01);
  });

  it('applies compression and per-ton cost', () => {
    const r = calculateRoadBase({
      lengthM: 10,
      widthM: 4,
      depthM: 0.15,
      densityKgM3: 1430,
      compressionPct: 10,
      priceBasis: 'ton',
      pricePerTon: 5000,
    });
    const vol = 10 * 4 * 0.15;
    const tonnes = (vol * 1430) / 1000;
    const compressed = tonnes * 1.1;
    assert.ok(Math.abs(r.volumeM3 - vol) < 1e-9);
    assert.ok(Math.abs(r.compressedTonnes - compressed) < 1e-6);
    assert.equal(r.totalCostPkr, Math.round(compressed * 5000 * 100) / 100);
  });

  it('volume price ignores tonnes path', () => {
    const r = calculateRoadBase({
      lengthM: 5,
      widthM: 2,
      depthM: 0.1,
      densityKgM3: 1430,
      compressionPct: 0,
      priceBasis: 'volume',
      pricePerM3: 2000,
    });
    assert.equal(r.totalCostPkr, 2000);
  });
});

{
  const r = calculateRoadBase({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.equal(r.densityKgM3, WORKED_EXAMPLE.outputs.densityKgM3);
  assert.ok(Math.abs(r.estimatedTonnes - WORKED_EXAMPLE.outputs.estimatedTonnes) < 1e-6);
  assert.equal(r.compressionPct, WORKED_EXAMPLE.outputs.compressionPct);
  assert.ok(Math.abs(r.compressedTonnes - WORKED_EXAMPLE.outputs.compressedTonnes) < 1e-6);
  assert.equal(r.priceBasis, WORKED_EXAMPLE.outputs.priceBasis);
  assert.equal(r.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
}
