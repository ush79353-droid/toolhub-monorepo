/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '5 CCF to US gallons',
  inputs: {
    source: 'ccf' as const,
    ccf: 5,
    usGallons: null,
  },
  outputs: {
    source: 'ccf' as const,
    ccf: 5,
    usGallons: 3740.2597402597403,
    cubicFeet: 500,
    otherUnits: [
      { unit: 'ft³', label: 'Cubic feet (ft³)', value: 500 },
      { unit: 'm³', label: 'Cubic meters (m³)', value: 14.158423296 },
      { unit: 'L', label: 'Liters (L)', value: 14158.423296 },
      { unit: 'mL', label: 'Milliliters (mL)', value: 14158423.296 },
      { unit: 'US gal', label: 'US liquid gallons (US gal)', value: 3740.2597402597403 },
      {
        unit: 'imp gal',
        label: 'Imperial gallons (imp gal)',
        value: 3114.4177295214126,
      },
    ],
  },
  prose:
    '5 CCF equals 3740.2597402597403 US gallons (500 cubic feet).',
} as const;
