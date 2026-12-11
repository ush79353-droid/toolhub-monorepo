/**
 * Jumbo Loan Calculator — assert-based engine check.
 * Run: npx tsx src/tools/calculators/jumbo-loan/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateJumboLoan } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateJumboLoan(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.downPayment, WORKED_EXAMPLE.outputs.downPayment);
  assert.equal(example.jumboLoanAmount, WORKED_EXAMPLE.outputs.jumboLoanAmount);
  assert.equal(example.paymentCount, WORKED_EXAMPLE.outputs.paymentCount);
  assert.ok(
    Math.abs(example.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6,
  );
  assert.equal(example.payoffDate, WORKED_EXAMPLE.outputs.payoffDate);
}

console.log('jumbo-loan calculation.test.ts: ok');
