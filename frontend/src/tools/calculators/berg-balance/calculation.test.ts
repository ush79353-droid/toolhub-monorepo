import assert from 'node:assert/strict';
import { calculateBerg, calculateBergFromInput } from './calculation';
import { validateBergInput } from './validation';
import { createDefaultInput, type BergInput } from './types';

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

console.log('berg-balance calculation.test.ts: ok');
