/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '30-day once-daily refill from mid-January',
  inputs: {
    fillDate: '2026-01-15',
    quantityText: '30',
    unitsPerDayText: '1',
  },
  outputs: {
    daysSupplied: 30,
    lastCoveredIso: '2026-02-13',
    nextSupplyIso: '2026-02-14',
    formattedFill: 'Thursday, January 15, 2026',
    formattedLastCovered: 'Friday, February 13, 2026',
    formattedNextSupply: 'Saturday, February 14, 2026',
  },
  prose:
    'A fill on 2026-01-15 of 30 units at 1 per day supplies 30 days: last covered day 2026-02-13, next supply 2026-02-14.',
} as const;
