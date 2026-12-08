export interface WindTurbineProfitInput {
  knowGeneratedPower: boolean;
  generatedPowerKwhPerDay: string;
  electricityPricePkrPerKwh: string;
  turbineCostPkrPerDay: string;
  airflowAreaM2: string;
  windSpeedMs: string;
  efficiencyPct: string;
  airDensity: string;
}

export interface WindTurbineProfitResult {
  generatedPowerKwhPerDay: number;
  profitPkrPerDay: number;
  interpretation: string;
  disclaimer: string;
}

export type WindTurbineProfitFieldErrors = Partial<
  Record<keyof WindTurbineProfitInput | 'form', string>
>;

export function createDefaultInput(): WindTurbineProfitInput {
  return {
    knowGeneratedPower: true,
    generatedPowerKwhPerDay: '',
    electricityPricePkrPerKwh: '',
    turbineCostPkrPerDay: '',
    airflowAreaM2: '',
    windSpeedMs: '11',
    efficiencyPct: '30',
    airDensity: '1.225',
  };
}

export function createEmptyInput(): WindTurbineProfitInput {
  return createDefaultInput();
}
