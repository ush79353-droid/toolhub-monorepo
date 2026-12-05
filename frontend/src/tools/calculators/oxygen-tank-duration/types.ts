import { DEFAULT_TANK_CODE, type TankCode } from './tanks';

export type { TankCode };

export const MODEL_NOTE =
  'Duration uses T = (P × CF) ÷ F with published letter-tank conversion factors (M60 from Catalina capacity ÷ ~2,200 psi). Manufacturer fill pressures and residual-pressure policies differ—estimates only.';

export const DISCLAIMER =
  'Results are estimates for informational purposes only. Actual oxygen cylinder duration may vary depending on cylinder specifications, residual pressure, regulator performance, equipment, and operating conditions. Always follow the prescribed oxygen flow rate and your healthcare professional’s instructions. Do not change oxygen settings based on this calculator.';

export const GUIDANCE_NOTE =
  'Select cylinder size, enter the current gauge pressure (psi) and prescribed continuous flow (LPM). Remaining time is an estimate—not a guarantee of supply.';

export interface OxygenTankInput {
  tankCode: TankCode;
  pressurePsi: string;
  flowLpm: string;
}

export interface OxygenTankResult {
  tankCode: TankCode;
  tankLabel: string;
  capacityLiters: number;
  conversionFactor: number;
  pressurePsi: number;
  flowLpm: number;
  remainingMinutes: number;
  remainingMinutesRounded: number;
  durationLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type OxygenTankFieldErrors = {
  form?: string;
  tankCode?: string;
  pressurePsi?: string;
  flowLpm?: string;
};

export function createEmptyInput(): OxygenTankInput {
  return {
    tankCode: DEFAULT_TANK_CODE,
    pressurePsi: '',
    flowLpm: '',
  };
}

export function createBlankInput(): OxygenTankInput {
  return createEmptyInput();
}
