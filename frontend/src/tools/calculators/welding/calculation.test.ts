import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { packResult, strengthFromGeometry, THROAT_FACTOR } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('welding', () => {
  it('Omni example: single transverse 100×5 @ 70 MPa → 24.745 kN', () => {
    const P = strengthFromGeometry({
      weldType: 'transverse_single',
      lengthMm: 100,
      sizeMm: 5,
      tensileMpa: 70,
    });
    assert.ok(Math.abs(P - THROAT_FACTOR * 5 * 70 * 100) < 1e-9);
    assert.ok(Math.abs(P / 1000 - 24.745) < 0.001);
  });

  it('double transverse doubles capacity', () => {
    const single = strengthFromGeometry({
      weldType: 'transverse_single',
      lengthMm: 100,
      sizeMm: 5,
      tensileMpa: 70,
    });
    const dbl = strengthFromGeometry({
      weldType: 'transverse_double',
      lengthMm: 100,
      sizeMm: 5,
      tensileMpa: 70,
    });
    assert.equal(dbl, 2 * single);
  });

  it('locks WORKED_EXAMPLE to packResult', () => {
    const strengthN = strengthFromGeometry(WORKED_EXAMPLE.inputs);
    const r = packResult({
      ...WORKED_EXAMPLE.inputs,
      size2Mm: null,
      shearMpa: null,
      strengthN,
    });
    assert.equal(r.strengthN, WORKED_EXAMPLE.outputs.strengthN);
    assert.equal(r.strengthKN, WORKED_EXAMPLE.outputs.strengthKN);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
