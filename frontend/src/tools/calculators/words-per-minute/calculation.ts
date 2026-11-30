import {
  COMPARISON_WPMS,
  MODEL_NOTE,
  READING_PRESETS,
  SPEAKING_PRESETS,
  type ComparisonRow,
  type TimeUnit,
  type WordsPerMinuteResult,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function roundWords(n: number): number {
  return Math.round(n);
}

/** Format without producing "2 min 60 sec". */
export function formatDuration(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) {
    return '0 min 00 sec';
  }
  const secs = Math.round(totalSeconds);
  const hours = Math.floor(secs / 3600);
  const minutes = Math.floor((secs % 3600) / 60);
  const seconds = secs % 60;
  const secStr = String(seconds).padStart(2, '0');
  if (hours > 0) {
    return `${hours} hr ${minutes} min ${secStr} sec`;
  }
  return `${minutes} min ${secStr} sec`;
}

export function calculateDurationSeconds(words: number, wpm: number): number {
  if (
    !Number.isFinite(words) ||
    !Number.isFinite(wpm) ||
    words < 0 ||
    wpm <= 0
  ) {
    throw new Error('Invalid word count or WPM');
  }
  return (words / wpm) * 60;
}

export function calculateWPM(words: number, seconds: number): number {
  if (
    !Number.isFinite(words) ||
    !Number.isFinite(seconds) ||
    words < 0 ||
    seconds <= 0
  ) {
    throw new Error('Invalid word count or time');
  }
  return (words * 60) / seconds;
}

export function calculateWordCount(wpm: number, seconds: number): number {
  if (
    !Number.isFinite(wpm) ||
    !Number.isFinite(seconds) ||
    wpm <= 0 ||
    seconds < 0
  ) {
    throw new Error('Invalid WPM or time');
  }
  return (wpm * seconds) / 60;
}

export function durationValueToSeconds(
  value: number,
  unit: TimeUnit
): number {
  if (unit === 'seconds') return value;
  if (unit === 'minutes') return value * 60;
  return value * 3600;
}

export function secondsToUnit(seconds: number, unit: TimeUnit): number {
  if (unit === 'seconds') return seconds;
  if (unit === 'minutes') return seconds / 60;
  return seconds / 3600;
}

/**
 * Word count: whitespace-separated tokens; drop empty / punctuation-only.
 * Keeps apostrophes and hyphens inside tokens (don't / well-known).
 */
export function countWordsInText(text: string): number {
  if (!text.trim()) return 0;
  const tokens = text.trim().split(/\s+/);
  let count = 0;
  for (const token of tokens) {
    const cleaned = token.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '');
    if (cleaned.length === 0) continue;
    if (!/[\p{L}\p{N}]/u.test(cleaned)) continue;
    count += 1;
  }
  return count;
}

export function buildComparisonRows(wordCount: number): ComparisonRow[] {
  return COMPARISON_WPMS.map((wpm) => {
    const seconds = calculateDurationSeconds(wordCount, wpm);
    return { wpm, seconds, formatted: formatDuration(seconds) };
  });
}

export function adjustedSpeechSeconds(args: {
  baseSeconds: number;
  pauseSecondsPerMinute: number;
  fixedExtraSeconds: number;
}): number {
  const baseMinutes = args.baseSeconds / 60;
  return (
    args.baseSeconds +
    baseMinutes * args.pauseSecondsPerMinute +
    args.fixedExtraSeconds
  );
}

