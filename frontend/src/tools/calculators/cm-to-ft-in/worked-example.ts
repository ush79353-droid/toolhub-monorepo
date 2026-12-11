/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '178 cm to feet and inches',
  inputs: {
    source: 'centimeters' as const,
    centimeters: 178,
    feet: null,
    inches: null,
  },
  outputs: {
    centimeters: 178,
    feet: 5,
    inches: 10.078740157480311,
    mixedLabel: '5 ft 10.08 in',
  },
  prose:
    '178 cm converts to 5 ft 10.08 in.',
} as const;
