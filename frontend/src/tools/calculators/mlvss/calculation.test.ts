import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMlvssIndustrial,
  calculateMlvssLaboratory,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('MLVSS', () => {
  it('lab: 1 dm³, 1→3 g filter, 2→2.5 g crucible → MLVSS 1500 mg/L', () => {
    const r = calculateMlvssLaboratory({
      mlssSampleDm3: 1,
      mlssFilterG: 1,
      mlssFilterResidueG: 3,
      fsSampleDm3: 1,
      fsCrucibleG: 2,
      fsCrucibleAshG: 2.5,
    });
    assert.equal(r.mlssGL, 2);
    assert.equal(r.fixedSolidsGL, 0.5);
    assert.equal(r.mlvssMgL, 1500);
  });

  it('industrial COD/F/M path is positive', () => {
    const r = calculateMlvssIndustrial({
      untreatedCodMgL: 400,
      primaryTreatedCodMgL: 100,
      flowMgd: 1,
      fMRatio: 0.3,
      lengthFt: 100,
      widthFt: 20,
      sideWallDepthFt: 15,
      freeBoardFt: 2,
    });
    assert.ok(r.mlvssMgL > 0);
    assert.equal(r.primaryEffluentCod, 300);
  });

  it('rejects negative residue difference', () => {
    assert.throws(() =>
      calculateMlvssLaboratory({
        mlssSampleDm3: 1,
        mlssFilterG: 3,
        mlssFilterResidueG: 1,
        fsSampleDm3: 1,
        fsCrucibleG: 1,
        fsCrucibleAshG: 1.1,
      }),
    );
  });
});

const worked = calculateMlvssLaboratory({ ...WORKED_EXAMPLE.inputs });
assert.equal(worked.method, WORKED_EXAMPLE.outputs.method);
assert.equal(worked.mlssGL, WORKED_EXAMPLE.outputs.mlssGL);
assert.equal(worked.fixedSolidsGL, WORKED_EXAMPLE.outputs.fixedSolidsGL);
assert.equal(worked.mlvssMgL, WORKED_EXAMPLE.outputs.mlvssMgL);
assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('mlvss calculation.test.ts: ok');
