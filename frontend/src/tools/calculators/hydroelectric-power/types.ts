export type TurbineType = 'dam' | 'run_of_river' | 'tidal';

export interface HydroelectricPowerInput {
  turbineType: TurbineType;
  areaM2: string;
  velocityMs: string;
  dischargeM3s: string;
  headM: string;
  efficiencyPercent: string;
  operatingDays: string;
  tariffPkrPerKwh: string;
}

export interface HydroelectricPowerResult {
  dischargeM3s: number;
  powerKw: number;
  revenuePkrPerYear: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type HydroelectricPowerFieldErrors = Partial<
  Record<keyof HydroelectricPowerInput | 'form', string>
>;

export const WATER_DENSITY = 998;
export const GRAVITY = 9.807;

export function createDefaultInput(): HydroelectricPowerInput {
  return {
    turbineType: 'dam',
    areaM2: '10',
    velocityMs: '2',
    dischargeM3s: '20',
    headM: '20',
    efficiencyPercent: '40',
    operatingDays: '365',
    tariffPkrPerKwh: '25',
  };
}

export function createEmptyInput(): HydroelectricPowerInput {
  return createDefaultInput();
}
