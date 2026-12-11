import assert from 'node:assert/strict';
import { calculateLungCapacity } from './calculation';
import { createDefaultInput, createExampleInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const blank = calculateLungCapacity(createDefaultInput());
assert.equal(blank.tlc, null);

const ex = calculateLungCapacity(createExampleInput());
assert.equal(ex.tlc, 6);
assert.equal(ex.vc, 4.5);
assert.equal(ex.frc, 2.5);
assert.equal(ex.ic, 3.5);

const partial = calculateLungCapacity({
  irvText: '3',
  tvText: '0.5',
  ervText: '',
  rvText: '',
  unit: 'L',
});
assert.equal(partial.ic, 3.5);
assert.equal(partial.vc, null);
assert.equal(partial.tlc, null);

const worked = calculateLungCapacity(WORKED_EXAMPLE.inputs);
assert.equal(worked.tlc, WORKED_EXAMPLE.outputs.tlc);
assert.equal(worked.vc, WORKED_EXAMPLE.outputs.vc);
assert.equal(worked.frc, WORKED_EXAMPLE.outputs.frc);
assert.equal(worked.ic, WORKED_EXAMPLE.outputs.ic);
assert.equal(worked.formattedTlc, WORKED_EXAMPLE.outputs.formattedTlc);
assert.equal(worked.formattedVc, WORKED_EXAMPLE.outputs.formattedVc);
assert.equal(worked.formattedFrc, WORKED_EXAMPLE.outputs.formattedFrc);
assert.equal(worked.formattedIc, WORKED_EXAMPLE.outputs.formattedIc);

console.log('lung-capacity calculation.test.ts: ok');
