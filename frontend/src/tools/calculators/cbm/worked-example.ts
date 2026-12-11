/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Air freight CBM for 10 cartons in a 20ft container',
  inputs: {
    packages: [
      {
        id: '1',
        name: 'Carton',
        length: 50,
        width: 40,
        height: 30,
        lengthUnit: 'cm' as const,
        weight: 20,
        weightUnit: 'kg' as const,
        quantity: 10,
      },
    ],
    shippingType: 'air' as const,
    volumetricDivisor: 6000,
    containerType: '20ft' as const,
    containerCount: 1,
  },
  outputs: {
    cbmPerBox: 0.06,
    totalCbm: 0.6,
    totalWeightKg: 200,
    weightPerBoxKg: 20,
    totalPackages: 10,
    densityKgM3: 333.33333333333337,
    volumetricWeightKg: 100,
    volumetricDivisor: 6000,
    chargeableWeightKg: 200,
    chargeableBasis: 'actual',
    shippingLabel: 'Air Freight',
    containerLabel: '20-foot Standard',
    containerCapacityM3: 33.2,
    totalContainerCapacityM3: 33.2,
    utilizationPct: 1.8072289156626504,
    remainingM3: 32.6,
    overCapacity: false,
    summaryText:
      'Total CBM 0.6000 m³ · weight 200.00 kg · 10 × 0.0600 m³ · Air Freight · 20-foot Standard · util 1.8% · chargeable 200.00 kg (actual)',
  },
  prose:
    'Ten 50×40×30 cm cartons at 20 kg each total 0.6 m³ and 200 kg; air chargeable weight is 200 kg (actual) in a 20ft container at 1.8% util.',
} as const;
