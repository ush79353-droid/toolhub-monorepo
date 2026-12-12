import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePlantPopulation, M2_PER_ACRE } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('plant population', () => {
  it('100m × 100m, 50cm × 75cm, 0 walkway, 1/stand', () => {
    const r = calculatePlantPopulation({
      fieldLengthM: 100,
      fieldWidthM: 100,
      plantSpacingCm: 50,
      rowSpacingCm: 75,
      walkwayCm: 0,
      plantsPerStand: 1,
    });
    // area 10000; denom 0.5*0.75=0.375; pop=10000/0.375=26666.666...
    assert.equal(r.fieldAreaM2, 10000);
    assert.equal(r.plantPopulation, 26666.67);
    const expectedPerAc = Math.round((26666.666666666668 / (10000 / M2_PER_ACRE)) * 100) / 100;
    assert.equal(r.plantPopulationPerAcre, expectedPerAc);
  });

  it('rejects non-positive spacing', () => {
    assert.throws(() =>
      calculatePlantPopulation({
        fieldLengthM: 10,
        fieldWidthM: 10,
        plantSpacingCm: 0,
        rowSpacingCm: 50,
        walkwayCm: 0,
        plantsPerStand: 1,
      }),
    );
  });
});

{
  const example = calculatePlantPopulation({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.fieldAreaM2, WORKED_EXAMPLE.outputs.fieldAreaM2);
  assert.equal(example.fieldAreaHa, WORKED_EXAMPLE.outputs.fieldAreaHa);
  assert.equal(example.plantPopulation, WORKED_EXAMPLE.outputs.plantPopulation);
  assert.equal(
    example.plantPopulationPerAcre,
    WORKED_EXAMPLE.outputs.plantPopulationPerAcre,
  );
}
