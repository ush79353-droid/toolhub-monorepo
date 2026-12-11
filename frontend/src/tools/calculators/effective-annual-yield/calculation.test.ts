/**
 * Run: npx tsx src/tools/calculators/effective-annual-yield/calculation.test.ts
 */
import assert from 'node:assert/strict';
import { calculateEffectiveAnnualYield } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateEffectiveAnnualYield(
    WORKED_EXAMPLE.inputs.faceValue,
    WORKED_EXAMPLE.inputs.annualCouponPayment,
    WORKED_EXAMPLE.inputs.couponFrequency,
    WORKED_EXAMPLE.inputs.currency,
  );
  assert.ok(r);
  assert.equal(r.couponRatePercent, WORKED_EXAMPLE.outputs.couponRatePercent);
  assert.equal(r.compoundsPerYear, WORKED_EXAMPLE.outputs.compoundsPerYear);
  assert.ok(
    Math.abs(
      r.effectiveAnnualYieldPercent - WORKED_EXAMPLE.outputs.effectiveAnnualYieldPercent,
    ) < 1e-6,
  );
  assert.equal(
    r.formattedCouponRatePercent,
    WORKED_EXAMPLE.outputs.formattedCouponRatePercent,
  );
  assert.equal(
    r.formattedEffectiveAnnualYieldPercent,
    WORKED_EXAMPLE.outputs.formattedEffectiveAnnualYieldPercent,
  );
}

console.log('effective-annual-yield calculation.test.ts: ok');
