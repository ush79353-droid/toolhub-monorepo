/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Years from 100 BC to AD 2022',
  inputs: {
    bcYear: 100,
    adYear: 2022,
    outputUnit: 'years' as const,
  },
  outputs: {
    totalYears: 2121,
    centuries: 21.21,
    millennia: 2.121,
    formattedResult: '2,121 years',
  },
  prose:
    'From 100 BC to AD 2022 the span is BC + AD − 1 = 2,121 years (21.21 centuries).',
} as const;
