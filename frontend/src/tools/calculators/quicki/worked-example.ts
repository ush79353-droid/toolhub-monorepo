/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'QUICKI from fasting insulin 10 and glucose 100',
  inputs: {
    fastingInsulin: 10,
    fastingGlucose: 100,
  },
  outputs: {
    quicki: 0.3333333333333333,
    formattedQuicki: '0.333',
  },
  prose:
    'With fasting insulin 10 µU/mL and fasting glucose 100 mg/dL, QUICKI is 0.3333333333333333 (displayed as 0.333).',
} as const;
