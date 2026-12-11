import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHeatLoss } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const example = calculateHeatLoss(WORKED_EXAMPLE.inputs);
  assert.equal(
    example.externalWallAreaM2,
    WORKED_EXAMPLE.outputs.externalWallAreaM2,
  );
  assert.equal(
    example.heatLossCoefficientWK,
    WORKED_EXAMPLE.outputs.heatLossCoefficientWK,
  );
  assert.equal(example.deltaTC, WORKED_EXAMPLE.outputs.deltaTC);
  assert.equal(example.powerW, WORKED_EXAMPLE.outputs.powerW);
  assert.equal(
    example.interpretation,
    WORKED_EXAMPLE.outputs.interpretation,
  );
}

console.log('heat-loss calculation.test.ts: ok');
