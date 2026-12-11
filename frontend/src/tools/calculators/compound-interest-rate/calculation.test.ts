import {
  calculateCompoundInterestRate,
  roundRate4,
  solveAnnualNominalRate,
} from './calculation';
import { createDefaultCompoundInterestRateInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

function approx(actual: number, expected: number, tol = 1e-4): boolean {
  return Math.abs(actual - expected) <= tol;
}

{
  const rate = solveAnnualNominalRate(10_000, 18_000, 12, 10);
  assert(rate !== null, 'reference rate should solve');
  assert(approx(roundRate4(rate!), 5.8923), `expected ~5.8923, got ${rate}`);
}

{
  const result = calculateCompoundInterestRate(createDefaultCompoundInterestRateInput());
  assert(result.defined, 'defaults should calculate');
  assert(result.surplus === 8_000, `surplus ${result.surplus}`);
  assert(
    result.annualNominalRatePercent === 5.8923,
    `rate ${result.annualNominalRatePercent}`
  );
}

{
  const declining = calculateCompoundInterestRate({
    ...createDefaultCompoundInterestRateInput(),
    finalBalance: 8_000,
  });
  assert(declining.defined, 'declining balance should calculate');
  assert(
    (declining.annualNominalRatePercent ?? 0) < 0,
    'declining balance should yield negative rate'
  );
}

{
  const zeroTerm = calculateCompoundInterestRate({
    ...createDefaultCompoundInterestRateInput(),
    termYears: 0,
    termMonths: 0,
  });
  assert(!zeroTerm.defined, 'zero term must fail');
}

{
  const badPv = calculateCompoundInterestRate({
    ...createDefaultCompoundInterestRateInput(),
    initialBalance: 0,
  });
  assert(!badPv.defined, 'zero initial must fail');
}

{
  const result = calculateCompoundInterestRate({
    initialBalance: WORKED_EXAMPLE.inputs.initialBalance,
    finalBalance: WORKED_EXAMPLE.inputs.finalBalance,
    compounding: WORKED_EXAMPLE.inputs.compounding,
    termYears: WORKED_EXAMPLE.inputs.termYears,
    termMonths: WORKED_EXAMPLE.inputs.termMonths,
    currency: WORKED_EXAMPLE.inputs.currency,
  });
  assert(result.defined === WORKED_EXAMPLE.outputs.defined, 'worked example defined');
  assert(
    result.surplus === WORKED_EXAMPLE.outputs.surplus,
    `surplus ${result.surplus}`,
  );
  assert(
    result.periodsPerYear === WORKED_EXAMPLE.outputs.periodsPerYear,
    `periods ${result.periodsPerYear}`,
  );
  assert(
    Math.abs(
      (result.termYearsExact ?? 0) - WORKED_EXAMPLE.outputs.termYearsExact,
    ) < 1e-6,
    `termYearsExact ${result.termYearsExact}`,
  );
  assert(
    result.annualNominalRatePercent ===
      WORKED_EXAMPLE.outputs.annualNominalRatePercent,
    `rate ${result.annualNominalRatePercent}`,
  );
}

console.log('compound-interest-rate calculation.test.ts: ok');
