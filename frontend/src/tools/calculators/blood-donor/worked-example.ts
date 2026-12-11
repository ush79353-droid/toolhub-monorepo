/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'O− red-cell donor',
  inputs: {
    intent: 'donate' as const,
    component: 'blood' as const,
    bloodType: 'O-' as const,
  },
  outputs: {
    compatibleTypes: [
      'O-',
      'O+',
      'A-',
      'A+',
      'B-',
      'B+',
      'AB-',
      'AB+',
    ] as const,
    statusHeadline: 'Compatible blood types',
    statusDetail:
      'O- — types that may receive your red cells: O-, O+, A-, A+, B-, B+, AB-, AB+.',
  },
  prose:
    'An O− red-cell donor can give to all eight ABO/Rh types: O−, O+, A−, A+, B−, B+, AB−, and AB+.',
} as const;
