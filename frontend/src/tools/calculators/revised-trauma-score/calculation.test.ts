import assert from 'node:assert/strict';
import { calculateRevisedTraumaScore, W_GCS, W_RR, W_SBP } from './calculation';
import { validateRevisedTraumaScoreInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const normal = calculateRevisedTraumaScore(4, 4, 4);
assert.equal(normal.weightedRts, 7.8408);
assert.equal(normal.triageRts, 12);

assert.equal(
  calculateRevisedTraumaScore(0, 0, 0).weightedRts,
  0,
);

// Coefficients check
assert.equal(
  Math.round((W_GCS * 4 + W_SBP * 4 + W_RR * 4) * 10000) / 10000,
  7.8408,
);

assert.equal(
  validateRevisedTraumaScoreInput(createDefaultInput()).result,
  null,
);
assert.equal(
  validateRevisedTraumaScoreInput({
    gcsCode: '4',
    sbpCode: '4',
    rrCode: '4',
  }).result?.weightedRts,
  7.8408,
);

{
  const actual = calculateRevisedTraumaScore(
    WORKED_EXAMPLE.inputs.gcsCode,
    WORKED_EXAMPLE.inputs.sbpCode,
    WORKED_EXAMPLE.inputs.rrCode,
  );
  assert.ok(Math.abs(actual.weightedRts - WORKED_EXAMPLE.outputs.weightedRts) < 1e-6);
  assert.equal(actual.triageRts, WORKED_EXAMPLE.outputs.triageRts);
}

console.log('revised-trauma-score calculation.test.ts: ok');
