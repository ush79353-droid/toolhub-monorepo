/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Software developer AI exposure score',
  inputs: {
    occupation: 'Software Developer',
    industry: 'Technology',
    responsibilities: ['programming', 'problem-solving'] as const,
    otherResponsibility: '',
    workCharacteristic: 'analytical',
    aiUsage: 'occasional',
  },
  outputs: {
    overallScore: 64,
    band: 'high',
    bandLabel: 'High',
  },
  prose:
    'A Software Developer in Technology with programming and problem-solving responsibilities scores 64/100 AI exposure (High).',
} as const;
