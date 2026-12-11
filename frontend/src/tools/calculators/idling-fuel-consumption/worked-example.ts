/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Petrol 2.0 L engine idling 30 minutes',
  inputs: {
    fuelType: 'petrol' as const,
    engineCapacity: '2',
    engineUnit: 'L' as const,
    useCustomConsumption: false,
    customConsumptionRate: '',
    customRateUnit: 'L/h' as const,
    rateDisplayUnit: 'L/h' as const,
    idlingTime: '30',
    timeUnit: 'min' as const,
    fuelConsumedUnit: 'L' as const,
    fuelPrice: '280',
    fuelPriceUnit: 'perL' as const,
    currency: 'PKR' as const,
    showLongTerm: false,
    daysPerWeek: '5',
    showCo2: false,
  },
  outputs: {
    estimatedConsumptionLph: 1.2,
    effectiveConsumptionLph: 1.2,
    isCustomRate: false,
    totalIdlingHours: 0.5,
    fuelConsumedLiters: 0.6,
    totalIdlingCost: 168,
    currency: 'PKR' as const,
    formattedRate: '1.20 L/h',
    formattedFuelConsumed: '0.60 L',
    formattedCost: 'PKR\u00a0168.00',
  },
  prose:
    'A petrol 2.0 L engine idling for 30 minutes consumes about 0.60 L at 1.20 L/h, costing PKR 168.00 at 280 per liter.',
} as const;
