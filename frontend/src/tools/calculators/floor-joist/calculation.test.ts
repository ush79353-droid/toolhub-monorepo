import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFloorJoistCost,
  calculateFloorJoistSpan,
  joistQuantity,
  resolveEPsi,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Floor joist', () => {
  it('Omni FAQ: 120 in @ 16 in OC, 1.5 in thick → 9 joists', () => {
    assert.equal(joistQuantity(120, 1.5, 16), 9);
  });

  it('cost mode waste rounds purchase qty up', () => {
    const r = calculateFloorJoistCost({
      lengthM: 4,
      widthM: 3.048, // 10 ft
      thicknessCm: 3.81,
      spacingCm: 40.64, // 16 in
      priceFloor: 1000,
      priceEnd: 800,
      wastePct: 5,
    });
    assert.equal(r.joistQty, 9);
    assert.equal(r.purchaseJoists, 10);
    assert.equal(r.purchaseEnds, 3);
    assert.equal(r.totalCost, 10 * 1000 + 3 * 800);
  });

  it('Douglas Fir-Larch No.2 E from AWC table', () => {
    assert.equal(resolveEPsi('douglas-fir-larch', 'no2', null), 1.6e6);
  });

  it('span increases with stiffer E', () => {
    const soft = calculateFloorJoistSpan({
      thicknessCm: 3.81,
      heightCm: 13.97,
      spacingCm: 40.64,
      ePsi: 1.4e6,
      deflection: 240,
      loadPsf: 50,
    });
    const stiff = calculateFloorJoistSpan({
      thicknessCm: 3.81,
      heightCm: 13.97,
      spacingCm: 40.64,
      ePsi: 1.9e6,
      deflection: 240,
      loadPsf: 50,
    });
    assert.ok(stiff.maxSpanM > soft.maxSpanM);
    // Omni FAQ-scale: ~12 ft for 2×6 DF Select @ ~50 psf (deflection-limited).
    assert.ok(stiff.maxSpanFt > 10 && stiff.maxSpanFt < 13);
  });
});

{
  const worked = calculateFloorJoistCost({ ...WORKED_EXAMPLE.inputs });
  assert.equal(worked.joistQty, WORKED_EXAMPLE.outputs.joistQty);
  assert.equal(worked.endJoistQty, WORKED_EXAMPLE.outputs.endJoistQty);
  assert.equal(worked.purchaseJoists, WORKED_EXAMPLE.outputs.purchaseJoists);
  assert.equal(worked.purchaseEnds, WORKED_EXAMPLE.outputs.purchaseEnds);
  assert.equal(worked.totalCost, WORKED_EXAMPLE.outputs.totalCost);
}
