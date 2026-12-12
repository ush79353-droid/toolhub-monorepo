/**
 * Stimulus Check 40k — assert-based engine check.
 * Run: npx tsx src/tools/calculators/stimulus-check-40k/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateStimulusCheck40k } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateStimulusCheck40k({
    filingStatus: 'single',
    dependents: 0,
    incomeAgi: 40_000,
  });
  assert.equal(r?.paymentUsd, 1200);
  assert.equal(r?.isEligible, true);
}

{
  const r = calculateStimulusCheck40k({
    filingStatus: 'single',
    dependents: 0,
    incomeAgi: 40_001,
  });
  assert.equal(r?.paymentUsd, 0);
  assert.equal(r?.isEligible, false);
}

{
  const r = calculateStimulusCheck40k({
    filingStatus: 'married',
    dependents: 2,
    incomeAgi: 80_000,
  });
  assert.equal(r?.paymentUsd, 4800);
  assert.equal(r?.incomeCapUsd, 80_000);
}

{
  const example = calculateStimulusCheck40k({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.paymentUsd, WORKED_EXAMPLE.outputs.paymentUsd);
  assert.equal(example.incomeCapUsd, WORKED_EXAMPLE.outputs.incomeCapUsd);
  assert.equal(example.eligibleDependents, WORKED_EXAMPLE.outputs.eligibleDependents);
  assert.equal(example.basePaymentUsd, WORKED_EXAMPLE.outputs.basePaymentUsd);
  assert.equal(example.dependentPaymentUsd, WORKED_EXAMPLE.outputs.dependentPaymentUsd);
  assert.equal(example.isEligible, WORKED_EXAMPLE.outputs.isEligible);
}

console.log('stimulus-check-40k/calculation.test.ts: ok');
