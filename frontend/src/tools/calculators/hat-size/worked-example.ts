/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Adult hat size for 58 cm head circumference',
  inputs: {
    category: 'adult' as const,
    headCircumferenceCm: 58,
  },
  outputs: {
    international: 'L',
    us: '7¼',
    uk: '7⅛',
    eu: 58,
    headCircumferenceIn: 22.834645669291337,
    isBetweenSizes: false,
    recommendation: 'L',
  },
  prose:
    'An adult head circumference of 58 cm (about 22.83 in) corresponds to international L (US 7¼, UK 7⅛, EU 58).',
} as const;
