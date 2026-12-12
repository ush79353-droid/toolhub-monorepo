/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Alabama state tax calculator destination',
  inputs: {
    stateCode: 'AL',
  },
  outputs: {
    stateCode: 'AL',
    stateName: 'Alabama',
    calculatorSlug: 'alabama-tax-calculator',
    available: true,
    href: '/tools/alabama-tax-calculator',
  },
  prose:
    'Selecting Alabama (AL) resolves to the Alabama tax calculator at /tools/alabama-tax-calculator.',
} as const;
