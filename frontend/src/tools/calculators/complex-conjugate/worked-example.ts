/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Conjugate of 3 + 4i',
  inputs: {
    real: 3,
    imag: 4,
  },
  outputs: {
    conjReal: 3,
    conjImag: -4,
    formattedZ: '3 + 4i',
    formattedConj: '3 − 4i',
    product: '25',
    modulus: 5,
    formattedModulus: '5',
  },
  prose:
    'The conjugate of 3 + 4i is 3 − 4i; their product is 25 and the modulus of z is 5.',
} as const;
