import assert from 'node:assert/strict';
import { calculateAldreteScore, pointsFromSelect } from './calculation';
import { validateAldreteInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(pointsFromSelect(''), null);
assert.equal(pointsFromSelect('2'), 2);

const allTwo = calculateAldreteScore({
  consciousness: '2',
  mobility: '2',
  respiration: '2',
  circulation: '2',
  color: '2',
});
assert.equal(allTwo?.total, 10);
assert.equal(allTwo?.band, 'ready');

const allZero = calculateAldreteScore({
  consciousness: '0',
  mobility: '0',
  respiration: '0',
  circulation: '0',
  color: '0',
});
assert.equal(allZero?.total, 0);
assert.equal(allZero?.band, 'observe');

const eight = calculateAldreteScore({
  consciousness: '2',
  mobility: '2',
  respiration: '2',
  circulation: '2',
  color: '0',
});
assert.equal(eight?.total, 8);
assert.equal(eight?.band, 'observe');

const nine = calculateAldreteScore({
  consciousness: '2',
  mobility: '2',
  respiration: '2',
  circulation: '2',
  color: '1',
});
assert.equal(nine?.total, 9);
assert.equal(nine?.band, 'ready');

const missing = validateAldreteInput({
  ...createDefaultInput(),
  consciousness: '2',
});
assert.equal(missing.result, null);
assert.equal(missing.answeredCount, 1);

const blank = validateAldreteInput(createDefaultInput());
assert.equal(blank.result, null);

const valid = validateAldreteInput({
  consciousness: '2',
  mobility: '1',
  respiration: '2',
  circulation: '1',
  color: '2',
});
assert.equal(valid.isValid, true);
assert.equal(valid.result?.total, 8);

{
  const example = calculateAldreteScore(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
}

console.log('aldrete-score calculation.test.ts: ok');

