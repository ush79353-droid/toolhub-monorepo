import assert from 'node:assert/strict';
import { calculateDudit } from './calculation';
import { createDefaultInput } from './types';
import { validateDuditInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Omitted item → no result
{
  const v = validateDuditInput(createDefaultInput());
  assert.equal(v.result, null);
  assert.ok(v.errors.q1);
}

// All zero → 0
{
  const r = calculateDudit({
    sex: 'female',
    q1: 0, q2: 0, q3: 0, q4: 0, q5: 0, q6: 0, q7: 0, q8: 0, q9: 0, q10: 0, q11: 0,
  });
  assert.equal(r.total, 0);
  assert.match(r.interpretation, /below/i);
}

// Maximal → 44
{
  const r = calculateDudit({
    sex: 'male',
    q1: 4, q2: 4, q3: 4, q4: 4, q5: 4, q6: 4, q7: 4, q8: 4, q9: 4, q10: 4, q11: 4,
  });
  assert.equal(r.total, 44);
  assert.match(r.interpretation, /25/i);
}

// Female cut at 2
{
  const r = calculateDudit({
    sex: 'female',
    q1: 2, q2: 0, q3: 0, q4: 0, q5: 0, q6: 0, q7: 0, q8: 0, q9: 0, q10: 0, q11: 0,
  });
  assert.equal(r.total, 2);
  assert.match(r.interpretation, /screening cut/i);
}

{
  const r = calculateDudit(WORKED_EXAMPLE.inputs);
  assert.equal(r.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('dudit calculation.test.ts: ok');
