import assert from 'node:assert/strict';
import { calculateQuicki } from './calculation';
import { createDefaultInput } from './types';
import { validateQuickiInput } from './validation';

const r = calculateQuicki(10, 100);
assert.ok(r);
assert.ok(Math.abs(r!.quicki - 0.3349) < 0.002);
assert.equal(r!.formattedQuicki, '0.335');

const blank = validateQuickiInput(createDefaultInput());
assert.equal(blank.isValid, false);

const ok = validateQuickiInput({
  ...createDefaultInput(),
  fastingInsulin: '10',
  fastingGlucose: '100',
});
assert.equal(ok.isValid, true);
assert.equal(ok.result?.formattedQuicki, '0.335');

console.log('quicki calculation.test.ts: ok');
