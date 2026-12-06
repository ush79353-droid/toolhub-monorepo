import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateChickenCoopSize, SPACE_FT2 } from './calculation';

describe('Chicken coop size', () => {
  it('Omni sample: 10 regular + 12 bantam on Run → 64 ft²', () => {
    const result = calculateChickenCoopSize({
      dayLocation: 'run',
      regularCount: 10,
      bantamCount: 12,
      areaUnit: 'ft2',
    });
    assert.equal(result.areaFt2, 64);
    assert.equal(result.displayArea, 64);
  });

  it('10 regular on Coop → 100 ft² (FAQ)', () => {
    const result = calculateChickenCoopSize({
      dayLocation: 'coop',
      regularCount: 10,
      bantamCount: 0,
      areaUnit: 'ft2',
    });
    assert.equal(result.areaFt2, 100);
    assert.deepEqual([...SPACE_FT2.coop], [10, 4]);
  });

  it('rejects empty flock', () => {
    assert.throws(() =>
      calculateChickenCoopSize({
        dayLocation: 'yard',
        regularCount: 0,
        bantamCount: 0,
        areaUnit: 'ft2',
      }),
    );
  });
});
