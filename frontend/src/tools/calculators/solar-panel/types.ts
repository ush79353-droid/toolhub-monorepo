import type { SolarLocationId } from './presets';

export interface SolarPanelInput {
  kwhPerYear: string;
  useLocationHours: boolean;
  locationId: SolarLocationId | '';
  solarHoursPerDay: string;
  billOffsetPct: string;
  efficiencyPct: string;
  roofAreaM2: string;
  panelAreaM2: string;
  powerPerPanelW: string;
}

export interface SolarPanelResult {
  arraySizeKw: number;
  panelsNeeded: number;
  requiredAreaM2: number;
  roofFits: boolean | null;
  solarHoursUsed: number;
  interpretation: string;
  disclaimer: string;
}

export type SolarPanelFieldErrors = Partial<
  Record<keyof SolarPanelInput | 'form', string>
>;

export function createDefaultInput(): SolarPanelInput {
  return {
    kwhPerYear: '',
    useLocationHours: false,
    locationId: '',
    solarHoursPerDay: '',
    billOffsetPct: '90',
    efficiencyPct: '85',
    roofAreaM2: '',
    panelAreaM2: '1.4',
    powerPerPanelW: '300',
  };
}

export function createEmptyInput(): SolarPanelInput {
  return createDefaultInput();
}
