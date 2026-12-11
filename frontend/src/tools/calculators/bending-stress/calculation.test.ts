import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBendingStress } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Bending stress', () => {
  it('Omni square FAQ: a=0.10 m, M=200 → 1.2 MPa', () => {
    const result = calculateBendingStress({
      shape: 'square',
      sideM: 0.1,
      widthM: 0,
      heightM: 0,
      diameterM: 0,
      momentNm: 200,
    });
    assert.ok(Math.abs(result.sigmaMaxMPa - 1.2) < 1e-9);
  });

  it('rectangle 0.2×0.3 m, M=10 kN·m → ≈3.333 MPa', () => {
    const result = calculateBendingStress({
      shape: 'rectangle',
      sideM: 0,
      widthM: 0.2,
      heightM: 0.3,
      diameterM: 0,
      momentNm: 10000,
    });
    assert.ok(Math.abs(result.sigmaMaxMPa - 3.333333) < 1e-3);
  });

  it('locks WORKED_EXAMPLE to calculation.ts', () => {
    const worked = calculateBendingStress({ ...WORKED_EXAMPLE.inputs });
    assert.ok(Math.abs(worked.ixM4 - WORKED_EXAMPLE.outputs.ixM4) < 1e-6);
    assert.ok(Math.abs(worked.cM - WORKED_EXAMPLE.outputs.cM) < 1e-6);
    assert.ok(Math.abs(worked.sxM3 - WORKED_EXAMPLE.outputs.sxM3) < 1e-6);
    assert.ok(
      Math.abs(worked.sigmaMaxMPa - WORKED_EXAMPLE.outputs.sigmaMaxMPa) < 1e-6,
    );
  });
});
