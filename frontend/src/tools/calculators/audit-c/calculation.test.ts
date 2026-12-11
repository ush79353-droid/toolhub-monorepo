/**
 * Run: cd frontend && npx tsx src/tools/calculators/audit-c/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateAuditC,
  computeAuditCScore,
  frequencyPoints,
  positiveThreshold,
} from './calculation';
import { createDefaultInput } from './types';
import { validateAuditCInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  check(frequencyPoints('') === null, 'unanswered ≠ 0');
  check(frequencyPoints('never') === 0, 'never is 0');
  check(positiveThreshold('') === null, 'sex unset');
  check(positiveThreshold('male') === 4, 'male threshold');
  check(positiveThreshold('female') === 3, 'female threshold');
}

{
  check(computeAuditCScore(1, 1, 0) === 2, 'subtotal');
  check(computeAuditCScore(4, 4, 4) === 12, 'max');
}

{
  const blank = calculateAuditC(createDefaultInput());
  check(blank.score == null, 'blank result');
}

{
  const partial = calculateAuditC({
    sex: 'male',
    frequency: 'never',
    quantity: '',
    binge: 'never',
  });
  check(partial.score == null, 'partial unanswered');
}

{
  const r = calculateAuditC({
    sex: 'male',
    frequency: 'monthly_or_less',
    quantity: 'three_or_four',
    binge: 'never',
  });
  check(r.score === 2, `male 2 ${r.score}`);
  check(r.screenBand === 'negative', 'male 2 negative');
}

{
  const r = calculateAuditC({
    sex: 'male',
    frequency: 'two_to_four_month',
    quantity: 'three_or_four',
    binge: 'less_than_monthly',
  });
  // 2+1+1 = 4 → positive for men
  check(r.score === 4, `male 4 ${r.score}`);
  check(r.screenBand === 'positive', 'male 4 positive');
}

{
  const r = calculateAuditC({
    sex: 'female',
    frequency: 'monthly_or_less',
    quantity: 'three_or_four',
    binge: 'never',
  });
  // 1+1+0 = 2 → negative for women (<3)
  check(r.score === 2, `female 2 ${r.score}`);
  check(r.screenBand === 'negative', 'female 2 negative');
}

{
  const r = calculateAuditC({
    sex: 'female',
    frequency: 'monthly_or_less',
    quantity: 'three_or_four',
    binge: 'less_than_monthly',
  });
  // 1+1+1 = 3 → positive for women
  check(r.score === 3, `female 3 ${r.score}`);
  check(r.screenBand === 'positive', 'female 3 positive');
}

{
  const v = validateAuditCInput(createDefaultInput());
  check(v.result != null && v.result.score == null, 'validate blank');
}

{
  const example = calculateAuditC(WORKED_EXAMPLE.inputs);
  assert.equal(example.score, WORKED_EXAMPLE.outputs.score);
  assert.equal(example.frequencyPoints, WORKED_EXAMPLE.outputs.frequencyPoints);
  assert.equal(example.quantityPoints, WORKED_EXAMPLE.outputs.quantityPoints);
  assert.equal(example.bingePoints, WORKED_EXAMPLE.outputs.bingePoints);
  assert.equal(example.screenBand, WORKED_EXAMPLE.outputs.screenBand);
  assert.equal(example.threshold, WORKED_EXAMPLE.outputs.threshold);
  assert.equal(example.statusHeadline, WORKED_EXAMPLE.outputs.statusHeadline);
  assert.equal(example.statusDetail, WORKED_EXAMPLE.outputs.statusDetail);
}

console.log('audit-c calculation.test.ts: ok');
