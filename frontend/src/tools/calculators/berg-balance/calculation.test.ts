import assert from 'node:assert/strict';
import { calculateBerg, calculateBergFromInput } from './calculation';
import { validateBergInput } from './validation';
import { createDefaultInput, type BergInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculateBerg(Array(14).fill(0)).total, 0);
assert.equal(calculateBerg(Array(14).fill(0)).band, 'high');
assert.equal(calculateBerg(Array(14).fill(4)).total, 56);
assert.equal(calculateBerg(Array(14).fill(4)).band, 'low');
assert.equal(calculateBerg(Array(14).fill(2)).total, 28);
assert.equal(calculateBerg(Array(14).fill(2)).band, 'medium');
assert.equal(calculateBerg([...Array(13).fill(4), 1]).total, 53);

const allFour = createDefaultInput();
for (const k of Object.keys(allFour) as (keyof BergInput)[]) {
  allFour[k] = '4';
}
assert.equal(calculateBergFromInput(allFour)?.total, 56);

const partial = validateBergInput({
  ...createDefaultInput(),
  sitToStand: '4',
});
assert.equal(partial.result, null);
assert.equal(partial.answeredCount, 1);

assert.equal(validateBergInput(createDefaultInput()).result, null);

{
  const worked = calculateBerg([...WORKED_EXAMPLE.inputs.scores]);
  assert.equal(worked.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(worked.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(worked.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
}

console.log('berg-balance calculation.test.ts: ok');
