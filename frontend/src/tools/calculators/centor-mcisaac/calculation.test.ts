import assert from 'node:assert/strict';
import { calculateCentor, calculateCentorFromInput } from './calculation';
import { validateCentorInput } from './validation';
import { createDefaultInput } from './types';

const max = calculateCentor({
  fever: true,
  tonsillarExudate: true,
  tenderNodes: true,
  coughAbsent: true,
  ageBand: '3-14',
});
assert.equal(max.total, 5);

const min = calculateCentor({
  fever: false,
  tonsillarExudate: false,
  tenderNodes: false,
  coughAbsent: false,
  ageBand: '45+',
});
assert.equal(min.total, -1);

const midAge = calculateCentor({
  fever: true,
  tonsillarExudate: false,
  tenderNodes: false,
  coughAbsent: false,
  ageBand: '15-44',
});
assert.equal(midAge.total, 1);

assert.equal(
  calculateCentorFromInput({
    fever: 'yes',
    tonsillarExudate: 'yes',
    tenderNodes: 'yes',
    coughAbsent: 'yes',
    ageBand: '3-14',
  })?.total,
  5
);

const partial = validateCentorInput({
  ...createDefaultInput(),
  fever: 'yes',
});
assert.equal(partial.result, null);
assert.equal(partial.answeredCount, 1);

console.log('centor-mcisaac calculation.test.ts: ok');
