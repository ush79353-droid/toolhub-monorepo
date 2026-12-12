/**
 * Assert self-check. Run:
 * npx tsx src/tools/calculators/retirement-withdrawal/calculation.test.ts
 */
import {
  calculateRetirementWithdrawal,
  firstWithdrawalLevel,
  periodRateFromAnnual,
  screenshotDefaultWithdrawal,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

const shot = screenshotDefaultWithdrawal();
assert(Math.abs(shot - 600.25) < 0.01, `screenshot default got ${shot}`);

const r = periodRateFromAnnual(4, 'annually', 'monthly');
assert(r != null && r > 0, 'period rate');
const w = firstWithdrawalLevel(100_000, 0, r!, 240, 'beginning');
assert(w != null && Math.abs(w - 600.25) < 0.01, `level W ${w}`);

const full = calculateRetirementWithdrawal({
  mode: 'withdrawal',
  currency: 'PKR',
  balanceAtRetirement: 100_000,
  ageNow: 30,
  retireAge: 50,
  yearsInRetirement: 20,
  withdrawalAmount: 0,
  annualInterestRatePercent: 4,
  inflationBeforePercent: 0,
  inflationAfterPercent: 0,
  paymentFrequency: 'monthly',
  compounding: 'annually',
  timing: 'beginning',
  endBalance: 0,
  baseCalendarYear: 2026,
});
assert(full != null, 'full result');
assert(
  Math.abs(full!.withdrawalAmount - 600.25) < 0.01,
  `full W ${full!.withdrawalAmount}`
);
assert(full!.yearlyBalances.length > 1, 'yearly chart points');
assert(full!.yearlyBalances[0]!.calendarYear === 2046, 'retire year 2026+20');

const zeroRate = calculateRetirementWithdrawal({
  mode: 'withdrawal',
  currency: 'USD',
  balanceAtRetirement: 120_000,
  ageNow: 65,
  retireAge: 65,
  yearsInRetirement: 10,
  withdrawalAmount: 0,
  annualInterestRatePercent: 0,
  inflationBeforePercent: 0,
  inflationAfterPercent: 0,
  paymentFrequency: 'annually',
  compounding: 'annually',
  timing: 'end',
  endBalance: 0,
  baseCalendarYear: 2026,
});
assert(zeroRate != null, 'zero rate');
assert(
  Math.abs(zeroRate!.withdrawalAmount - 12_000) < 0.01,
  `zero-rate W ${zeroRate!.withdrawalAmount}`
);

const duration = calculateRetirementWithdrawal({
  mode: 'duration',
  currency: 'USD',
  balanceAtRetirement: 100_000,
  ageNow: 65,
  retireAge: 65,
  yearsInRetirement: 0,
  withdrawalAmount: 600.25,
  annualInterestRatePercent: 4,
  inflationBeforePercent: 0,
  inflationAfterPercent: 0,
  paymentFrequency: 'monthly',
  compounding: 'annually',
  timing: 'beginning',
  endBalance: 0,
  baseCalendarYear: 2026,
});
assert(duration != null && !duration!.neverDepletes, 'duration solves');
assert(
  Math.abs(duration!.yearsInRetirement - 20) < 0.15,
  `duration years ${duration!.yearsInRetirement}`
);

{
  const example = calculateRetirementWithdrawal({ ...WORKED_EXAMPLE.inputs });
  assert(example != null, 'worked example result');
  assert(
    example!.yearsToRetirement === WORKED_EXAMPLE.outputs.yearsToRetirement,
    'worked yearsToRetirement',
  );
  assert(
    example!.yearsInRetirement === WORKED_EXAMPLE.outputs.yearsInRetirement,
    'worked yearsInRetirement',
  );
  assert(
    Math.abs(
      example!.withdrawalAmount - WORKED_EXAMPLE.outputs.withdrawalAmount,
    ) < 1e-6,
    'worked withdrawalAmount',
  );
  assert(
    example!.totalPeriods === WORKED_EXAMPLE.outputs.totalPeriods,
    'worked totalPeriods',
  );
  assert(
    Math.abs(example!.periodRate - WORKED_EXAMPLE.outputs.periodRate) < 1e-6,
    'worked periodRate',
  );
  assert(
    example!.neverDepletes === WORKED_EXAMPLE.outputs.neverDepletes,
    'worked neverDepletes',
  );
  assert(
    example!.depletedExactly === WORKED_EXAMPLE.outputs.depletedExactly,
    'worked depletedExactly',
  );
  assert(
    example!.formattedWithdrawal === WORKED_EXAMPLE.outputs.formattedWithdrawal,
    'worked formattedWithdrawal',
  );
  assert(
    example!.yearlyBalances[0]!.calendarYear ===
      WORKED_EXAMPLE.outputs.firstCalendarYear,
    'worked firstCalendarYear',
  );
}

console.log('retirement-withdrawal calculation.test.ts: ok');
