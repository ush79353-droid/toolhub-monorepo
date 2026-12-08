import type { SolarLocationId } from '@/tools/calculators/solar-panel/presets';

export interface SolarPanelWattageInput {
  kwhPerYear: string;
  useLocationHours: boolean;
  locationId: SolarLocationId | '';
  solarHoursPerDay: string;
  billOffsetPct: string;
  efficiencyPct: string;
}

export interface SolarPanelWattageResult {
  arraySizeKw: number;
  solarHoursUsed: number;
  interpretation: string;
  disclaimer: string;
}

export type SolarPanelWattageFieldErrors = Partial<
  Record<keyof SolarPanelWattageInput | 'form', string>
>;

export function createDefaultInput(): SolarPanelWattageInput {
  return {
    kwhPerYear: '',
    useLocationHours: false,
    locationId: '',
    solarHoursPerDay: '',
    billOffsetPct: '90',
    efficiencyPct: '85',
  };
}

export function createEmptyInput(): SolarPanelWattageInput {
  return createDefaultInput();
}
