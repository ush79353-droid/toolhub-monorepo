import { calculatePlaybackSpeed } from './calculation';
import type {
  PlaybackSpeedFieldErrors,
  PlaybackSpeedInput,
  PlaybackSpeedResult,
} from './types';

const MAX_HOURS = 100_000;

function parseNonNegInt(
  raw: string,
  emptyAsZero: boolean
): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') {
    return emptyAsZero
      ? { value: 0, blank: true, invalid: false }
      : { value: null, blank: true, invalid: false };
  }
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  if (!/^\d+$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value: n, blank: false, invalid: false };
}

function parsePositiveSpeed(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/×/g, '').replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (/infinity|nan/i.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  if (!/^[+]?(?:\d+\.?\d*|\.\d+)$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n)) return { value: null, blank: false, invalid: true };
  return { value: n, blank: false, invalid: false };
}

export function evaluatePlaybackSpeed(input: PlaybackSpeedInput): {
  errors: PlaybackSpeedFieldErrors;
  result: PlaybackSpeedResult | null;
} {
  const errors: PlaybackSpeedFieldErrors = {};

  const h = parseNonNegInt(input.hours, true);
  const m = parseNonNegInt(input.minutes, true);
  const s = parseNonNegInt(input.seconds, true);

  if (h.invalid || h.value == null) {
    errors.hours = 'Enter a whole number of hours (0 or more).';
  } else if (h.value > MAX_HOURS) {
    errors.hours = 'Hours value is too large.';
  }

  if (m.invalid || m.value == null) {
    errors.minutes = 'Enter whole minutes from 0 to 59.';
  } else if (m.value > 59) {
    errors.minutes = 'Minutes must be between 0 and 59.';
  }

  if (s.invalid || s.value == null) {
    errors.seconds = 'Enter whole seconds from 0 to 59.';
  } else if (s.value > 59) {
    errors.seconds = 'Seconds must be between 0 and 59.';
  }

  const speedParsed = parsePositiveSpeed(input.playbackSpeed);
  if (speedParsed.blank || speedParsed.invalid || speedParsed.value == null) {
    errors.playbackSpeed = 'Please enter a valid playback speed.';
  } else if (speedParsed.value <= 0) {
    errors.playbackSpeed = 'Playback speed must be greater than zero.';
  }

  const allDurationBlank = h.blank && m.blank && s.blank;
  if (
    !errors.hours &&
    !errors.minutes &&
    !errors.seconds &&
    !allDurationBlank &&
    h.value != null &&
    m.value != null &&
    s.value != null &&
    h.value * 3600 + m.value * 60 + s.value <= 0
  ) {
    errors.duration = 'Media duration must be greater than zero.';
  }

  if (allDurationBlank) {
    errors.duration = 'Please enter the original media duration.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculatePlaybackSpeed({
        hours: h.value!,
        minutes: m.value!,
        seconds: s.value!,
        playbackSpeed: speedParsed.value!,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate playback duration.' },
      result: null,
    };
  }
}
