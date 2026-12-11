import { calculateBloodPregnancyHcg } from '../blood-pregnancy-hcg/calculation';
import { createEmptyInput } from '../blood-pregnancy-hcg/types';
import {
  ARTICLE_THESIS,
  calculateFalseNegativePregnancyTest,
  shareFalseNegativePregnancyTestText,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

const input = { ...createEmptyInput(), lastPeriodIso: '2026-01-01' };
const a = calculateFalseNegativePregnancyTest(input);
const b = calculateBloodPregnancyHcg(input);
assert(a != null && b != null, 'both');
assert(a!.naturalUrineIso === b!.naturalUrineIso, 'urine identity');
assert(a!.naturalBloodIso === b!.naturalBloodIso, 'blood identity');
assert(ARTICLE_THESIS.toLowerCase().includes('false-negative'), 'thesis');
assert(!ARTICLE_THESIS.toLowerCase().includes('probability %'), 'no fake pct');
const share = shareFalseNegativePregnancyTestText(
  'https://example.com/tools/what-is-a-false-negative-pregnancy-test',
);
assert(!share.includes('2026-01-01'), 'privacy');

{
  const r = calculateFalseNegativePregnancyTest({ ...WORKED_EXAMPLE.inputs });
  assert(r != null, 'worked example result');
  assert(r!.ovulationIso === WORKED_EXAMPLE.outputs.ovulationIso, 'ovulation');
  assert(r!.naturalBloodIso === WORKED_EXAMPLE.outputs.naturalBloodIso, 'blood');
  assert(r!.naturalUrineIso === WORKED_EXAMPLE.outputs.naturalUrineIso, 'urine');
  assert(r!.interpretation === WORKED_EXAMPLE.outputs.interpretation, 'interpretation');
}

console.log('false-negative-pregnancy-test calculation.test.ts: ok');
