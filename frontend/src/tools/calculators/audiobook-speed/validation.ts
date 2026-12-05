import { calculateAudiobookSpeed } from './calculation';
import type {
  AudiobookSpeedFieldErrors,
  AudiobookSpeedInput,
  AudiobookSpeedResult,
} from './types';

function parsePositive(
  raw: string,
  key: 'audiobookLength' | 'playbackSpeed',
  emptyMsg: string,
  zeroMsg: string,
  errors: AudiobookSpeedFieldErrors
): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[key] = emptyMsg;
    return null;
  }
  if (!/^[+]?(?:\d+\.?\d*|\.\d+)$/.test(t)) {
    errors[key] = emptyMsg;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = emptyMsg;
    return null;
  }
  if (n <= 0) {
    errors[key] = zeroMsg;
    return null;
  }
  return n;
}

export function evaluateAudiobookSpeed(input: AudiobookSpeedInput): {
  errors: AudiobookSpeedFieldErrors;
  result: AudiobookSpeedResult | null;
} {
  const errors: AudiobookSpeedFieldErrors = {};
  const length = parsePositive(
    input.audiobookLength,
    'audiobookLength',
    'Please enter the audiobook length.',
    'Audiobook length must be greater than zero.',
    errors
  );
  const speed = parsePositive(
    input.playbackSpeed,
    'playbackSpeed',
    'Please enter a valid playback speed.',
    'Playback speed must be greater than zero.',
    errors
  );

  if (length == null || speed == null) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateAudiobookSpeed({
        audiobookLength: length,
        playbackSpeed: speed,
      }),
    };
  } catch (e) {
    return {
      errors: {
        form: e instanceof Error ? e.message : 'Calculation failed.',
      },
      result: null,
    };
  }
}
