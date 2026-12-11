/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Robinson–Fleming GA from 10 mm CRL',
  inputs: {
    crlMm: 10,
  },
  outputs: {
    gestationalAgeDays: 49,
    weeks: 7,
    daysRemainder: 0,
    display: '7 wks · 0 days',
  },
  prose:
    'A crown–rump length of 10 mm estimates gestational age at 49 days (7 wks · 0 days) using the Robinson–Fleming formula.',
} as const;
