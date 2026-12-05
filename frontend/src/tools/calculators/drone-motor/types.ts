/**
 * Drone Motor Calculator — AUW → required total / per-motor thrust.
 */

export const MODEL_NOTE =
  'Total weight = drone + battery + equipment (converted to grams). Required thrust = weight × thrust-to-weight ratio. Per motor = total thrust ÷ motor count. Design target only—verify against motor/prop thrust tables.';

export const DISCLAIMER =
  'Planning estimate for required thrust at a chosen T/W ratio. Actual lift depends on motor KV, props, battery, ESC, altitude, and temperature. Not a substitute for manufacturer thrust data.';

export const GUIDANCE_NOTE =
  'Enter component weights (g or kg), choose a thrust-to-weight ratio (e.g. 2), and motor count. Defaults match the article example: 500+150+50 g · 2:1 · 4 motors → 350 g/motor.';

export type WeightUnit = 'g' | 'kg';

export const WEIGHT_UNITS: readonly WeightUnit[] = ['g', 'kg'];

export interface DroneMotorInput {
  weightOpen: boolean;
  thrustOpen: boolean;
  droneWeight: string;
  droneUnit: WeightUnit;
  batteryWeight: string;
  batteryUnit: WeightUnit;
  equipmentWeight: string;
  equipmentUnit: WeightUnit;
  totalUnit: WeightUnit;
  thrustRatio: string;
  motorCount: string;
  thrustUnit: WeightUnit;
}

export interface DroneMotorResult {
  totalWeightG: number;
  totalThrustG: number;
  thrustPerMotorG: number;
  thrustRatio: number;
  motorCount: number;
  displayTotalWeight: string;
  displayTotalThrust: string;
  displayThrustPerMotor: string;
  displayRatio: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type DmFieldErrors = {
  form?: string;
  droneWeight?: string;
  batteryWeight?: string;
  equipmentWeight?: string;
  thrustRatio?: string;
  motorCount?: string;
};

export function createEmptyInput(): DroneMotorInput {
  return {
    weightOpen: true,
    thrustOpen: true,
    droneWeight: '500',
    droneUnit: 'g',
    batteryWeight: '150',
    batteryUnit: 'g',
    equipmentWeight: '50',
    equipmentUnit: 'g',
    totalUnit: 'g',
    thrustRatio: '2',
    motorCount: '4',
    thrustUnit: 'g',
  };
}

export function createBlankInput(): DroneMotorInput {
  return {
    ...createEmptyInput(),
    droneWeight: '',
    batteryWeight: '',
    equipmentWeight: '',
    thrustRatio: '2',
    motorCount: '4',
  };
}
