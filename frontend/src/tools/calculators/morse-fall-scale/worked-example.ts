/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'History of falling alone scores medium risk',
  inputs: {
    historyOfFalling: true,
    secondaryDiagnosis: false,
    intravenousTherapy: false,
    ambulatoryAid: 'none' as const,
    gait: 'normal' as const,
    mentalStatus: 'oriented' as const,
  },
  outputs: {
    total: 25,
    band: 'medium',
    bandLabel: 'Medium',
    interpretationSentence:
      'According to the score of 25 points, the patient has medium (moderate) fall risk on this scale.',
  },
  prose:
    'With only a history of falling (25 points) and no other Morse items, the total is 25 — Medium (moderate) fall risk.',
} as const;
