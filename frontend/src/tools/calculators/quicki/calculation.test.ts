import assert from 'node:assert/strict';
import { calculateQuicki } from './calculation';
import { createDefaultInput } from './types';
import { validateQuickiInput } from './validation';

// 1/(log10(10)+log10(100)) = 1/3 ≈ 0.333 (prompt ≈0.335 is approximate)
const r = calculateQuicki(10, 100);
assert.ok(r);
assert.ok(Math.abs(r!.quicki - 1 / 3) < 1e-12);
assert.equal(r!.formattedQuicki, '0.333');

const blank = validateQuickiInput(createDefaultInput());
assert.equal(blank.isValid, false);

const ok = validateQuickiInput({
  ...createDefaultInput(),
  fastingInsulin: '10',
  fastingGlucose: '100',
});
assert.equal(ok.isValid, true);
assert.equal(ok.result?.formattedQuicki, '0.333');

console.log('quicki calculation.test.ts: ok');
