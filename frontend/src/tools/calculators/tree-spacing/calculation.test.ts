import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTreeSpacing } from './calculation';
import { FT_TO_M } from './species';

describe('calculateTreeSpacing', () => {
  it('30 m × 30 m at 10 m → floor(3)×floor(3) = 9', () => {
    const r = calculateTreeSpacing({
      lengthM: '30',
      widthM: '30',
      speciesId: 'custom',
      spacingM: '10',
    });
    assert.equal(r.treePopulation, 9);
    assert.equal(r.areaM2, 900);
  });

  it('apple 30 ft spacing in meters', () => {
    const s = 30 * FT_TO_M;
    const r = calculateTreeSpacing({
      lengthM: String(s * 4),
      widthM: String(s * 3),
      speciesId: 'apple-standard',
      spacingM: String(s),
    });
    assert.equal(r.treePopulation, 12);
  });

  it('rejects missing spacing', () => {
    assert.throws(() =>
      calculateTreeSpacing({
        lengthM: '10',
        widthM: '10',
        speciesId: '',
        spacingM: '',
      }),
    );
  });
});
