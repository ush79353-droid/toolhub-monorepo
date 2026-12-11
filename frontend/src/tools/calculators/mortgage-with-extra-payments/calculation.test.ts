import assert from 'node:assert/strict';
import {
  amortizingPayment,
  calculateMortgageWithExtraPayments,
  monthlyPeriodRate,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = monthlyPeriodRate(4.5, 'monthly_us_uk');
  assert.ok(Math.abs(r - 0.00375) < 1e-12);
  const pmt = amortizingPayment(135_000, r, 240);
  assert.ok(pmt !== null);
  assert.ok(Math.abs(pmt! - 854.0766579) < 0.01);
}

{
  const result = calculateMortgageWithExtraPayments({
    mortgageAmount: 135_000,
    annualRatePercent: 4.5,
    termMonths: 240,
    interestMethod: 'monthly_us_uk',
    paymentFrequency: 'accelerated_biweekly',
    dueDate: '2026-11-18',
    periodicExtra: 0,
    periodicStartDate: '2026-11-18',
    lumpSum: 0,
    lumpSumDate: '2026-11-18',
    currency: 'PKR',
  });
  assert.ok(result);
  assert.equal(result!.original.paymentCount, 240);
  assert.equal(result!.original.termYears, 20);
  assert.equal(result!.original.termMonths, 0);
  assert.ok(Math.abs(result!.original.periodicPayment - 854.08) < 0.05);
  assert.ok(Math.abs(result!.withExtra.periodicPayment - 427.04) < 0.05);
  assert.equal(result!.withExtra.termYears, 17);
  assert.equal(result!.withExtra.termMonths, 7);
  assert.ok(result!.withExtra.totalInterest < result!.original.totalInterest);
  assert.ok(result!.withExtra.paymentCount < result!.original.paymentCount * 2);
}

{
  const result = calculateMortgageWithExtraPayments({
    mortgageAmount: 135_000,
    annualRatePercent: 4.5,
    termMonths: 240,
    interestMethod: 'monthly_us_uk',
    paymentFrequency: 'monthly',
    dueDate: '2026-11-18',
    periodicExtra: 100,
    periodicStartDate: '2026-11-18',
    lumpSum: 5000,
    lumpSumDate: '2026-11-18',
    currency: 'PKR',
  });
  assert.ok(result);
  assert.ok(result!.withExtra.paymentCount < result!.original.paymentCount);
  assert.ok(result!.withExtra.totalInterest < result!.original.totalInterest);
}

{
  const invalid = calculateMortgageWithExtraPayments({
    mortgageAmount: 0,
    annualRatePercent: 4.5,
    termMonths: 240,
    interestMethod: 'monthly_us_uk',
    paymentFrequency: 'monthly',
    dueDate: '2026-11-18',
    periodicExtra: 0,
    periodicStartDate: '2026-11-18',
    lumpSum: 0,
    lumpSumDate: '2026-11-18',
    currency: 'PKR',
  });
  assert.equal(invalid, null);
}

{
  const result = calculateMortgageWithExtraPayments({ ...WORKED_EXAMPLE.inputs });
  assert.ok(result);
  assert.ok(Math.abs(result.monthlyPayment - WORKED_EXAMPLE.outputs.monthlyPayment) < 1e-6);
  assert.equal(result.original.paymentCount, WORKED_EXAMPLE.outputs.originalPaymentCount);
  assert.ok(
    Math.abs(result.original.totalInterest - WORKED_EXAMPLE.outputs.originalTotalInterest) < 1e-6,
  );
  assert.ok(
    Math.abs(result.original.periodicPayment - WORKED_EXAMPLE.outputs.originalPeriodicPayment) <
      1e-6,
  );
  assert.equal(result.original.payoffDate, WORKED_EXAMPLE.outputs.originalPayoffDate);
  assert.equal(result.original.termYears, WORKED_EXAMPLE.outputs.originalTermYears);
  assert.equal(result.original.termMonths, WORKED_EXAMPLE.outputs.originalTermMonths);
  assert.equal(result.withExtra.paymentCount, WORKED_EXAMPLE.outputs.withExtraPaymentCount);
  assert.ok(
    Math.abs(result.withExtra.totalInterest - WORKED_EXAMPLE.outputs.withExtraTotalInterest) <
      1e-6,
  );
  assert.ok(
    Math.abs(result.withExtra.periodicPayment - WORKED_EXAMPLE.outputs.withExtraPeriodicPayment) <
      1e-6,
  );
  assert.equal(result.withExtra.payoffDate, WORKED_EXAMPLE.outputs.withExtraPayoffDate);
  assert.equal(result.withExtra.termYears, WORKED_EXAMPLE.outputs.withExtraTermYears);
  assert.equal(result.withExtra.termMonths, WORKED_EXAMPLE.outputs.withExtraTermMonths);
  assert.equal(result.termSavedYears, WORKED_EXAMPLE.outputs.termSavedYears);
  assert.equal(result.termSavedMonths, WORKED_EXAMPLE.outputs.termSavedMonths);
  assert.ok(
    Math.abs(result.interestDifference - WORKED_EXAMPLE.outputs.interestDifference) < 1e-6,
  );
}

console.log('mortgage-with-extra-payments calculation.test.ts: ok');
