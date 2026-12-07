import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { strengthFromGeometry, THROAT_FACTOR } from './calculation';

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
});
