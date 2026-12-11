/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Ovulation to next period calendar span',
  inputs: {
    ovulationDate: '2026-11-10',
    periodStartDate: '2026-11-24',
  },
  outputs: {
    ovulationIso: '2026-11-10',
    periodStartIso: '2026-11-24',
    lutealPhaseDays: 14,
    formattedOvulation: 'Tuesday, November 10, 2026',
    formattedPeriodStart: 'Tuesday, November 24, 2026',
  },
  prose:
    'Ovulation on 2026-11-10 and next period start on 2026-11-24 give a luteal phase of 14 calendar days.',
} as const;
