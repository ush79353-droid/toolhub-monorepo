import {
  DEFAULT_CAR_ID,
  findPhevCar,
  miToKm,
  mpgToL100,
  round1,
  type PhevCarId,
} from './presets';

export interface PlugInHybridEconomyInput {
  carId: PhevCarId;
  /** Battery range (km). */
  rangeKm: string;
  /** Electricity use (kWh / 100 mi) — Omni display unit. */
  kwhPer100Mi: string;
  /** PHEV gas-only economy (L/100 km). */
  l100GasOnly: string;
  shortTripKm: string;
  shortTripsPerMonth: string;
  longTripKm: string;
  longTripsPerMonth: string;
  gasPricePkrPerL: string;
  electricityPkrPerKwh: string;
  /** Regular ICE comparison (L/100 km). */
  regularL100: string;
  /** Optional payback fields (collapsed). */
  showPayback: boolean;
  phevCostPkr: string;
  regularCostPkr: string;
  chargingStationPkr: string;
  incentivesPkr: string;
}

export interface PlugInHybridEconomyResult {
  batteryKmPerMonth: number;
  gasKmPerMonth: number;
  totalKmPerMonth: number;
  /** Real-life economy as L/100 km. */
  yourL100: number;
  /** Real-life MPGe (Omni your_mpg). */
  yourMpg: number;
  phevMonthlyCostPkr: number;
  regularMonthlyCostPkr: number;
  monthlySavingsPkr: number;
  paybackMonths: number | null;
  interpretation: string;
  disclaimer: string;
}

export type PlugInHybridEconomyFieldErrors = Partial<
  Record<keyof PlugInHybridEconomyInput | 'form', string>
>;

export function fieldsFromCar(carId: PhevCarId): Pick<
  PlugInHybridEconomyInput,
  'rangeKm' | 'kwhPer100Mi' | 'l100GasOnly'
> {
  const car = findPhevCar(carId) ?? findPhevCar(DEFAULT_CAR_ID)!;
  return {
    rangeKm: String(round1(miToKm(car.rangeMi))),
    kwhPer100Mi: String(car.kwhPer100Mi),
    l100GasOnly: String(round1(mpgToL100(car.mpgGasOnly))),
  };
}

export function createDefaultInput(): PlugInHybridEconomyInput {
  return {
    carId: DEFAULT_CAR_ID,
    ...fieldsFromCar(DEFAULT_CAR_ID),
    shortTripKm: '',
    shortTripsPerMonth: '',
    longTripKm: '',
    longTripsPerMonth: '',
    gasPricePkrPerL: '',
    electricityPkrPerKwh: '',
    regularL100: '',
    showPayback: false,
    phevCostPkr: '',
    regularCostPkr: '',
    chargingStationPkr: '0',
    incentivesPkr: '0',
  };
}

export function createEmptyInput(): PlugInHybridEconomyInput {
  return createDefaultInput();
}
