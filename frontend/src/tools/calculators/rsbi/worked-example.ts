/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'RSBI at 20 breaths/min and 400 mL VT',
  inputs: {
    respiratoryRate: 20,
    tidalVolumeMl: 400,
  },
  outputs: {
    rsbi: 50,
    formattedRsbi: '50',
  },
  prose:
    'A respiratory rate of 20 breaths/min and tidal volume of 400 mL give an RSBI of 50 breaths/min/L.',
} as const;
