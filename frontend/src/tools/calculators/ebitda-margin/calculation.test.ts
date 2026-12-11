import assert from 'node:assert/strict';
import {
  calculateEbitdaMargin,
  formatEbitdaMarginPercent,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const margin = calculateEbitdaMargin(WORKED_EXAMPLE.inputs);
assert.ok(margin !== null);
assert.ok(Math.abs(margin - WORKED_EXAMPLE.outputs.margin) < 1e-6);
assert.equal(
  formatEbitdaMarginPercent(margin),
  WORKED_EXAMPLE.outputs.display
);

console.log('ebitda-margin calculation.test.ts: ok');
