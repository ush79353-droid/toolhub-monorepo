import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDPMO,
  calculateDPO,
  calculateDPU,
  calculateSigmaLevel,
  calculateTotalOpportunities,
  formatDpmo,
  generateDpmoResult,
  inverseNormalCDF,
} from './calculation';
import { evaluateDpmo } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('DPMO core fixture', () => {
  it('20 defects / 10000 units / 5 opp → 400 DPMO', () => {
    const total = calculateTotalOpportunities(10_000, 5);
    assert.equal(total, 50_000);
    const dpo = calculateDPO(20, total)!;
    assert.equal(dpo, 0.0004);
    const dpmo = calculateDPMO(20, 10_000, 5)!;
    assert.equal(dpmo, 400);
    const dpu = calculateDPU(20, 10_000)!;
    assert.equal(dpu, 0.002);

    const r = generateDpmoResult({
      defects: 20,
      units: 10_000,
      opportunitiesPerUnit: 5,
    });
    assert.equal(r.dpmo, 400);
    assert.equal(r.dpo, 0.0004);
    assert.equal(r.dpu, 0.002);
    assert.equal(r.totalOpportunities, 50_000);
    assert.ok(Math.abs(r.defectPercentage - 0.04) < 1e-12);
    assert.ok(Math.abs(r.defectFreePercentage - 99.96) < 1e-12);
  });
});

describe('edge cases', () => {
  it('zero defects → 0 DPMO', () => {
    const r = generateDpmoResult({
      defects: 0,
      units: 1000,
      opportunitiesPerUnit: 2,
    });
    assert.equal(r.dpmo, 0);
    assert.equal(r.dpo, 0);
    assert.ok(r.sigmaLevel != null);
  });

  it('one defect', () => {
    const dpmo = calculateDPMO(1, 1000, 1)!;
    assert.equal(dpmo, 1000);
  });

  it('decimal opportunities', () => {
    const dpmo = calculateDPMO(1, 100, 2.5)!;
    assert.ok(Math.abs(dpmo - (1 / 250) * 1e6) < 1e-9);
  });

  it('large production quantity', () => {
    const dpmo = calculateDPMO(50, 1_000_000, 10)!;
    assert.equal(dpmo, 5);
  });

  it('max defects equal total opportunities → 1e6 DPMO', () => {
    const r = generateDpmoResult({
      defects: 100,
      units: 10,
      opportunitiesPerUnit: 10,
    });
    assert.equal(r.dpmo, 1_000_000);
    assert.equal(r.sigmaLevel, null);
  });
});

describe('validation', () => {
  it('rejects defects exceeding opportunities', () => {
    const { result, errors } = evaluateDpmo({
      defects: '11',
      units: '10',
      opportunitiesPerUnit: '1',
    });
    assert.equal(result, null);
    assert.ok(errors.defects);
  });

  it('accepts fixture defaults', () => {
    const { result, errors } = evaluateDpmo({
      defects: '20',
      units: '10000',
      opportunitiesPerUnit: '5',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.dpmo, 400);
  });
});

describe('sigma approximation', () => {
  it('inverse normal median ≈ 0', () => {
    const z = inverseNormalCDF(0.5)!;
    assert.ok(Math.abs(z) < 1e-6);
  });

  it('~3.4 DPMO maps near 6σ with 1.5 shift', () => {
    const s = calculateSigmaLevel(3.4)!;
    assert.ok(s > 5.8 && s < 6.2);
  });

  it('1e6 DPMO returns null', () => {
    assert.equal(calculateSigmaLevel(1_000_000), null);
  });
});

describe('worked example', () => {
  it('locks WORKED_EXAMPLE to engine output', () => {
    const r = generateDpmoResult({
      defects: WORKED_EXAMPLE.inputs.defects,
      units: WORKED_EXAMPLE.inputs.units,
      opportunitiesPerUnit: WORKED_EXAMPLE.inputs.opportunitiesPerUnit,
    });
    assert.equal(r.totalOpportunities, WORKED_EXAMPLE.outputs.totalOpportunities);
    assert.ok(Math.abs(r.dpo - WORKED_EXAMPLE.outputs.dpo) < 1e-6);
    assert.equal(r.dpmo, WORKED_EXAMPLE.outputs.dpmo);
    assert.ok(Math.abs(r.dpu - WORKED_EXAMPLE.outputs.dpu) < 1e-6);
    assert.ok(
      Math.abs(r.defectPercentage - WORKED_EXAMPLE.outputs.defectPercentage) <
        1e-6
    );
    assert.ok(
      Math.abs(
        r.defectFreePercentage - WORKED_EXAMPLE.outputs.defectFreePercentage
      ) < 1e-6
    );
    assert.equal(formatDpmo(r.dpmo), WORKED_EXAMPLE.outputs.displayDpmo);
  });
});
