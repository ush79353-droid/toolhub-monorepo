import {
  calculateWordsPerMinute,
  countWordsInText,
  durationValueToSeconds,
} from './calculation';
import {
  READING_PRESETS,
  SPEAKING_PRESETS,
  resolvePresetWpm,
  type WordsPerMinuteFieldErrors,
  type WordsPerMinuteInput,
  type WordsPerMinuteResult,
} from './types';

function parseNonNegInt(raw: string, label: string): {
  value: number | null;
  error?: string;
} {
  const trimmed = raw.trim().replace(/,/g, '');
  if (trimmed === '') return { value: null };
  const n = Number(trimmed);
  if (!Number.isFinite(n)) {
    return { value: null, error: `${label} must be a number.` };
  }
  if (n < 0) {
    return { value: null, error: `${label} cannot be negative.` };
  }
  if (!Number.isInteger(n)) {
    return { value: null, error: `${label} must be a whole number.` };
  }
  return { value: n };
}

function parsePositive(raw: string, label: string): {
  value: number | null;
  error?: string;
} {
  const trimmed = raw.trim();
  if (trimmed === '') return { value: null };
  const n = Number(trimmed);
  if (!Number.isFinite(n)) {
    return { value: null, error: `${label} must be a number.` };
  }
  if (n <= 0) {
    return { value: null, error: `${label} must be greater than zero.` };
  }
  return { value: n };
}

function parseNonNeg(raw: string, label: string): {
  value: number | null;
  error?: string;
} {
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

export function evaluateWordsPerMinute(input: WordsPerMinuteInput): {
  errors: WordsPerMinuteFieldErrors;
  result: WordsPerMinuteResult | null;
} {
  const errors: WordsPerMinuteFieldErrors = {};

  const pasteCount = input.pasteText.trim()
    ? countWordsInText(input.pasteText)
    : null;

  let wordCount: number | null = null;
  if (input.mode !== 'wordCount') {
    if (input.usePasteCount && pasteCount != null) {
      wordCount = pasteCount;
    } else {
      const parsed = parseNonNegInt(input.wordCount, 'Word count');
      if (parsed.error) errors.wordCount = parsed.error;
      else if (parsed.value == null) {
        errors.wordCount = 'Enter a word count (or paste text).';
      } else {
        wordCount = parsed.value;
      }
    }
  } else {
    // wordCount mode still accepts optional manual count for comparison context
    const parsed = parseNonNegInt(input.wordCount, 'Word count');
    if (parsed.error) errors.wordCount = parsed.error;
    wordCount = parsed.value ?? 0;
  }

  const speakingWpm = resolvePresetWpm(
    input.speakingPreset,
    input.customSpeakingWpm,
    SPEAKING_PRESETS
  );
  if (speakingWpm == null) {
    errors.customSpeakingWpm =
      input.speakingPreset === 'custom'
        ? 'Enter a positive custom speaking WPM.'
        : 'Invalid speaking speed.';
  }

  const readingWpm = resolvePresetWpm(
    input.readingPreset,
    input.customReadingWpm,
    READING_PRESETS
  );
  if (readingWpm == null) {
    errors.customReadingWpm =
      input.readingPreset === 'custom'
        ? 'Enter a positive custom reading WPM.'
        : 'Invalid reading speed.';
  }

  let durationSeconds: number | null = null;
  if (input.mode === 'speed' || input.mode === 'wordCount') {
    const dur = parsePositive(input.durationValue, 'Duration');
    if (dur.error) errors.durationValue = dur.error;
    else if (dur.value == null) {
      errors.durationValue = 'Enter a duration for this mode.';
    } else {
      durationSeconds = durationValueToSeconds(dur.value, input.durationUnit);
      if (input.mode === 'speed' && durationSeconds <= 0) {
        errors.durationValue = 'Duration must be greater than zero.';
      }
    }
  }

  const pause = parseNonNeg(
    input.pauseSecondsPerMinute,
    'Pause seconds per minute'
  );
  if (input.showSpeechAdvanced && pause.error) {
    errors.pauseSecondsPerMinute = pause.error;
  }
  const fixed = parseNonNeg(input.fixedExtraSeconds, 'Fixed extra time');
  if (input.showSpeechAdvanced && fixed.error) {
    errors.fixedExtraSeconds = fixed.error;
  }

  if (
    errors.wordCount ||
    errors.customSpeakingWpm ||
    errors.customReadingWpm ||
    errors.durationValue ||
    errors.pauseSecondsPerMinute ||
    errors.fixedExtraSeconds
  ) {
    return { errors, result: null };
  }

  if (speakingWpm == null || readingWpm == null) {
    return { errors, result: null };
  }

  if (input.mode !== 'wordCount' && wordCount == null) {
    return { errors, result: null };
  }

  try {
    const result = calculateWordsPerMinute({
      mode: input.mode,
      wordCount: wordCount ?? 0,
      speakingWpm,
      readingWpm,
      focus: input.focus,
      durationSeconds,
      pauseSecondsPerMinute: pause.value ?? 0,
      fixedExtraSeconds: fixed.value ?? 0,
      showSpeechAdvanced: input.showSpeechAdvanced,
      pasteWordCount: pasteCount,
    });
    return { errors, result };
  } catch {
    errors.form = 'Unable to calculate with the current inputs.';
    return { errors, result: null };
  }
}
