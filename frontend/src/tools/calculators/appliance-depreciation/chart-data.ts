/**
 * Illustrative appliance depreciation defaults — not official industry rates.
 */

import type { ApplianceType } from './types';

export interface ApplianceDefault {
  type: ApplianceType;
  annualRatePercent: number;
  usefulLifeYears: number;
}

export const APPLIANCE_DEFAULTS: readonly ApplianceDefault[] = [
  { type: 'refrigerator', annualRatePercent: 10, usefulLifeYears: 10 },
  { type: 'freezer', annualRatePercent: 10, usefulLifeYears: 10 },
  { type: 'dishwasher', annualRatePercent: 12, usefulLifeYears: 8 },
  { type: 'washing-machine', annualRatePercent: 10, usefulLifeYears: 10 },
  { type: 'clothes-dryer', annualRatePercent: 10, usefulLifeYears: 10 },
  { type: 'electric-oven', annualRatePercent: 8, usefulLifeYears: 12 },
  { type: 'gas-oven', annualRatePercent: 8, usefulLifeYears: 12 },
  { type: 'microwave-oven', annualRatePercent: 15, usefulLifeYears: 7 },
  { type: 'air-conditioner', annualRatePercent: 10, usefulLifeYears: 10 },
  { type: 'water-heater', annualRatePercent: 10, usefulLifeYears: 10 },
  { type: 'space-heater', annualRatePercent: 15, usefulLifeYears: 7 },
  { type: 'vacuum-cleaner', annualRatePercent: 15, usefulLifeYears: 7 },
  { type: 'coffee-machine', annualRatePercent: 20, usefulLifeYears: 5 },
  { type: 'television', annualRatePercent: 20, usefulLifeYears: 5 },
  { type: 'other', annualRatePercent: 10, usefulLifeYears: 10 },
];

export function getApplianceDefault(
  type: ApplianceType,
): ApplianceDefault {
  return (
    APPLIANCE_DEFAULTS.find((d) => d.type === type) ??
    APPLIANCE_DEFAULTS[APPLIANCE_DEFAULTS.length - 1]!
  );
}
