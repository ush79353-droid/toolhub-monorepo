/**
 * Drone Flight Time Calculator — usable Ah / average current → endurance.
 */

export const MODEL_NOTE =
  'Flight time (h) = usable Ah ÷ average A. Usable Ah = capacity × discharge%. Energy Wh = Ah × V. Amp draw: measured flight time preferred (A = usable Ah ÷ hours); else weight estimate A = (AUW×W/kg) ÷ V. Default W/kg is an assumption—not universal.';

export const DISCLAIMER =
  'Planning estimate only. Real endurance depends on motors, props, wind, payload, temperature, battery health, and flight style. Land with reserve; do not rely solely on this calculator.';

export const GUIDANCE_NOTE =
  'Enter battery Ah, discharge %, and voltage. For amp draw: enter a measured flight time (min), or leave it blank and use AUW + estimated W/kg. Defaults illustrate a 5 Ah · 80% · 36 V · 2.5 kg · 170 W/kg estimate.';

/** Disclosed default for weight-based estimation (article example). */
export const DEFAULT_POWER_W_PER_KG = 170;

export type AmpDrawSource = 'measured-flight' | 'weight-estimate' | 'none';

export interface DroneFlightInput {
  capacityAh: string;
  dischargePercent: string;
  voltageV: string;
  auwKg: string;
  /** Optional measured reference flight duration (min). */
  measuredFlightMin: string;
  /** Estimated hover/cruise power density (W/kg). */
  powerWPerKg: string;
  resultsOpen: boolean;
}

export interface DroneFlightResult {
  ampDrawSource: AmpDrawSource;
  usableCapacityAh: number;
  batteryEnergyWh: number;
  usableEnergyWh: number;
  averageAmpDrawA: number | null;
  estimatedFlightMin: number | null;
  estimatedEnergyWh: number | null;
  estimatedPowerW: number | null;
  displayUsableAh: string;
  displayAmpDraw: string;
  displayFlightMin: string;
  displayEnergyWh: string;
  displayUsableEnergyWh: string;
  displayEnergyUseWh: string;
  explanation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type DftFieldErrors = {
  form?: string;
  capacityAh?: string;
  dischargePercent?: string;
  voltageV?: string;
  auwKg?: string;
  measuredFlightMin?: string;
  powerWPerKg?: string;
};

export function createEmptyInput(): DroneFlightInput {
  return {
    capacityAh: '5',
    dischargePercent: '80',
    voltageV: '36',
    auwKg: '2.5',
    measuredFlightMin: '',
    powerWPerKg: String(DEFAULT_POWER_W_PER_KG),
    resultsOpen: true,
  };
}

export function createBlankInput(): DroneFlightInput {
  return {
    ...createEmptyInput(),
    capacityAh: '',
    dischargePercent: '80',
    voltageV: '',
    auwKg: '',
    measuredFlightMin: '',
    powerWPerKg: '',
  };
}
