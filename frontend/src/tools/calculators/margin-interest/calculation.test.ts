import assert from 'node:assert/strict';
import { calculateMarginInterestInBorrowed } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMarginInterestInBorrowed({ ...WORKED_EXAMPLE.inputs });
assert.ok(example !== null);
assert.ok(Math.abs(example - WORKED_EXAMPLE.outputs.marginInterest) < 1e-6);

console.log('margin-interest/calculation.test.ts: ok');
