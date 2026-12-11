import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateKayaIdentity } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateKayaIdentity', () => {
  it('Omni defaults → 161,393,474,743 CO₂ impact', () => {
    const r = calculateKayaIdentity(createDefaultInput());
    assert.equal(r.impactCo2, 161393474743);
  });

  it('rejects non-positive population', () => {
    assert.throws(() =>
      calculateKayaIdentity({ ...createDefaultInput(), population: '0' }),
    );
  });
});

const worked = calculateKayaIdentity({
  population: WORKED_EXAMPLE.inputs.population,
  gdpPerCapita: WORKED_EXAMPLE.inputs.gdpPerCapita,
  energyIntensity: WORKED_EXAMPLE.inputs.energyIntensity,
  carbonFootprint: WORKED_EXAMPLE.inputs.carbonFootprint,
});
assert.equal(worked.impactCo2, WORKED_EXAMPLE.outputs.impactCo2);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('kaya-identity/calculation.test.ts: ok');
