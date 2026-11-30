import {
  COMPARISON_WPMS,
  DEFAULT_WPM,
  MINUTES_TABLE,
  WORDS_TABLE,
  type ComparisonRow,
  type MinutesTableRow,
  type SpeakingTimeResult,
  type TableRow,
  type TextStats,
} from './types';

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Format duration without producing "2 min 60 sec". */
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

export function wordsToSeconds(wordCount: number, wpm: number): number {
  if (wpm <= 0) throw new Error('WPM must be positive');
  if (wordCount < 0) throw new Error('Word count cannot be negative');
  return (wordCount / wpm) * 60;
}

export function secondsToWords(durationSeconds: number, wpm: number): number {
  if (wpm <= 0) throw new Error('WPM must be positive');
  if (durationSeconds < 0) throw new Error('Duration cannot be negative');
  return (durationSeconds / 60) * wpm;
}

export function minutesToWords(minutes: number, wpm: number): number {
  return minutes * wpm;
}

export function hoursToWords(hours: number, wpm: number): number {
  return hours * 60 * wpm;
}

export function durationValueToSeconds(
  value: number,
  unit: 'seconds' | 'minutes' | 'hours'
): number {
  if (unit === 'seconds') return value;
  if (unit === 'minutes') return value * 60;
  return value * 3600;
}

/**
 * Pause overhead = base minutes × pauseSecondsPerMinute
 * Total = base + pause overhead + fixed + intro/closing
 */
export function adjustedDurationSeconds(args: {
  baseSeconds: number;
  pauseSecondsPerMinute: number;
  fixedPauseSeconds: number;
  introClosingSeconds: number;
}): number {
  const baseMinutes = args.baseSeconds / 60;
  const pauseOverhead = baseMinutes * args.pauseSecondsPerMinute;
  return (
    args.baseSeconds +
    pauseOverhead +
    args.fixedPauseSeconds +
    args.introClosingSeconds
  );
}

/**
 * Reverse: available speaking seconds after fixed/intro pauses,
 * then reduce by pauseSecondsPerMinute applied to base minutes.
 * Let B = base seconds, P = pause/min, F = fixed+intro.
 * Total = B + (B/60)*P + F  =>  B * (1 + P/60) = Total - F
 * B = (Total - F) / (1 + P/60)
 */
export function baseSecondsFromTotal(args: {
  totalSeconds: number;
  pauseSecondsPerMinute: number;
  fixedPauseSeconds: number;
  introClosingSeconds: number;
}): number {
  const fixed = args.fixedPauseSeconds + args.introClosingSeconds;
  const remaining = args.totalSeconds - fixed;
  if (remaining <= 0) return 0;
  const factor = 1 + args.pauseSecondsPerMinute / 60;
  if (factor <= 0) throw new Error('Invalid pause factor');
  return remaining / factor;
}

/**
 * Word count: split on whitespace; drop empty and punctuation-only tokens.
 * Apostrophes/hyphens inside tokens are kept (don't / well-known).
 */
export function analyzeSpeechText(text: string): TextStats {
  const characterCount = [...text].length;
  const characterCountWithoutSpaces = [...text.replace(/\s/g, '')].length;
  const paragraphs = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter((p) => p.length > 0);
  const paragraphCount =
    paragraphs.length > 0
      ? paragraphs.length
      : text.trim().length > 0
        ? 1
        : 0;

  const tokens = text
    .trim()
    .split(/\s+/)
    .filter((t) => t.length > 0);
  const words = tokens.filter((t) => /[\p{L}\p{N}]/u.test(t));
  const wordCount = text.trim() === '' ? 0 : words.length;
  const avgWordsPerParagraph =
    paragraphCount > 0 ? wordCount / paragraphCount : 0;

  return {
    wordCount,
    characterCount,
    characterCountWithoutSpaces,
    paragraphCount,
    avgWordsPerParagraph,
  };
}

export function buildComparisons(
  wordCount: number,
  wpms: readonly number[] = COMPARISON_WPMS
): ComparisonRow[] {
  return wpms.map((wpm) => {
    const durationSeconds = wordsToSeconds(wordCount, wpm);
    return {
      wpm,
      durationSeconds,
      formatted: formatDuration(durationSeconds),
    };
  });
}

export function buildWordsToTimeTable(
  wpm: number,
  words: readonly number[] = WORDS_TABLE
): TableRow[] {
  return words.map((w) => {
    const durationSeconds = wordsToSeconds(w, wpm);
    return {
      words: w,
      durationSeconds,
      formatted: formatDuration(durationSeconds),
    };
  });
}

export function buildMinutesToWordsTable(
  wpm: number,
  minutes: readonly number[] = MINUTES_TABLE
): MinutesTableRow[] {
  return minutes.map((m) => ({
    minutes: m,
    words: minutesToWords(m, wpm),
  }));
}

