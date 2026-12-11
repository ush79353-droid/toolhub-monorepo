/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Natural implantation window from known ovulation',
  inputs: {
    knowsOvulation: 'yes' as const,
    ovulationIso: '2026-03-15',
    cycleLengthDaysText: '28',
    lastPeriodIso: '',
  },
  outputs: {
    ovulationIso: '2026-03-15',
    startIso: '2026-03-21',
    endIso: '2026-03-27',
    typicalIso: '2026-03-24',
    formattedStart: '03/21/2026',
    formattedEnd: '03/27/2026',
    formattedTypical: '03/24/2026',
  },
  prose:
    'With ovulation on 2026-03-15, the natural implantation window runs from 03/21/2026 to 03/27/2026 (typical 03/24/2026).',
} as const;
