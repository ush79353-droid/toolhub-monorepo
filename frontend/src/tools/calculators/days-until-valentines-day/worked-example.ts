/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: "Days from January 6, 2027 until Valentine's Day",
  inputs: {
    fromIso: '2027-01-06',
  },
  outputs: {
    totalDays: 39,
    targetDateIso: '2027-02-14',
    targetYear: 2027,
    isToday: false,
    usesNextYear: false,
    fromLabel: 'January 6, 2027',
    targetLabel: 'February 14, 2027',
    primaryLabel: "Only 39 days until Valentine's Day! ❤️",
  },
  prose:
    "From January 6, 2027 there are 39 days until Valentine's Day (February 14, 2027).",
} as const;
