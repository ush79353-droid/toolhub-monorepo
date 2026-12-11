import assert from 'node:assert/strict';
import { calculateCentor, calculateCentorFromInput } from './calculation';
import { validateCentorInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const result = calculateCentor(WORKED_EXAMPLE.inputs);
  assert.equal(result.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(result.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
  assert.equal(result.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
}

console.log('centor-mcisaac calculation.test.ts: ok');
