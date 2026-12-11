/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Lowercase to uppercase conversion',
  inputs: {
    input: 'hello',
    mode: 'uppercase' as const,
  },
  outputs: {
    result: 'HELLO',
  },
  prose:
    'Converting "hello" to uppercase produces "HELLO".',
} as const;
