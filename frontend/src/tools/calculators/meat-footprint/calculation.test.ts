import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMeatFootprint } from './calculation';
import { createDefaultInput } from './types';

describe('calculateMeatFootprint', () => {
  it('defaults all zero → zero footprint', () => {
    const r = calculateMeatFootprint(createDefaultInput());
    assert.equal(r.co2Kg, 0);
    assert.equal(r.proteinG, 0);
  });

  it('1 beef serving/week → month CO2 = 85.2×0.085×4.4352', () => {
    const r = calculateMeatFootprint({
      ...createDefaultInput(),
      beefServings: '1',
    });
    const expected = Math.round(85.2 * 0.085 * 4.4352 * 100) / 100;
    assert.equal(r.co2Kg, expected);
    assert.equal(r.proteinG, Math.round(0.2 * 0.085 * 1000 * 4.4352 * 10) / 10);
  });
});
