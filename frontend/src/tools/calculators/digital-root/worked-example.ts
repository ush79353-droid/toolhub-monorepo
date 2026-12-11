/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Digital root of 5684',
  inputs: {
    n: '5684',
  },
  outputs: {
    formattedInput: '5684',
    digitalRoot: 5,
    moduloRoot: 5,
    methodsAgree: true,
    stepCount: 2,
    primaryResult: 'Digital root of 5684 = 5',
  },
  prose:
    'The digital root of 5684 is 5 (5+6+8+4=23, then 2+3=5), matching the mod-9 shortcut.',
} as const;
