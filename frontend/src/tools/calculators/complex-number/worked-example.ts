/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Add 3 + 4i and 2 + 5i',
  inputs: {
    z1Re: 3,
    z1Im: 4,
    z2Re: 2,
    z2Im: 5,
    operation: 'add' as const,
    precision: 3,
    angleUnit: 'degrees' as const,
  },
  outputs: {
    resultReal: 5,
    resultImag: 9,
    resultFormatted: '5.000 + 9.000i',
    modulus: 10.295630140987,
    modulusFormatted: '10.296',
    argumentDeg: 60.94539590092286,
    argumentFormatted: '60.945°',
  },
  prose:
    'Adding 3.000 + 4.000i and 2.000 + 5.000i gives 5.000 + 9.000i (modulus about 10.296, argument about 60.945°).',
} as const;
