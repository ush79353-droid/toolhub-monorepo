import { calculateAudiobooksDeadTime, toHours, toMinutes } from './calculation';
import {
  EFFICIENCY_PRESETS,
  PLAYBACK_PRESETS,
  type AudiobooksDeadTimeFieldErrors,
  type AudiobooksDeadTimeInput,
  type AudiobooksDeadTimeResult,
} from './types';

function parseNonNeg(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const trimmed = raw.trim();
  if (trimmed === '') return { value: null };
  const n = Number(trimmed);
  if (!Number.isFinite(n)) {
    return { value: null, error: `${label} must be a number.` };
  }
  if (n < 0) {
    return { value: null, error: `${label} cannot be negative.` };
  }
  return { value: n };
}

function parsePositive(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const parsed = parseNonNeg(raw, label);
  if (parsed.error) return parsed;
  if (parsed.value == null) return { value: null };
  if (parsed.value <= 0) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return parsed;
}

export function evaluateAudiobooksDeadTime(input: AudiobooksDeadTimeInput): {
  errors: AudiobooksDeadTimeFieldErrors;
  result: AudiobooksDeadTimeResult | null;
} {
  const errors: AudiobooksDeadTimeFieldErrors = {};

  const travel = parseNonNeg(input.traveling, 'Traveling');
  if (travel.error) errors.traveling = travel.error;
  const chores = parseNonNeg(input.householdChores, 'Household chores');
  if (chores.error) errors.householdChores = chores.error;
  const exercise = parseNonNeg(input.exercising, 'Exercising');
  if (exercise.error) errors.exercising = exercise.error;
  const other = parseNonNeg(input.otherTime, 'Other time');
  if (other.error) errors.otherTime = other.error;

  const daysRaw = input.listeningDaysPerWeek.trim();
  let days: number | null = null;
  if (daysRaw === '') {
    errors.listeningDaysPerWeek = 'Enter listening days per week (1–7).';
  } else {
    const n = Number(daysRaw);
    if (!Number.isFinite(n) || !Number.isInteger(n) || n < 1 || n > 7) {
      errors.listeningDaysPerWeek =
        'Listening days must be a whole number from 1 to 7.';
    } else {
      days = n;
    }
  }

  const length = parsePositive(input.audiobookLength, 'Audiobook length');
  if (length.error) errors.audiobookLength = length.error;
  else if (length.value == null) {
    errors.audiobookLength = 'Enter an audiobook length greater than zero.';
  }

  let efficiency: number | null = null;
  if (input.efficiencyPreset === 'custom') {
    const e = parsePositive(input.customEfficiency, 'Efficiency');
    if (e.error) errors.customEfficiency = e.error;
    else if (e.value == null) {
      errors.customEfficiency = 'Enter a custom efficiency percent.';
    } else if (e.value > 100) {
      errors.customEfficiency = 'Efficiency cannot exceed 100%.';
    } else {
      efficiency = e.value;
    }
  } else {
    efficiency = EFFICIENCY_PRESETS[input.efficiencyPreset];
  }

  let playback: number | null = null;
  if (input.playbackPreset === 'custom') {
    const p = parsePositive(input.customPlayback, 'Playback speed');
    if (p.error) errors.customPlayback = p.error;
    else if (p.value == null) {
      errors.customPlayback = 'Enter a custom playback speed.';
    } else {
      playback = p.value;
    }
  } else {
    playback = PLAYBACK_PRESETS[input.playbackPreset];
  }

  if (
    errors.traveling ||
    errors.householdChores ||
    errors.exercising ||
    errors.otherTime ||
    errors.listeningDaysPerWeek ||
    errors.audiobookLength ||
    errors.customEfficiency ||
    errors.customPlayback ||
    days == null ||
    length.value == null ||
    efficiency == null ||
    playback == null
  ) {
    return { errors, result: null };
  }

  const travelingMinutes = toMinutes(
    travel.value ?? 0,
    input.activityUnit
  );
  const householdChoresMinutes = toMinutes(
    chores.value ?? 0,
    input.activityUnit
  );
  const exerciseMinutes = toMinutes(exercise.value ?? 0, input.activityUnit);
  const otherMinutes = toMinutes(other.value ?? 0, input.activityUnit);
  const audiobookLengthHours = toHours(
    length.value,
    input.audiobookLengthUnit
  );

  try {
    const result = calculateAudiobooksDeadTime({
      travelingMinutes,
      householdChoresMinutes,
      exerciseMinutes,
      otherMinutes,
      listeningDaysPerWeek: days,
      audiobookLengthHours,
      listeningEfficiency: efficiency,
      playbackSpeed: playback,
      fieldOfInterest: input.fieldOfInterest,
    });
    return { errors, result };
  } catch {
    errors.form = 'Unable to calculate with the current inputs.';
    return { errors, result: null };
  }
}
