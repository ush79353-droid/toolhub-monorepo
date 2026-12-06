import {
  KM_PER_MI,
  PRESET_KM,
  calculatePace,
  formatMeasure,
  fromKm,
  paceSecPerKm,
  speedKmh,
  toKm,
} from './calculation';
import type {
  DistanceUnit,
  PaceFieldErrors,
  PaceInput,
  PaceResult,
  PrevRaceDriver,
  RacePreset,
} from './types';

export interface PaceValidation {
  isValid: boolean;
  errors: PaceFieldErrors;
  result: PaceResult | null;
}

function parseNonNeg(raw: string): number | null {
  const cleaned = raw.trim();
  if (cleaned === '') return 0;
  const n = Number(cleaned);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function splitPaceDisplay(secPerUnit: number): { min: string; sec: string } {
  const total = Math.max(0, secPerUnit);
  const minutes = Math.floor(total / 60);
  const seconds = Math.round((total - minutes * 60) * 10) / 10;
  const secStr =
    seconds < 10
      ? `0${seconds.toFixed(seconds % 1 === 0 ? 0 : 1)}`
      : String(seconds);
  return { min: String(minutes), sec: secStr };
}

function readTimeSec(input: PaceInput): number | null {
  const h = parseNonNeg(input.prevHours);
  const m = parseNonNeg(input.prevMinutes);
  const s = parseNonNeg(input.prevSeconds);
  if (h === null || m === null || s === null) return null;
  return h * 3600 + m * 60 + s;
}

function readPaceSecPerUnit(input: PaceInput): number | null {
  const pm = parseNonNeg(input.paceMinutes);
  const ps = parseNonNeg(input.paceSeconds);
  if (pm === null || ps === null) return null;
  if (ps >= 60) return null;
  return pm * 60 + ps;
}

function readSpeed(input: PaceInput): number | null {
  const raw = input.speed.trim();
  if (raw === '') return null;
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
}

function writeTimeFromSec(input: PaceInput, timeSec: number): PaceInput {
  const safe = Math.max(0, Math.round(timeSec));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const seconds = safe % 60;
  return {
    ...input,
    prevHours: String(hours),
    prevMinutes: String(minutes),
    prevSeconds: String(seconds),
  };
}

export function syncPrevRace(
  input: PaceInput,
  driver: PrevRaceDriver,
): PaceInput {
  const distRaw = input.prevDistance.trim();
  const dist = Number(distRaw);
  if (!distRaw || !Number.isFinite(dist) || dist <= 0) {
    return { ...input, prevDriver: driver };
  }
  const distKm = toKm(dist, input.distanceUnit);

  let timeSec: number | null = null;
  if (driver === 'distanceTime') {
    timeSec = readTimeSec(input);
  } else if (driver === 'pace') {
    const paceUnit = readPaceSecPerUnit(input);
    if (paceUnit !== null && paceUnit > 0) {
      timeSec = paceUnit * dist;
    }
  } else {
    const spd = readSpeed(input);
    if (spd !== null) {
      const spdKmh =
        input.distanceUnit === 'km' ? spd : spd * KM_PER_MI;
      timeSec = (distKm / spdKmh) * 3600;
    }
  }

  if (timeSec === null || timeSec <= 0) {
    return { ...input, prevDriver: driver };
  }

  let next = writeTimeFromSec({ ...input, prevDriver: driver }, timeSec);
  const paceKm = paceSecPerKm(timeSec, distKm);
  const paceUnit =
    input.distanceUnit === 'km' ? paceKm : paceKm * KM_PER_MI;
  const parts = splitPaceDisplay(paceUnit);
  const spdKmh = speedKmh(distKm, timeSec);
  const spdDisplay =
    input.distanceUnit === 'km' ? spdKmh : spdKmh / KM_PER_MI;

  next = {
    ...next,
    paceMinutes: parts.min,
    paceSeconds: parts.sec,
    speed: formatMeasure(spdDisplay, 2),
  };
  return next;
}

export function convertDistanceDisplay(
  raw: string,
  from: DistanceUnit,
  to: DistanceUnit,
): string {
  if (from === to) return raw;
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || n <= 0) return raw;
  return formatMeasure(fromKm(toKm(n, from), to));
}

export function applyPreset(
  input: PaceInput,
  preset: RacePreset,
): PaceInput {
  if (preset === 'custom') {
    return { ...input, nextPreset: 'custom' };
  }
  const km = PRESET_KM[preset];
  return {
    ...input,
    nextPreset: preset,
    nextDistance: formatMeasure(fromKm(km, input.distanceUnit)),
  };
}

export function applyPrevPreset(
  input: PaceInput,
  preset: RacePreset,
): PaceInput {
  if (preset === 'custom') {
    return { ...input, prevPreset: 'custom' };
  }
  const km = PRESET_KM[preset];
  const next = {
    ...input,
    prevPreset: preset,
    prevDistance: formatMeasure(fromKm(km, input.distanceUnit)),
  };
  return syncPrevRace(next, 'distanceTime');
}

export function validatePaceInput(input: PaceInput): PaceValidation {
  const distRaw = input.prevDistance.trim();
  const nextRaw = input.nextDistance.trim();

  const t = (v: string | undefined) => (v ?? '').trim();
  const blank =
    !distRaw &&
    !nextRaw &&
    !t(input.prevHours) &&
    !t(input.prevMinutes) &&
    !t(input.prevSeconds) &&
    !t(input.paceMinutes) &&
    !t(input.paceSeconds) &&
    !t(input.speed) &&
    input.nextPreset === 'custom' &&
    input.prevPreset === 'custom';
  if (blank) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: PaceFieldErrors = {};
  const dist = Number(distRaw);
  if (!distRaw || !Number.isFinite(dist) || dist <= 0) {
    errors.prevDistance = 'Enter a distance greater than 0.';
  } else {
    const km = toKm(dist, input.distanceUnit);
    if (km > 500) errors.prevDistance = 'Distance looks unrealistically large.';
  }

  const h = parseNonNeg(input.prevHours);
  const m = parseNonNeg(input.prevMinutes);
  const s = parseNonNeg(input.prevSeconds);
  if (h === null || m === null || s === null) {
    errors.prevTime = 'Enter non-negative hours, minutes, and seconds.';
  } else if (m >= 60 || s >= 60) {
    errors.prevTime = 'Minutes and seconds must be less than 60.';
  } else if (h + m + s <= 0) {
    errors.prevTime = 'Enter a finishing time greater than zero.';
  }

  if (input.nextPreset === 'custom') {
    const next = Number(nextRaw);
    if (!nextRaw || !Number.isFinite(next) || next <= 0) {
      errors.nextDistance = 'Enter the next race distance.';
    }
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculatePace(input);
  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute pace and prediction.' },
      result: null,
    };
  }

  return { isValid: true, errors: {}, result };
}

export { KM_PER_MI };