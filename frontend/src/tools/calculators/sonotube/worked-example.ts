/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '12 in × 1 m sonotube with 5% waste',
  inputs: {
    diameterM: 0.3048,
    heightM: 1,
    quantity: 1,
    mixMode: 'premixed' as const,
    densityKgM3: 2400,
    bagKg: 25,
    wastePct: 5,
    pricePerBagPkr: null,
  },
  outputs: {
    diameterM: 0.3048,
    volumeM3: 0.072966,
    volumeWithWasteM3: 0.076614,
    weightKg: 183.874,
    bags: 8,
    cementM3: null,
    sandM3: null,
    gravelM3: null,
    totalCostPkr: null,
    interpretation: '0.0766 m³ · 8 × 25 kg bags.',
  },
  prose:
    'A 0.3048 m diameter × 1 m tall sonotube (qty 1) with 5% waste needs 0.076614 m³ of premixed concrete, about 183.874 kg, or 8 × 25 kg bags.',
} as const;
