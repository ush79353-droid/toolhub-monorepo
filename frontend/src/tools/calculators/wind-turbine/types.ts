export type TurbineType = 'hawt' | 'vawt';

export interface WindTurbineInput {
  turbineType: TurbineType;
  bladeLengthM: string;
  vawtDiameterM: string;
  vawtHeightM: string;
  windSpeedMs: string;
  turbineEfficiencyPct: string;
  wakeLossesPct: string;
  mechanicalLossesPct: string;
  electricalTurbineLossesPct: string;
  electricalTransmissionLossesPct: string;
  timeOutOfOrderPct: string;
  tipSpeedRatio: string;
  pricePerKwhPkr: string;
  airDensity: string;
}

export interface WindTurbineResult {
  sweepAreaM2: number;
  availableWindPowerKw: number;
  powerBeforeLossesKw: number;
  realEfficiencyPct: number;
  powerWithLossesKw: number;
  rpm: number;
  torqueNm: number;
  revenuePkrPerHour: number | null;
  interpretation: string;
  disclaimer: string;
}

export type WindTurbineFieldErrors = Partial<
  Record<keyof WindTurbineInput | 'form', string>
>;

export function createDefaultInput(): WindTurbineInput {
  return {
    turbineType: 'hawt',
    bladeLengthM: '3.5',
    vawtDiameterM: '1',
    vawtHeightM: '1.5',
    windSpeedMs: '',
    turbineEfficiencyPct: '30',
    wakeLossesPct: '5',
    mechanicalLossesPct: '0.2',
    electricalTurbineLossesPct: '1.5',
    electricalTransmissionLossesPct: '5',
    timeOutOfOrderPct: '3',
    tipSpeedRatio: '6',
    pricePerKwhPkr: '',
    airDensity: '1.225',
  };
}

export function createEmptyInput(): WindTurbineInput {
  return createDefaultInput();
}
