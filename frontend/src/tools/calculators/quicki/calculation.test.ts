import assert from 'node:assert/strict';
import { calculateQuicki } from './calculation';
import { createDefaultInput } from './types';
import { validateQuickiInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const worked = calculateQuicki(
    WORKED_EXAMPLE.inputs.fastingInsulin,
    WORKED_EXAMPLE.inputs.fastingGlucose,
  );
  assert.ok(worked);
  assert.ok(Math.abs(worked.quicki - WORKED_EXAMPLE.outputs.quicki) < 1e-6);
  assert.equal(worked.formattedQuicki, WORKED_EXAMPLE.outputs.formattedQuicki);
}

console.log('quicki calculation.test.ts: ok');
