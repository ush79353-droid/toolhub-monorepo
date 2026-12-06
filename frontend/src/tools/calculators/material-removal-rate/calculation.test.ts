import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMaterialRemovalRate,
  calculateMrrMm3PerMin,
} from './calculation';

describe('Material removal rate', () => {
  it('turning Dp×Fr×Vc', () => {
    assert.equal(calculateMrrMm3PerMin('turning', { dp: 2, fr: 0.2, vc: 100 }), 40);
  });

  it('drilling /4 and mm³/s conversion', () => {
    const r = calculateMaterialRemovalRate({
      operation: 'drilling',
      outputUnit: 'mm3_s',
      params: { d: 10, fr: 0.2, vc: 100 },
    });
    assert.equal(r.mrrMm3PerMin, 50);
    assert.ok(Math.abs(r.mrrDisplay - 50 / 60) < 1e-6);
  });
});
