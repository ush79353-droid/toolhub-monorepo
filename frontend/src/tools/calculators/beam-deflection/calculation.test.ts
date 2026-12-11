import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateBeamDeflection,
  simplySupportedDeltaM,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Beam deflection', () => {
  it('Omni pine bench: 400 N midspan → ≈2.585 mm', () => {
    const deltaM = simplySupportedDeltaM({
      load: 'midspan',
      L: 1.5,
      P: 400,
      a: 0,
      w: 0,
      M: 0,
      EI: 6.8e9 * 1.6e-6,
    });
    assert.ok(Math.abs(deltaM * 1000 - 2.585) < 0.01);
  });

  it('FAQ: 45 kN on 4 m span → ≈3.47 mm', () => {
    // E = 2.4e5 N/mm² = 2.4e11 Pa; I = 72e6 mm⁴ = 72e-6 m⁴
    const result = calculateBeamDeflection({
      support: 'simply-supported',
      simplyLoad: 'midspan',
      cantileverLoad: 'end-point',
      L_m: 4,
      P_N: 45e3,
      a_m: 0,
      w_Npm: 0,
      M_Nm: 0,
      E_Pa: 2.4e11,
      I_m4: 72e-6,
      EI_Nm2: null,
    });
    assert.ok(Math.abs(result.deltaMaxMm - 3.47) < 0.05);
  });

  it('cantilever end point uses PL³/(3EI)', () => {
    const result = calculateBeamDeflection({
      support: 'cantilever',
      simplyLoad: 'midspan',
      cantileverLoad: 'end-point',
      L_m: 2,
      P_N: 1000,
      a_m: 0,
      w_Npm: 0,
      M_Nm: 0,
      E_Pa: null,
      I_m4: null,
      EI_Nm2: 1e6,
    });
    const expectedMm = ((1000 * 8) / (3 * 1e6)) * 1000;
    assert.ok(Math.abs(result.deltaMaxMm - expectedMm) < 1e-3);
  });
});

const worked = calculateBeamDeflection({
  support: WORKED_EXAMPLE.inputs.support,
  simplyLoad: WORKED_EXAMPLE.inputs.simplyLoad,
  cantileverLoad: WORKED_EXAMPLE.inputs.cantileverLoad,
  L_m: WORKED_EXAMPLE.inputs.L_m,
  P_N: WORKED_EXAMPLE.inputs.P_N,
  a_m: WORKED_EXAMPLE.inputs.a_m,
  w_Npm: WORKED_EXAMPLE.inputs.w_Npm,
  M_Nm: WORKED_EXAMPLE.inputs.M_Nm,
  E_Pa: WORKED_EXAMPLE.inputs.E_Pa,
  I_m4: WORKED_EXAMPLE.inputs.I_m4,
  EI_Nm2: WORKED_EXAMPLE.inputs.EI_Nm2,
});
assert.ok(Math.abs(worked.deltaMaxM - WORKED_EXAMPLE.outputs.deltaMaxM) < 1e-6);
assert.ok(Math.abs(worked.deltaMaxMm - WORKED_EXAMPLE.outputs.deltaMaxMm) < 1e-6);
assert.equal(worked.eiNMm2, WORKED_EXAMPLE.outputs.eiNMm2);
assert.equal(worked.caseLabel, WORKED_EXAMPLE.outputs.caseLabel);
