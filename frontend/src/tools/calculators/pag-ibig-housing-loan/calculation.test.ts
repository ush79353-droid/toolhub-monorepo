import assert from 'node:assert/strict';
import {
  annualFromMonthly,
  calculateMonthlyPrincipalAndInterest,
  formatPhpAmount,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateMonthlyPrincipalAndInterest({
  principal: WORKED_EXAMPLE.inputs.principal,
  annualRatePercent: WORKED_EXAMPLE.inputs.annualRatePercent,
  paymentCount: WORKED_EXAMPLE.inputs.paymentCount,
});
assert.ok(example);
assert.ok(
  Math.abs(example - WORKED_EXAMPLE.outputs.monthlyPrincipalAndInterest) < 1e-6,
);
assert.equal(formatPhpAmount(example), WORKED_EXAMPLE.outputs.display);

const annual = annualFromMonthly(example);
assert.ok(annual);
assert.ok(
  Math.abs(annual - WORKED_EXAMPLE.outputs.annualPrincipalAndInterest) < 1e-6,
);

console.log('pag-ibig-housing-loan/calculation.test.ts: ok');
