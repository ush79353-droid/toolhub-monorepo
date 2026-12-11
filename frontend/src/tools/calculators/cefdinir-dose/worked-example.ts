/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult community-acquired pneumonia cefdinir dose',
  inputs: {
    ageGroup: 'adult' as const,
    indication: 'community_acquired_pneumonia' as const,
    weightKgText: '',
  },
  outputs: {
    dosingSentence:
      'The patient should take 300 mg of Omnicef every 12 hours for 10 days.',
    doseMgPerAdministration: 300,
    intervalHours: 12,
    durationLabel: '10 days',
    statusHeadline: 'Labeled adult/adolescent regimen',
  },
  prose:
    'For an adult with community-acquired pneumonia, the labeled cefdinir dose is 300 mg every 12 hours for 10 days.',
} as const;
