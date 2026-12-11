/**
 * Run: cd frontend && npx tsx src/tools/calculators/audit-score/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateAuditScore } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const r = calculateAuditScore(createDefaultInput());
  check(r.consumption === 2, `c ${r.consumption}`);
  check(r.dependence === 0, `d ${r.dependence}`);
  check(r.harm === 0, `h ${r.harm}`);
  check(r.total === 2, `t ${r.total}`);
  check(r.interpretation.includes('2 points'), 'interp');
  check(r.interpretation.includes('probably do not'), 'low risk copy');
}

{
  // All Never / 1-2 drinks → 0
  const r = calculateAuditScore({
    sex: 'male',
    q1: 0,
    q2: 0,
    q3: 0,
    q4: 0,
    q5: 0,
    q6: 0,
    q7: 0,
    q8: 0,
    q9: 0,
    q10: 0,
  });
  check(r.total === 0, 'zero');
}

{
  // Max 40
  const r = calculateAuditScore({
    sex: 'male',
    q1: 4,
    q2: 4,
    q3: 4,
    q4: 4,
    q5: 4,
    q6: 4,
    q7: 4,
    q8: 4,
    q9: 4,
    q10: 4,
  });
  check(r.total === 40, `max ${r.total}`);
  check(r.consumption === 12, 'c12');
  check(r.dependence === 12, 'd12');
  check(r.harm === 16, 'h16');
}

{
  // Q9/Q10 only take 0/2/4
  const r = calculateAuditScore({
    ...createDefaultInput(),
    q9: 2,
    q10: 4,
  });
  check(r.harm === 6, `harm ${r.harm}`);
  check(r.total === 8, `t ${r.total}`);
}

{
  const example = calculateAuditScore(WORKED_EXAMPLE.inputs);
  assert.equal(example.consumption, WORKED_EXAMPLE.outputs.consumption);
  assert.equal(example.dependence, WORKED_EXAMPLE.outputs.dependence);
  assert.equal(example.harm, WORKED_EXAMPLE.outputs.harm);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('audit-score calculation.test.ts: ok');