export function computeSpeakingTime(args: {
  mode: 'wordsToTime' | 'timeToWords' | 'text';
  wordCount: number;
  wpm: number;
  durationSeconds: number;
  pauseSecondsPerMinute: number;
  fixedPauseSeconds: number;
  introClosingSeconds: number;
  speechText: string;
  showPlanner: boolean;
  targetMinutes: number;
}): SpeakingTimeResult {
  const wpm = args.wpm;
  let wordCount = args.wordCount;
  let textStats: TextStats | null = null;
  let estimatedWords: number | null = null;
  let estimatedWordsFloored: number | null = null;
  let baseDurationSeconds = 0;
  let interpretation = '';

  if (args.mode === 'text') {
    textStats = analyzeSpeechText(args.speechText);
    wordCount = textStats.wordCount;
    baseDurationSeconds = wordsToSeconds(wordCount, wpm);
    interpretation = `Your text contains ${wordCount.toLocaleString('en-US')} words. At your selected speaking rate of ${wpm} WPM, the estimated speaking time is ${formatDuration(baseDurationSeconds)}.`;
  } else if (args.mode === 'wordsToTime') {
    baseDurationSeconds = wordsToSeconds(wordCount, wpm);
    interpretation = `At ${wpm} words per minute, a ${wordCount.toLocaleString('en-US')}-word speech takes approximately ${formatDuration(baseDurationSeconds)} to deliver, excluding additional pauses.`;
  } else {
    const baseSpeak = baseSecondsFromTotal({
      totalSeconds: args.durationSeconds,
      pauseSecondsPerMinute: args.pauseSecondsPerMinute,
      fixedPauseSeconds: args.fixedPauseSeconds,
      introClosingSeconds: args.introClosingSeconds,
    });
    estimatedWords = secondsToWords(baseSpeak, wpm);
    estimatedWordsFloored = Math.floor(estimatedWords);
    wordCount = estimatedWordsFloored;
    baseDurationSeconds = baseSpeak;
    interpretation = `In ${formatDuration(args.durationSeconds)} at ${wpm} WPM${args.pauseSecondsPerMinute || args.fixedPauseSeconds || args.introClosingSeconds ? ' after configured pauses' : ''}, you can fit about ${estimatedWordsFloored.toLocaleString('en-US')} whole words (exact capacity ${round2(estimatedWords)}).`;
  }

  // For words/text modes use full adjustment; for timeToWords adjusted display is the input total
  const displayAdjusted =
    args.mode === 'timeToWords'
      ? args.durationSeconds
      : adjustedDurationSeconds({
          baseSeconds: baseDurationSeconds,
          pauseSecondsPerMinute: args.pauseSecondsPerMinute,
          fixedPauseSeconds: args.fixedPauseSeconds,
          introClosingSeconds: args.introClosingSeconds,
        });

  const displayBase = baseDurationSeconds;

  let planner: SpeakingTimeResult['planner'] = null;
  if (args.showPlanner && wordCount >= 0 && args.targetMinutes > 0) {
    const recommendedWords = minutesToWords(args.targetMinutes, wpm);
    const wordsDelta = wordCount - recommendedWords;
    const requiredWpm =
      args.targetMinutes > 0 ? wordCount / args.targetMinutes : null;
    const remainingSeconds =
      args.targetMinutes * 60 - wordsToSeconds(wordCount, wpm);
    let warning: string | null = null;
    if (requiredWpm != null && requiredWpm > 200) {
      warning =
        'Required pace exceeds 200 WPM—consider shortening the script or extending the time.';
    } else if (requiredWpm != null && requiredWpm < 80 && wordCount > 0) {
      warning =
        'Required pace is unusually slow for this word count and target duration.';
    }
    planner = {
      targetMinutes: args.targetMinutes,
      recommendedWords: Math.floor(recommendedWords),
      wordsDelta,
      remainingSeconds,
      requiredWpm: requiredWpm != null ? round2(requiredWpm) : null,
      warning,
    };
  }

  return {
    mode: args.mode,
    wpm,
    wordCount,
    baseDurationSeconds: displayBase,
    adjustedDurationSeconds: displayAdjusted,
    durationMinutes: displayAdjusted / 60,
    durationHours: displayAdjusted / 3600,
    formattedBase: formatDuration(displayBase),
    formattedAdjusted: formatDuration(displayAdjusted),
    estimatedWords,
    estimatedWordsFloored,
    textStats,
    interpretation,
    comparisons: buildComparisons(Math.max(wordCount, 0)),
    wordsToTimeTable: buildWordsToTimeTable(wpm),
    minutesToWordsTable: buildMinutesToWordsTable(wpm),
    planner,
  };
}

export function formatResultSummary(
  result: SpeakingTimeResult,
  pageUrl: string
): string {
  const lines = [
    'Speaking Time Calculator — Omega Calculators',
    `Speaking Speed: ${result.wpm} WPM`,
  ];
  if (result.mode === 'timeToWords') {
    lines.push(
      `Available Time: ${result.formattedAdjusted}`,
      `Estimated Words: ${result.estimatedWordsFloored?.toLocaleString('en-US') ?? 0}`
    );
  } else {
    lines.push(
      `Words: ${result.wordCount.toLocaleString('en-US')}`,
      `Estimated Speaking Time: ${result.formattedBase}`,
      result.adjustedDurationSeconds !== result.baseDurationSeconds
        ? `Adjusted Duration: ${result.formattedAdjusted}`
        : `Calculation: ${result.wordCount} / ${result.wpm} = ${round2(result.baseDurationSeconds / 60)} minutes`
    );
  }
  lines.push(pageUrl);
  return lines.join('\n');
}

export { DEFAULT_WPM };
