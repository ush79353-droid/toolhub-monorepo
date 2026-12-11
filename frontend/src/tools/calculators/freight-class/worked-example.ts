/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '4×4×3 ft pallet at 960 lb',
  inputs: {
    lengthFt: 4,
    widthFt: 4,
    heightFt: 3,
    massLb: 960,
    ratePerCwt: null,
    currency: 'USD' as const,
  },
  outputs: {
    lengthM: 1.2192,
    widthM: 1.2192,
    heightM: 0.9144000000000001,
    massKg: 435.4486752,
    volumeM3: 1.3592086364160003,
    volumeFt3: 48.00000000000001,
    weightLb: 960,
    densityLbFt3: 19.999999999999996,
    freightClass: 70,
    densityBandLabel: '15–less than 22.5',
    totalFreightCost: null,
    summaryText: 'Est. class 70 · 20.00 lb/ft³ · 48.00 ft³ · 960.0 lb',
  },
  prose:
    'A 4×4×3 ft pallet weighing 960 lb has volume 48.00 ft³ and density 20.00 lb/ft³, which estimates freight class 70.',
} as const;