export function calculateWordsPerMinute(args: {
  mode: WordsPerMinuteResult['mode'];
  wordCount: number;
  speakingWpm: number;
  readingWpm: number;
  focus: 'speaking' | 'reading';
  durationSeconds: number | null;
  pauseSecondsPerMinute: number;
  fixedExtraSeconds: number;
  showSpeechAdvanced: boolean;
  pasteWordCount: number | null;
}): WordsPerMinuteResult {
  const {
    mode,
    wordCount,
    speakingWpm,
    readingWpm,
    focus,
    durationSeconds,
    pauseSecondsPerMinute,
    fixedExtraSeconds,
    showSpeechAdvanced,
    pasteWordCount,
  } = args;

  let speakingSeconds: number | null = null;
  let readingSeconds: number | null = null;
  let computedWpm: number | null = null;
  let computedWordCount: number | null = null;

  if (mode === 'duration') {
    speakingSeconds = calculateDurationSeconds(wordCount, speakingWpm);
    readingSeconds = calculateDurationSeconds(wordCount, readingWpm);
  } else if (mode === 'speed') {
    if (durationSeconds == null || durationSeconds <= 0) {
      throw new Error('Duration required for speed mode');
    }
    computedWpm = calculateWPM(wordCount, durationSeconds);
    if (focus === 'speaking') {
      speakingSeconds = durationSeconds;
      readingSeconds = calculateDurationSeconds(wordCount, readingWpm);
    } else {
      readingSeconds = durationSeconds;
      speakingSeconds = calculateDurationSeconds(wordCount, speakingWpm);
    }
  } else {
    // wordCount mode
    if (durationSeconds == null || durationSeconds < 0) {
      throw new Error('Duration required for word-count mode');
    }
    const wpm = focus === 'speaking' ? speakingWpm : readingWpm;
    computedWordCount = calculateWordCount(wpm, durationSeconds);
    const words = computedWordCount;
    speakingSeconds = calculateDurationSeconds(words, speakingWpm);
    readingSeconds = calculateDurationSeconds(words, readingWpm);
  }

  const effectiveWords =
    mode === 'wordCount' && computedWordCount != null
      ? computedWordCount
      : wordCount;

  let advancedSpeakingSeconds: number | null = null;
  let advancedSpeakingFormatted: string | null = null;
  if (showSpeechAdvanced && speakingSeconds != null) {
    advancedSpeakingSeconds = adjustedSpeechSeconds({
      baseSeconds: speakingSeconds,
      pauseSecondsPerMinute,
      fixedExtraSeconds,
    });
    advancedSpeakingFormatted = formatDuration(advancedSpeakingSeconds);
  }

  const timeDifferenceSeconds =
    speakingSeconds != null && readingSeconds != null
      ? speakingSeconds - readingSeconds
      : null;

  const explanation = buildExplanation({
    mode,
    wordCount: effectiveWords,
    speakingWpm,
    readingWpm,
    speakingSeconds,
    readingSeconds,
    computedWpm,
    computedWordCount,
    focus,
  });

  return {
    mode,
    wordCount: effectiveWords,
    speakingWpm,
    readingWpm,
    speakingSeconds,
    readingSeconds,
    speakingFormatted:
      speakingSeconds != null ? formatDuration(speakingSeconds) : null,
    readingFormatted:
      readingSeconds != null ? formatDuration(readingSeconds) : null,
    speakingMinutes:
      speakingSeconds != null ? round2(speakingSeconds / 60) : null,
    readingMinutes:
      readingSeconds != null ? round2(readingSeconds / 60) : null,
    computedWpm: computedWpm != null ? round2(computedWpm) : null,
    computedWordCount:
      computedWordCount != null ? roundWords(computedWordCount) : null,
    timeDifferenceSeconds,
    comparisonRows: buildComparisonRows(
      mode === 'wordCount' && computedWordCount != null
        ? roundWords(computedWordCount)
        : wordCount
    ),
    advancedSpeakingSeconds,
    advancedSpeakingFormatted,
    pasteWordCount,
    explanation,
    modelNote: MODEL_NOTE,
  };
}

function buildExplanation(opts: {
  mode: WordsPerMinuteResult['mode'];
  wordCount: number;
  speakingWpm: number;
  readingWpm: number;
  speakingSeconds: number | null;
  readingSeconds: number | null;
  computedWpm: number | null;
  computedWordCount: number | null;
  focus: 'speaking' | 'reading';
}): string {
  if (opts.mode === 'speed' && opts.computedWpm != null) {
    return `At ${opts.wordCount.toLocaleString()} words over the entered time, your ${opts.focus} pace is about ${round2(opts.computedWpm)} WPM.`;
  }
  if (opts.mode === 'wordCount' && opts.computedWordCount != null) {
    return `At ${opts.focus === 'speaking' ? opts.speakingWpm : opts.readingWpm} WPM for the entered duration, expect about ${roundWords(opts.computedWordCount).toLocaleString()} words.`;
  }
  const speak =
    opts.speakingSeconds != null
      ? formatDuration(opts.speakingSeconds)
      : '—';
  const read =
    opts.readingSeconds != null ? formatDuration(opts.readingSeconds) : '—';
  return `For ${opts.wordCount.toLocaleString()} words: speaking at ${opts.speakingWpm} WPM ≈ ${speak}; reading at ${opts.readingWpm} WPM ≈ ${read}. Estimates only.`;
}

export function formatResultSummary(
  result: WordsPerMinuteResult,
  pageUrl: string
): string {
  const lines = [
    'Words per Minute Calculator',
    'Omega Calculators',
    '',
    `Mode: ${result.mode}`,
    `Words: ${result.wordCount.toLocaleString()}`,
    `Speaking Speed: ${result.speakingWpm} WPM`,
    `Speaking Time: ${result.speakingFormatted ?? '—'}`,
    `Reading Speed: ${result.readingWpm} WPM`,
    `Reading Time: ${result.readingFormatted ?? '—'}`,
  ];
  if (result.computedWpm != null) {
    lines.push(`Computed WPM: ${result.computedWpm}`);
  }
  if (result.computedWordCount != null) {
    lines.push(`Estimated Word Count: ${result.computedWordCount}`);
  }
  if (result.advancedSpeakingFormatted) {
    lines.push(
      `Speech with pauses: ${result.advancedSpeakingFormatted}`
    );
  }
  lines.push('', result.modelNote, '', pageUrl);
  return lines.join('\n');
}

export { SPEAKING_PRESETS, READING_PRESETS };
