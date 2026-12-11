/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'OTC Aleve 220 mg tablet for pain',
  inputs: {
    indication: 'pain' as const,
    drugType: 'otc_tablet_220' as const,
  },
  outputs: {
    channel: 'otc',
    strengthMg: 220,
    typicalDosageLine:
      'Typical dosage for this indication: 1 tablet (220 mg naproxen sodium) every 8 to 12 hours while symptoms last.',
    unitEquivalenceLine: 'You’ll need 1 tablet of 220 mg per dose (typical).',
    hasWholeUnitCount: true,
  },
  prose:
    'For pain with OTC Aleve 220 mg tablets, the typical dose is 1 tablet every 8 to 12 hours (up to 3 tablets in 24 hours).',
} as const;
