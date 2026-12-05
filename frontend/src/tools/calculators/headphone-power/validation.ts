import { buildHeadphonePowerResult } from './calculation';
import type {
  HeadphonePowerFieldErrors,
  HeadphonePowerInput,
  HeadphonePowerResult,
} from './types';

const MAX_IMPEDANCE = 1_000_000;
const MAX_SENSITIVITY = 200;
const MIN_SENSITIVITY = 50;
const MAX_LOUDNESS = 150;
const MIN_LOUDNESS = 40;
const MAX_HEADROOM = 24;
const MAX_AMP_POWER_MW = 1_000_000;

function parsePositiveNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^-?\d+(\.\d+)?([eE][+-]?\d+)?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function evaluateHeadphonePower(input: HeadphonePowerInput): {
  errors: HeadphonePowerFieldErrors;
  result: HeadphonePowerResult | null;
} {
  const errors: HeadphonePowerFieldErrors = {};

  const impedance = parsePositiveNumber(input.impedance);
  if (impedance == null || impedance <= 0) {
    errors.impedance = 'Please enter a valid headphone impedance greater than 0.';
  } else if (impedance > MAX_IMPEDANCE) {
    errors.impedance = 'Impedance is outside the supported range.';
  }

  let sensitivity: number | null = null;
  if (input.sensitivityType === 'db-spl-mw') {
    const s = parsePositiveNumber(input.sensitivityMw);
    if (s == null) {
      errors.sensitivityMw = 'Please enter a valid sensitivity (dB SPL / 1 mW).';
    } else if (s < MIN_SENSITIVITY || s > MAX_SENSITIVITY) {
      errors.sensitivityMw = `Sensitivity should be between ${MIN_SENSITIVITY} and ${MAX_SENSITIVITY} dB.`;
    } else {
      sensitivity = s;
    }
  } else {
    const s = parsePositiveNumber(input.sensitivityV);
    if (s == null) {
      errors.sensitivityV = 'Please enter a valid sensitivity (dB SPL / 1 V).';
    } else if (s < MIN_SENSITIVITY || s > MAX_SENSITIVITY) {
      errors.sensitivityV = `Sensitivity should be between ${MIN_SENSITIVITY} and ${MAX_SENSITIVITY} dB.`;
    } else {
      sensitivity = s;
    }
  }

  const loudness = parsePositiveNumber(input.targetLoudness);
  if (loudness == null) {
    errors.targetLoudness = 'Please enter a valid target loudness.';
  } else if (loudness < MIN_LOUDNESS || loudness > MAX_LOUDNESS) {
    errors.targetLoudness = `Loudness should be between ${MIN_LOUDNESS} and ${MAX_LOUDNESS} dB SPL.`;
  }

  let headroomDb = 0;
  if (input.headroomDb.trim()) {
    const h = parsePositiveNumber(input.headroomDb);
    if (h == null || h < 0) {
      errors.headroomDb = 'Headroom must be zero or a positive number of dB.';
    } else if (h > MAX_HEADROOM) {
      errors.headroomDb = `Headroom should be at most ${MAX_HEADROOM} dB.`;
    } else {
      headroomDb = h;
    }
  }

  let availablePowerMw: number | undefined;
  if (input.ampPower.trim()) {
    const p = parsePositiveNumber(input.ampPower);
    if (p == null || p <= 0) {
      errors.ampPower = 'Please enter a valid positive amplifier power.';
    } else {
      availablePowerMw = input.ampPowerUnit === 'W' ? p * 1000 : p;
      if (availablePowerMw > MAX_AMP_POWER_MW) {
        errors.ampPower = 'Amplifier power is outside the supported range.';
        availablePowerMw = undefined;
      }
    }
  }

  let voltageRms: number | undefined;
  if (input.ampVoltage.trim()) {
    const v = parsePositiveNumber(input.ampVoltage);
    if (v == null || v <= 0) {
      errors.ampVoltage = 'Please enter a valid positive amplifier voltage.';
    } else {
      voltageRms = v;
    }
  }

  let currentAmps: number | undefined;
  if (input.ampCurrent.trim()) {
    const c = parsePositiveNumber(input.ampCurrent);
    if (c == null || c <= 0) {
      errors.ampCurrent = 'Please enter a valid positive amplifier current.';
    } else {
      currentAmps = input.ampCurrentUnit === 'A' ? c : c / 1000;
    }
  }

  let ampOutputImpedance: number | undefined;
  if (input.ampOutputImpedance.trim()) {
    const z = parsePositiveNumber(input.ampOutputImpedance);
    if (z == null || z < 0) {
      errors.ampOutputImpedance = 'Output impedance must be zero or positive.';
    } else {
      ampOutputImpedance = z;
    }
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: buildHeadphonePowerResult({
      impedanceOhm: impedance!,
      sensitivityType: input.sensitivityType,
      sensitivity: sensitivity!,
      loudnessDb: loudness!,
      headroomDb,
      amp: { availablePowerMw, voltageRms, currentAmps },
      ampOutputImpedance,
    }),
  };
}
