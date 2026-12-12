import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSoil } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('soil', () => {
  it('10×5 m × 20 cm × 1200 kg/m³ → 10 m³ / 12 t', () => {
    const r = calculateSoil(createDefaultInput());
    assert.equal(r.areaM2, 50);
    assert.equal(r.volumeM3, 10);
    assert.equal(r.weightTonnes, 12);
  });

  it('volume price only', () => {
    const r = calculateSoil({
      ...createDefaultInput(),
      priceMode: 'volume',
      pricePerM3Pkr: '1000',
    });
    assert.equal(r.totalCostPkr, 10000);
  });
});

{
  const example = calculateSoil(WORKED_EXAMPLE.inputs);
  assert.equal(example.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.equal(example.volumeM3, WORKED_EXAMPLE.outputs.volumeM3);
  assert.equal(example.weightTonnes, WORKED_EXAMPLE.outputs.weightTonnes);
  assert.equal(example.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
}

console.log('soil calculation.test.ts: ok');
