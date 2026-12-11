/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Tare 1000 kg plus payload 500 kg',
  inputs: {
    mode: 'grossWeight' as const,
    tareWeight: '1000',
    tareUnit: 'kg' as const,
    payloadWeight: '500',
    payloadUnit: 'kg' as const,
    gvwUnit: 'kg' as const,
    manufacturerGvwr: '2000',
    manufacturerGvwrUnit: 'kg' as const,
    actualGrossWeight: '',
    actualGrossUnit: 'kg' as const,
    unloadedWeight: '2300',
    unloadedUnit: 'kg' as const,
  },
  outputs: {
    mode: 'grossWeight' as const,
    grossVehicleWeightKg: 1500,
    formattedGvw: '1,500.00 kg',
  },
  prose:
    'A tare weight of 1000 kg plus a 500 kg payload gives a gross vehicle weight of 1,500.00 kg.',
} as const;
