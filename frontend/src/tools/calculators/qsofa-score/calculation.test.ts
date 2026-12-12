import assert from 'node:assert/strict';
import { calculateQsofaScore } from './calculation';
import { validateQsofaScoreInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  calculateQsofaScore({ gcsAltered: false, rrHigh: false, sbpLow: false })
    .score,
  0,
);
assert.equal(
  calculateQsofaScore({ gcsAltered: true, rrHigh: true, sbpLow: true }).score,
  3,
);

// Cut points: GCS 14 (<15) scores; GCS 15 does not.
assert.equal(
  calculateQsofaScore({ gcsAltered: true, rrHigh: false, sbpLow: false })
    .gcsPoints,
  1,
);
assert.equal(
  calculateQsofaScore({ gcsAltered: false, rrHigh: false, sbpLow: false })
    .gcsPoints,
  0,
);

// RR 22 scores; RR 21 does not (encoded as rrHigh yes/no).
assert.equal(
  calculateQsofaScore({ gcsAltered: false, rrHigh: true, sbpLow: false })
    .rrPoints,
  1,
);

// SBP 100 scores (≤100); SBP 101 does not (>100).
assert.equal(
  calculateQsofaScore({ gcsAltered: false, rrHigh: false, sbpLow: true })
    .sbpPoints,
  1,
);
assert.equal(
  calculateQsofaScore({ gcsAltered: false, rrHigh: false, sbpLow: false })
    .sbpPoints,
  0,
);

assert.equal(validateQsofaScoreInput(createDefaultInput()).result, null);
assert.equal(
  validateQsofaScoreInput({
    gcsAltered: 'yes',
    rrHigh: 'yes',
    sbpLow: 'no',
  }).result?.score,
  2,
);

{
  const example = calculateQsofaScore(WORKED_EXAMPLE.inputs);
  assert.equal(example.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(example.gcsPoints, WORKED_EXAMPLE.outputs.gcsPoints);
  assert.equal(example.rrPoints, WORKED_EXAMPLE.outputs.rrPoints);
  assert.equal(example.sbpPoints, WORKED_EXAMPLE.outputs.sbpPoints);
}

console.log('qsofa-score calculation.test.ts: ok');
