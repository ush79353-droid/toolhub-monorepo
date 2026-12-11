/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Classic text-to-leet for HELLO',
  inputs: {
    text: 'HELLO',
    direction: 'text-to-leet' as const,
    profile: 'classic' as const,
  },
  outputs: {
    result: 'H3110',
  },
  prose:
    'In classic leet speak, HELLO translates to H3110.',
} as const;
