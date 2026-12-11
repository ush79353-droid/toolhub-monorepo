import assert from 'node:assert/strict';
import { calculateBasdai, calculateBasdaiFromInput } from './calculation';
import { validateBasdaiInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const zero = calculateBasdai({
  q1: 0,
  q2: 0,
  q3: 0,
  q4: 0,
  q5: 0,
  q6: 0,
});
assert.equal(zero.score, 0);
assert.equal(zero.band, 'controlled');

const ten = calculateBasdai({
  q1: 10,
  q2: 10,
  q3: 10,
  q4: 10,
  q5: 10,
  q6: 10,
});
assert.equal(ten.score, 10);
assert.equal(ten.band, 'active');

// Mixed: (2+4+6+8+(5+7)/2)/5 = (20+6)/5 = 5.2
const mixed = calculateBasdai({
  q1: 2,
  q2: 4,
  q3: 6,
  q4: 8,
  q5: 5,
  q6: 7,
});
assert.equal(mixed.score, 5.2);
assert.equal(mixed.band, 'active');

// Threshold edge: (4+4+4+4+(4+4)/2)/5 = 4
const edge = calculateBasdai({
  q1: 4,
  q2: 4,
  q3: 4,
  q4: 4,
  q5: 4,
  q6: 4,
});
assert.equal(edge.score, 4);
assert.equal(edge.band, 'active');

const justBelow = calculateBasdai({
  q1: 3,
  q2: 3,
  q3: 3,
  q4: 3,
  q5: 3,
  q6: 3,
});
assert.equal(justBelow.score, 3);
assert.equal(justBelow.band, 'controlled');

assert.equal(calculateBasdaiFromInput(createDefaultInput()), null);

const partial = validateBasdaiInput({
  ...createDefaultInput(),
  q1: '5',
});
assert.equal(partial.result, null);
assert.equal(partial.answeredCount, 1);

const full = validateBasdaiInput({
  q1: '2',
  q2: '4',
  q3: '6',
  q4: '8',
  q5: '5',
  q6: '7',
});
assert.equal(full.isValid, true);
assert.equal(full.result?.formattedScore, '5.2');

const example = calculateBasdai(WORKED_EXAMPLE.inputs);
assert.equal(example.score, WORKED_EXAMPLE.outputs.score);
assert.equal(example.band, WORKED_EXAMPLE.outputs.band);
assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
assert.equal(example.formattedScore, WORKED_EXAMPLE.outputs.formattedScore);

console.log('basdai-score calculation.test.ts: ok');
