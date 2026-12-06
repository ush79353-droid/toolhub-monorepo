import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHeatLoss } from './calculation';

describe('heat-loss', () => {
  it('Omni sample: 5×5×2.7 mediocre intermediate → 54 W/K, 2160 W', () => {
    const r = calculateHeatLoss({
      lengthM: 5,
      widthM: 5,
      heightM: 2.7,
      roomLevel: 'intermediate',
      insulation: 'mediocre',
      customUValue: null,
      externalWalls: 4,
      windows: 0,
      doors: 0,
      internalTempC: 20,
      ambientTempC: -20,
    });
    assert.equal(r.heatLossCoefficientWK, 54);
    assert.equal(r.powerW, 2160);
  });

  it('ground floor adds floor U×area', () => {
    const r = calculateHeatLoss({
      lengthM: 5,
      widthM: 5,
      heightM: 2.7,
      roomLevel: 'ground',
      insulation: 'mediocre',
      customUValue: null,
      externalWalls: 4,
      windows: 0,
      doors: 0,
      internalTempC: 20,
      ambientTempC: -20,
    });
    assert.equal(r.heatLossCoefficientWK, 79); // 54 + 25
  });
});
