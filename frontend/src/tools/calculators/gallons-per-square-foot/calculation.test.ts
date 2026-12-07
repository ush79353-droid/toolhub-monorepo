import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  US_GAL_PER_FT3,
  calculateGallonsPerSquareFoot,
} from './calculation';

describe('gallons-per-square-foot', () => {
  it('100 ft² × 1 ft → ≈748.05 US gal', () => {
    const r = calculateGallonsPerSquareFoot({ areaFt2: 100, heightFt: 1 });
    assert.equal(r.volumeGal, Math.round(100 * US_GAL_PER_FT3 * 1e6) / 1e6);
    assert.equal(r.galPerFt2, Math.round(US_GAL_PER_FT3 * 1e6) / 1e6);
  });
});
