import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateFireFlow } from './calculation';

describe('fire-flow', () => {
  it('NFA 20×20 ft → ≈133.333 GPM', () => {
    const lengthM = 20 * 0.3048;
    const widthM = 20 * 0.3048;
    const r = calculateFireFlow({
      method: 'nfa',
      lengthM,
      widthM,
      involvementPct: 100,
      burningFloors: 1,
      interiorExposures: 0,
      exteriorExposures: 0,
    });
    assert.ok(Math.abs(r.rffGpm - 400 / 3) < 0.01);
  });
});
