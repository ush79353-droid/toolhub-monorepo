/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'One crore in millions',
  inputs: {
    crore: '1',
  },
  outputs: {
    croreDisplay: '1',
    millionDisplay: '10',
    absoluteInternational: '10,000,000',
    absoluteIndian: '1,00,00,000',
  },
  prose:
    '1 crore equals 10 million (10,000,000 internationally, or 1,00,00,000 in the Indian numbering system).',
} as const;
