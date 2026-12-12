import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateSonotube } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('sonotube', () => {
  it('12 in × 1 m × 1 with 5% waste and 25 kg bags', () => {
    const r = calculateSonotube({
      diameterM: 0.3048,
      heightM: 1,
      quantity: 1,
      mixMode: 'premixed',
      densityKgM3: 2400,
      bagKg: 25,
      wastePct: 5,
      pricePerBagPkr: null,
    });
    const expectedV = Math.PI * (0.1524 ** 2) * 1;
    assert.ok(Math.abs(r.volumeM3 - expectedV) < 1e-6);
    assert.ok(Math.abs(r.volumeWithWasteM3 - expectedV * 1.05) < 1e-6);
    assert.equal(r.bags, Math.ceil((expectedV * 1.05 * 2400) / 25));
  });

  it('splits mix-own 1:2:3 volumes', () => {
    const r = calculateSonotube({
      diameterM: 0.3048,
      heightM: 1,
      quantity: 1,
      mixMode: 'mixOwn',
      densityKgM3: 2400,
      bagKg: 25,
      wastePct: 0,
      pricePerBagPkr: null,
    });
    assert.ok(r.cementM3 != null && r.sandM3 != null && r.gravelM3 != null);
    assert.ok(Math.abs(r.cementM3! + r.sandM3! + r.gravelM3! - r.volumeM3) < 1e-6);
    assert.ok(Math.abs(r.sandM3! / r.cementM3! - 2) < 1e-6);
  });
});

{
  const r = calculateSonotube({ ...WORKED_EXAMPLE.inputs });
  assert.equal(r.diameterM, WORKED_EXAMPLE.outputs.diameterM);
  assert.ok(Math.abs(r.volumeM3 - WORKED_EXAMPLE.outputs.volumeM3) < 1e-6);
  assert.ok(Math.abs(r.volumeWithWasteM3 - WORKED_EXAMPLE.outputs.volumeWithWasteM3) < 1e-6);
  assert.ok(r.weightKg != null);
  assert.ok(Math.abs(r.weightKg - WORKED_EXAMPLE.outputs.weightKg) < 1e-6);
  assert.equal(r.bags, WORKED_EXAMPLE.outputs.bags);
  assert.equal(r.cementM3, WORKED_EXAMPLE.outputs.cementM3);
  assert.equal(r.sandM3, WORKED_EXAMPLE.outputs.sandM3);
  assert.equal(r.gravelM3, WORKED_EXAMPLE.outputs.gravelM3);
  assert.equal(r.totalCostPkr, WORKED_EXAMPLE.outputs.totalCostPkr);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
