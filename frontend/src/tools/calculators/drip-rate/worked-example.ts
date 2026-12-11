/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'IV drip from dose, weight, and bag contents',
  inputs: {
    doseText: '0.02',
    doseMassUnit: 'mg' as const,
    doseWeightUnit: 'kg' as const,
    doseTimeUnit: 'min' as const,
    weightText: '85',
    weightUnit: 'kg' as const,
    concentrationText: '',
    concentrationUnit: 'mg/L' as const,
    bagVolumeText: '40',
    bagVolumeUnit: 'mL' as const,
    drugInBagText: '10',
    drugMassUnit: 'mg' as const,
    dripRateText: '',
    dripVolumeUnit: 'mL' as const,
    dropFactorText: '10',
    dropFactorVolumeUnit: 'mL' as const,
    flowRateText: '',
    flowTimeUnit: 'min' as const,
    bagDurationText: '',
    durationUnit: 'hrs' as const,
    source: 'drugInBag' as const,
  },
  outputs: {
    doseMgPerKgPerMin: 0.02,
    weightKg: 85,
    concentrationMgPerL: 250,
    bagVolumeMl: 40,
    drugInBagMg: 10,
    dripRateMlPerH: 408,
    dropFactorGttsPerMl: 10,
    flowRateGttsPerMin: 68,
    bagDurationH: 0.09803921568627451,
    formattedDripRate: '408',
    formattedFlowRate: '68',
    formattedBagDuration: '0.0980392',
  },
  prose:
    'At 0.02 mg/kg/min for an 85 kg patient with 10 mg in a 40 mL bag and drop factor 10, the drip rate is 408 mL/h (68 gtts/min) and the bag lasts about 0.0980392 hours.',
} as const;
