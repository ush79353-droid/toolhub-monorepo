import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTrumpsWall } from './calculation';

describe('trumps-wall', () => {
  it('matches Omni default order of magnitude for 1950 mi × 40 ft', () => {
    const r = calculateTrumpsWall({
      lengthMi: 1950,
      heightFt: 40,
      assemblyPerElementUsd: 284.625,
      projectLifetimeYears: 10,
      guardsPerMile: 0,
    });
    assert.equal(r.totalConcreteYd3, 19765778);
    assert.equal(r.manufacturingCostUsd, 6918022222);
    assert.equal(r.totalAssemblyCostUsd, 586099800);
    assert.ok(Math.abs(r.totalProjectCostUsd - 21873415047) < 100);
    assert.equal(r.totalGuardsCostUsd, 0);
  });

  it('guards add annual cost × years × count', () => {
    const r = calculateTrumpsWall({
      lengthMi: 1,
      heightFt: 40,
      projectLifetimeYears: 1,
      guardsPerMile: 1,
      assemblyPerElementUsd: 284.625,
    });
    assert.equal(r.totalGuardsCostUsd, 149369);
  });
});
