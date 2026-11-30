import {
  computeSpeakingTime,
  durationValueToSeconds,
} from './calculation';
import {
  MAX_WPM,
  SPEED_PRESETS,
  type SpeakingTimeFieldErrors,
  type SpeakingTimeInput,
  type SpeakingTimeResult,
} from './types';

function parseNum(
  raw: string,
  label: string,
  opts: { min?: number; max?: number; integer?: boolean } = {}
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { ok: false, error: `${label} is required.` };
  }
  if (!/^-?\d+(\.\d+)?$/.test(trimmed)) {
    return { ok: false, error: `${label} must be a number.` };
  }
  const value = Number(trimmed);
  if (!Number.isFinite(value)) {
    return { ok: false, error: `${label} must be finite.` };
  }
  if (opts.integer && !Number.isInteger(value)) {
    return { ok: false, error: `${label} must be a whole number.` };
  }
  if (opts.min != null && value < opts.min) {
    return { ok: false, error: `${label} must be at least ${opts.min}.` };
  }
  if (opts.max != null && value > opts.max) {
    return { ok: false, error: `${label} must be at most ${opts.max}.` };
  }
  return { ok: true, value };
}

export function resolveWpm(input: SpeakingTimeInput): {
  ok: true;
  wpm: number;
  warning?: string;
} | { ok: false; error: string } {
  if (input.speedPreset === 'custom') {
    const parsed = parseNum(input.customWpm, 'Custom WPM', {
      min: 0.01,
      max: MAX_WPM,
    });
    if (!parsed.ok) return { ok: false, error: parsed.error };
    let warning: string | undefined;
    if (parsed.value < 60) warning = 'Unusually low speaking speed.';
    if (parsed.value > 250) warning = 'Unusually high speaking speed.';
    return { ok: true, wpm: parsed.value, warning };
  }
  const preset = SPEED_PRESETS.find((p) => p.id === input.speedPreset);
  if (!preset || preset.wpm == null) {
    return { ok: false, error: 'Select a speaking speed.' };
  }
  return { ok: true, wpm: preset.wpm };
}

export function validateSpeakingTimeInputs(input: SpeakingTimeInput): {
  ok: boolean;
  errors: SpeakingTimeFieldErrors;
  wpmWarning?: string;
} {
  const errors: SpeakingTimeFieldErrors = {};
  const wpm = resolveWpm(input);
  if (!wpm.ok) {
    errors.customWpm = wpm.error;
  }

  if (input.mode === 'wordsToTime') {
    const words = parseNum(input.wordCount, 'Number of words', {
      min: 0,
      max: 2_000_000,
    });
    if (!words.ok) errors.wordCount = words.error;
  } else if (input.mode === 'timeToWords') {
    const dur = parseNum(input.durationValue, 'Speaking time', {
      min: 0,
      max: 1_000_000,
    });
    if (!dur.ok) errors.durationValue = dur.error;
  } else if (input.speechText.length > 500_000) {
    errors.speechText = 'Text is too long for in-browser analysis.';
  }

  if (input.showAdjustments) {
    const pause = parseNum(
      input.pauseSecondsPerMinute,
      'Pause seconds per minute',
      { min: 0, max: 60 }
    );
    if (!pause.ok) errors.pauseSecondsPerMinute = pause.error;
    const fixed = parseNum(input.fixedPauseSeconds, 'Fixed pause seconds', {
      min: 0,
      max: 86_400,
    });
    if (!fixed.ok) errors.fixedPauseSeconds = fixed.error;
    const intro = parseNum(
      input.introClosingSeconds,
      'Introduction/closing seconds',
      { min: 0, max: 86_400 }
    );
    if (!intro.ok) errors.introClosingSeconds = intro.error;
  }

  if (input.showPlanner) {
    const targetRaw = input.useCustomTarget
      ? input.customTargetMinutes
      : input.targetMinutes;
    const target = parseNum(targetRaw, 'Target duration (minutes)', {
      min: 0.01,
      max: 24 * 60,
    });
    if (!target.ok) {
      errors[input.useCustomTarget ? 'customTargetMinutes' : 'targetMinutes'] =
        target.error;
    }
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    wpmWarning: wpm.ok ? wpm.warning : undefined,
  };
}

export function evaluateSpeakingTime(input: SpeakingTimeInput): {
  errors: SpeakingTimeFieldErrors;
  result: SpeakingTimeResult | null;
  wpmWarning?: string;
} {
  const { ok, errors, wpmWarning } = validateSpeakingTimeInputs(input);
  if (!ok) return { errors, result: null, wpmWarning };

  try {
    const wpmRes = resolveWpm(input);
    if (!wpmRes.ok) {
      return { errors: { customWpm: wpmRes.error }, result: null };
    }

    const pause = input.showAdjustments
      ? Number(input.pauseSecondsPerMinute)
      : 0;
    const fixed = input.showAdjustments ? Number(input.fixedPauseSeconds) : 0;
    const intro = input.showAdjustments
      ? Number(input.introClosingSeconds)
      : 0;

    const targetMinutes = input.showPlanner
      ? Number(
          input.useCustomTarget
            ? input.customTargetMinutes
            : input.targetMinutes
        )
      : 10;

    const result = computeSpeakingTime({
      mode: input.mode,
      wordCount:
        input.mode === 'wordsToTime' ? Number(input.wordCount) : 0,
      wpm: wpmRes.wpm,
      durationSeconds:
        input.mode === 'timeToWords'
          ? durationValueToSeconds(
              Number(input.durationValue),
              input.durationUnit
            )
          : 0,
      pauseSecondsPerMinute: pause,
      fixedPauseSeconds: fixed,
      introClosingSeconds: intro,
      speechText: input.speechText,
      showPlanner: input.showPlanner,
      targetMinutes,
    });

    return { errors: {}, result, wpmWarning };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}
