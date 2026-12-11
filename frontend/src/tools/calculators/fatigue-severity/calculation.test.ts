import assert from 'node:assert/strict';
import { calculateFss } from './calculation';
import type { FssAnswer, FssInput } from './types';
import { createDefaultInput } from './types';
import { validateFssInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function fill(score: FssAnswer): FssInput {
  const base = createDefaultInput();
  (Object.keys(base) as (keyof FssInput)[]).forEach((k) => {
    base[k] = score;
  });
  return base;
}

assert.equal(calculateFss(createDefaultInput()), null);

const all1 = calculateFss(fill('1'));
assert.ok(all1);
assert.equal(all1.mean, 1);
assert.equal(all1.total, 9);
assert.equal(all1.aboveThreshold, false);

const all7 = calculateFss(fill('7'));
assert.ok(all7);
assert.equal(all7.mean, 7);
assert.equal(all7.total, 63);
assert.equal(all7.aboveThreshold, true);

const threshold = calculateFss(fill('4'));
assert.ok(threshold);
assert.equal(threshold.mean, 4);
assert.equal(threshold.total, 36);
assert.equal(threshold.aboveThreshold, true);

const mixed: FssInput = {
  motivation: '1',
  exercise: '2',
  easilyFatigued: '3',
  physicalFunctioning: '4',
  frequentProblems: '5',
  sustainedPhysical: '6',
  duties: '7',
  disabling: '1',
  workFamilySocial: '2',
};
const mixedResult = calculateFss(mixed);
assert.ok(mixedResult);
assert.equal(mixedResult.total, 31);
assert.ok(Math.abs(mixedResult.mean - 31 / 9) < 1e-9);

const partial = validateFssInput({
  ...createDefaultInput(),
  motivation: '5',
  exercise: '5',
});
assert.equal(partial.isValid, false);
assert.equal(partial.answeredCount, 2);

const example = calculateFss(WORKED_EXAMPLE.inputs);
assert.ok(example);
assert.equal(example.mean, WORKED_EXAMPLE.outputs.mean);
assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
assert.equal(example.aboveThreshold, WORKED_EXAMPLE.outputs.aboveThreshold);
assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);

console.log('fatigue-severity calculation.test.ts: ok');
