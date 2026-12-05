import {
  convertWeightToGrams,
  generateDroneMotorResult,
} from './calculation';
import type {
  DmFieldErrors,
  DroneMotorInput,
  DroneMotorResult,
  WeightUnit,
} from './types';

function parseNonNegative(
  raw: string,
  label: string,
  required: boolean
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    if (required) return { value: null, error: `Please enter ${label}.` };
    return { value: 0 };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `Please enter a valid numeric ${label}.` };
  }
  if (n < 0) {
    return { value: null, error: `${label} cannot be negative.` };
  }
  return { value: n };
}

function parseRatio(
  raw: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '').replace(/:1$/i, '');
  if (t === '') {
    return { value: null, error: 'Please enter a thrust-to-weight ratio.' };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: 'Please enter a valid thrust-to-weight ratio.' };
  }
  if (!(n > 0)) {
    return {
      value: null,
      error: 'Thrust-to-weight ratio must be greater than zero.',
    };
  }
  return { value: n };
}

function parseMotorCount(
  raw: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: 'Please enter the number of motors.' };
  }
  const n = Number(t);
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return {
      value: null,
      error: 'Number of motors must be a positive whole number.',
    };
  }
  if (!(n > 0)) {
    return { value: null, error: 'Number of motors must be at least 1.' };
  }
  return { value: n };
}

export function evaluateDroneMotor(input: DroneMotorInput): {
  errors: DmFieldErrors;
  result: DroneMotorResult | null;
} {
  const errors: DmFieldErrors = {};

  const blank =
    !input.droneWeight.trim() &&
    !input.batteryWeight.trim() &&
    !input.equipmentWeight.trim() &&
    !input.thrustRatio.trim() &&
    !input.motorCount.trim();
  if (blank) return { errors, result: null };

  const drone = parseNonNegative(input.droneWeight, 'drone weight', false);
  if (drone.value == null) errors.droneWeight = drone.error;

  const battery = parseNonNegative(
    input.batteryWeight,
    'battery weight',
    false
  );
  if (battery.value == null) errors.batteryWeight = battery.error;

  const equipment = parseNonNegative(
    input.equipmentWeight,
    'equipment weight',
    false
  );
  if (equipment.value == null) errors.equipmentWeight = equipment.error;

  const ratio = parseRatio(input.thrustRatio);
  if (ratio.value == null) errors.thrustRatio = ratio.error;

  const motors = parseMotorCount(input.motorCount);
  if (motors.value == null) errors.motorCount = motors.error;

  if (
    errors.droneWeight ||
    errors.batteryWeight ||
    errors.equipmentWeight ||
    errors.thrustRatio ||
    errors.motorCount
  ) {
    return { errors, result: null };
  }

  const droneG = convertWeightToGrams(
    drone.value!,
    input.droneUnit as WeightUnit
  );
  const batteryG = convertWeightToGrams(
    battery.value!,
    input.batteryUnit as WeightUnit
  );
  const equipmentG = convertWeightToGrams(
    equipment.value!,
    input.equipmentUnit as WeightUnit
  );

  const result = generateDroneMotorResult({
    droneG,
    batteryG,
    equipmentG,
    thrustRatio: ratio.value!,
    motorCount: motors.value!,
    totalUnit: input.totalUnit,
    thrustUnit: input.thrustUnit,
  });

  if (
    !Number.isFinite(result.totalThrustG) ||
    !Number.isFinite(result.thrustPerMotorG)
  ) {
    errors.form = 'Unable to calculate with the given inputs.';
    return { errors, result: null };
  }

  return { errors, result };
}
