import assert from 'node:assert/strict';
import { calculateBeighton, pointsFromAnswer } from './calculation';
import { validateBeightonInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(pointsFromAnswer(''), null);
assert.equal(pointsFromAnswer('yes'), 1);
assert.equal(pointsFromAnswer('no'), 0);

const allNo = createDefaultInput();
for (const k of Object.keys(allNo) as (keyof typeof allNo)[]) {
  allNo[k] = 'no';
}
assert.equal(calculateBeighton(allNo)?.total, 0);

const allYes = createDefaultInput();
for (const k of Object.keys(allYes) as (keyof typeof allYes)[]) {
  allYes[k] = 'yes';
}
assert.equal(calculateBeighton(allYes)?.total, 9);

const unilateral = createDefaultInput();
for (const k of Object.keys(unilateral) as (keyof typeof unilateral)[]) {
  unilateral[k] = 'no';
}
unilateral.pinkyLeft = 'yes';
unilateral.thumbLeft = 'yes';
unilateral.elbowLeft = 'yes';
unilateral.kneeLeft = 'yes';
unilateral.spine = 'yes';
assert.equal(calculateBeighton(unilateral)?.total, 5);

const partial = validateBeightonInput({
  ...createDefaultInput(),
  spine: 'yes',
});
assert.equal(partial.result, null);
assert.equal(partial.answeredCount, 1);

const blank = validateBeightonInput(createDefaultInput());
assert.equal(blank.result, null);

const worked = calculateBeighton({ ...WORKED_EXAMPLE.inputs });
assert.ok(worked);
assert.equal(worked.total, WORKED_EXAMPLE.outputs.total);
assert.equal(worked.positives, WORKED_EXAMPLE.outputs.positives);

console.log('beighton-score calculation.test.ts: ok');
