/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Encode HELLO with shift 3',
  inputs: {
    message: 'HELLO',
    alphabetId: 'latin-preserve' as const,
    shift: 3,
    mode: 'encode' as const,
  },
  outputs: {
    output: 'KHOOR',
    lettersShifted: 5,
    normalizedShift: 3,
    n: 26,
  },
  prose:
    'Encoding HELLO with a Caesar shift of 3 yields KHOOR (5 letters shifted on a 26-letter alphabet).',
} as const;
