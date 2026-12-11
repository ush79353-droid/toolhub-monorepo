/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'J0(1) and Y0(1)',
  inputs: {
    mode: 'real' as const,
    order: 0,
    x: 1,
  },
  outputs: {
    jRe: 0.7651976865579666,
    yRe: -0.088256964215677,
    jPrimeRe: -0.44005058574493355,
    yPrimeRe: 0.7812128213002887,
    formattedJ: '0.765197686558',
    formattedY: '-0.0882569642157',
    formattedJPrime: '-0.440050585745',
    formattedYPrime: '0.7812128213',
  },
  prose:
    'For order n = 0 and x = 1, J₀(1) ≈ 0.765197686558 and Y₀(1) ≈ −0.0882569642157.',
} as const;
