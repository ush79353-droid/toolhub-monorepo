import assert from 'node:assert/strict';
import {
  calculateInterestCoverageRatio,
  formatCoverageRatio,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateInterestCoverageRatio(WORKED_EXAMPLE.inputs);
assert.ok(example != null);
assert.equal(example, WORKED_EXAMPLE.outputs.coverageRatio);
assert.equal(formatCoverageRatio(example), WORKED_EXAMPLE.outputs.display);

console.log('interest-coverage-ratio/calculation.test.ts: ok');
