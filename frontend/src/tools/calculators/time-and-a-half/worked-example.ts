/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000/hr with 40 + 5 OT + 2 double',
  inputs: {
    standardRate: 1000,
    standardHours: 40,
    timeAndHalfHours: 5,
    doubleTimeHours: 2,
    tripleTimeHours: 0,
  },
  outputs: {
    timeAndHalfRate: 1500,
    doubleTimeRate: 2000,
    tripleTimeRate: 3000,
    standardPay: 40000,
    timeAndHalfPay: 7500,
    doubleTimePay: 4000,
    tripleTimePay: 0,
    totalPay: 51500,
  },
  prose:
    'At 1,000 per hour with 40 standard hours, 5 time-and-a-half hours, and 2 double-time hours, total pay is 51,500 (40,000 + 7,500 + 4,000).',
} as const;
