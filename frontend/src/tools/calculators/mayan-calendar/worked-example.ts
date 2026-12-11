/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '2012 baktun completion under GMT',
  inputs: {
    year: 2012,
    month: 12,
    day: 21,
    correlationConstant: 584283,
  },
  outputs: {
    gregorianIso: '2012-12-21',
    gregorianLabel: 'December 21, 2012',
    correlationId: 'gmt',
    correlationConstant: 584283,
    correlationLabel: 'GMT (584283)',
    julianDayNumber: 2456283,
    longCountDays: 1872000,
    longCountNotation: '13.0.0.0.0',
    tzolkinLabel: '4 Ajaw',
    haabLabel: "3 K'ank'in",
    calendarRound: "4 Ajaw 3 K'ank'in",
    calendarRoundPosition: 11960,
  },
  prose:
    'Under the GMT correlation (584283), Gregorian 2012-12-21 is Long Count 13.0.0.0.0 with Calendar Round 4 Ajaw 3 K\'ank\'in (JDN 2456283).',
} as const;
