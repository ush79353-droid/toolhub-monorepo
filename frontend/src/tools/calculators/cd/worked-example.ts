/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '$10,000 CD at 5% annually for 3 years',
  inputs: {
    initialDeposit: 10_000,
    interestRatePercent: 5,
    rateConvention: 'nominal' as const,
    compounding: 'annually' as const,
    depositYears: 3,
    depositMonths: 0,
    marginalTaxRatePercent: 0,
    currency: 'USD' as const,
  },
  outputs: {
    initialDeposit: 10000,
    interestRatePercent: 5,
    rateConvention: 'nominal' as const,
    compounding: 'annually' as const,
    periodsPerYear: 1,
    depositYears: 3,
    depositMonths: 0,
    durationYears: 3,
    durationLabel: '3 years',
    nominalRatePercent: 5,
    effectiveApyPercent: 5.000000000000004,
    grossFinalBalance: 11576.25,
    grossInterest: 1576.25,
    estimatedTax: 0,
    netInterest: 1576.25,
    afterTaxBalance: 11576.25,
    principalSharePercent: 86.38375985314761,
    interestSharePercent: 13.616240146852393,
    annualSchedule: [
      {
        period: 1,
        label: 'Year 1',
        deposit: 10000,
        interest: 500,
        endingBalance: 10500,
        principal: 10000,
        accumulatedInterest: 500,
      },
      {
        period: 2,
        label: 'Year 2',
        deposit: 0,
        interest: 525,
        endingBalance: 11025,
        principal: 10000,
        accumulatedInterest: 1025,
      },
      {
        period: 3,
        label: 'Year 3',
        deposit: 0,
        interest: 551.25,
        endingBalance: 11576.25,
        principal: 10000,
        accumulatedInterest: 1576.25,
      },
    ],
    monthlyScheduleLength: 36,
    currency: 'USD' as const,
  },
  prose:
    'A $10,000 CD at 5% nominal interest compounded annually for 3 years grows to a gross final balance of $11,576.25 ($1,576.25 interest).',
} as const;
