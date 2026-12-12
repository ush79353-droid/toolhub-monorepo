/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '100 yards to meters, feet, and inches',
  inputs: {
    yards: 100,
  },
  outputs: {
    meters: 91.44,
    feet: 300,
    inches: 3600,
  },
  prose:
    '100 yards equals 91.44 meters, 300 feet, and 3600 inches.',
} as const;