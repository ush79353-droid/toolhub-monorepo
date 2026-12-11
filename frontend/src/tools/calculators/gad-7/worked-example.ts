/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'GAD-7 all-zero screening score',
  inputs: {
    nervousAnxious: 0,
    cannotStopWorrying: 0,
    worryTooMuch: 0,
    troubleRelaxing: 0,
    restless: 0,
    irritable: 0,
    fearAwful: 0,
  },
  outputs: {
    total: 0,
    formattedTotal: '0',
    severityBand: 'minimal',
    severityLabel: 'Minimal anxiety (0–4)',
    screenPositive: false,
    screenLabel: 'Below common screen threshold (<10)',
  },
  prose:
    'Answering Not at all (0) on all seven GAD-7 items yields a total of 0, in the Minimal anxiety (0–4) band and below the common screen threshold (<10).',
} as const;
