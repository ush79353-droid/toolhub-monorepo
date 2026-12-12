import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTrumpsWall } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

  it('worked example locks SEO literals', () => {
    const example = calculateTrumpsWall(WORKED_EXAMPLE.inputs);
    assert.ok(
      Math.abs(example.panelVolumeYd3 - WORKED_EXAMPLE.outputs.panelVolumeYd3) <
        1e-6,
    );
    assert.equal(example.panelCount, WORKED_EXAMPLE.outputs.panelCount);
    assert.equal(
      example.totalConcreteYd3,
      WORKED_EXAMPLE.outputs.totalConcreteYd3,
    );
    assert.equal(
      example.manufacturingCostUsd,
      WORKED_EXAMPLE.outputs.manufacturingCostUsd,
    );
    assert.equal(example.freights, WORKED_EXAMPLE.outputs.freights);
    assert.equal(
      example.transportationCostUsd,
      WORKED_EXAMPLE.outputs.transportationCostUsd,
    );
    assert.equal(
      example.totalAssemblyCostUsd,
      WORKED_EXAMPLE.outputs.totalAssemblyCostUsd,
    );
    assert.equal(
      example.constructionCostUsd,
      WORKED_EXAMPLE.outputs.constructionCostUsd,
    );
    assert.equal(
      example.totalGuardsCostUsd,
      WORKED_EXAMPLE.outputs.totalGuardsCostUsd,
    );
    assert.equal(
      example.totalMaintenanceCostUsd,
      WORKED_EXAMPLE.outputs.totalMaintenanceCostUsd,
    );
    assert.equal(
      example.totalProjectCostUsd,
      WORKED_EXAMPLE.outputs.totalProjectCostUsd,
    );
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});
