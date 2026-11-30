/**
 * GWAM Calculator — pure typing-speed helpers.
 */

import type {
  GwamResult,
  ProgressSession,
  TimeUnit,
  WordMode,
} from './types';

export function roundN(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function toMinutes(value: number, unit: TimeUnit): number {
  if (!Number.isFinite(value)) return NaN;
  switch (unit) {
    case 'seconds':
      return value / 60;
    case 'minutes':
      return value;
    case 'hours':
      return value * 60;
  }
}

export function fromMinutes(minutes: number, unit: TimeUnit): number {
  if (!Number.isFinite(minutes)) return NaN;
  switch (unit) {
    case 'seconds':
      return minutes * 60;
    case 'minutes':
      return minutes;
    case 'hours':
      return minutes / 60;
  }
}

export function toSeconds(value: number, unit: TimeUnit): number {
  return toMinutes(value, unit) * 60;
}

/** GWAM = W / T_minutes */
export function calculateGWAM(
  totalWords: number,
  typingTimeMinutes: number
): number {
  if (
    !Number.isSafeInteger(totalWords) ||
    totalWords < 0 ||
    !Number.isFinite(typingTimeMinutes) ||
    typingTimeMinutes <= 0
  ) {
    throw new Error('Invalid typing data');
  }
  return totalWords / typingTimeMinutes;
}

export function wordsPerSecond(
  totalWords: number,
  seconds: number
): number {
  if (
    !Number.isFinite(totalWords) ||
    totalWords < 0 ||
    !Number.isFinite(seconds) ||
    seconds <= 0
  ) {
    return NaN;
  }
  return totalWords / seconds;
}

export function netWpmFromWords(
  words: number,
  errors: number,
  minutes: number
): number {
  if (
    !Number.isFinite(words) ||
    !Number.isFinite(errors) ||
    !Number.isFinite(minutes) ||
    minutes <= 0 ||
    errors < 0 ||
    errors > words
  ) {
    return NaN;
  }
  return (words - errors) / minutes;
}

export function wordLevelAccuracy(
  words: number,
  errors: number
): number | null {
  if (!Number.isFinite(words) || words <= 0) return null;
  if (!Number.isFinite(errors) || errors < 0 || errors > words) return null;
  return ((words - errors) / words) * 100;
}

export function standardWordsFromCharacters(characters: number): number {
  if (!Number.isSafeInteger(characters) || characters < 0) return NaN;
  return characters / 5;
}

export function formatDurationParts(minutes: number): {
  hours: number;
  mins: number;
  secs: number;
  label: string;
} {
  const totalSec = Math.round(minutes * 60);
  const hours = Math.floor(totalSec / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const parts: string[] = [];
  if (hours > 0) parts.push(`${hours} hr`);
  if (mins > 0 || hours > 0) parts.push(`${mins} min`);
  if (secs > 0 || parts.length === 0) parts.push(`${secs} sec`);
  return { hours, mins, secs, label: parts.join(' ') };
}

export function computeGwam(args: {
  wordMode: WordMode;
  totalWords: number | null;
  totalCharacters: number | null;
  timeValue: number;
  timeUnit: TimeUnit;
  showAccuracy: boolean;
  errors: number;
  targetGwam: number | null;
  estimateWords: number | null;
  estimateGwam: number | null;
  compare: {
    aWords: number;
    aTime: number;
    aUnit: TimeUnit;
    aErrors: number;
    bWords: number;
    bTime: number;
    bUnit: TimeUnit;
    bErrors: number;
  } | null;
  progress: ProgressSession[] | null;
}): GwamResult {
  const minutes = toMinutes(args.timeValue, args.timeUnit);
  const seconds = toSeconds(args.timeValue, args.timeUnit);

  let wordsForCalc: number;
  if (args.wordMode === 'standard5') {
    wordsForCalc = standardWordsFromCharacters(args.totalCharacters ?? 0);
  } else {
    wordsForCalc = args.totalWords ?? 0;
  }

  // Safe integer check for actual words; standard words may be fractional (chars/5).
  const gwam =
    args.wordMode === 'actual'
      ? calculateGWAM(wordsForCalc, minutes)
      : wordsForCalc / minutes;

  const wps = wordsPerSecond(wordsForCalc, seconds);

  let net: number | null = null;
  let accuracy: number | null = null;
  let gwamMinusNet: number | null = null;
  if (args.showAccuracy) {
    // Word-error model: for standard5, treat errors as word-level uncorrected errors
    // (document that character errors should be converted by the user / 5 if needed).
    net = netWpmFromWords(wordsForCalc, args.errors, minutes);
    accuracy = wordLevelAccuracy(wordsForCalc, args.errors);
    if (Number.isFinite(net)) gwamMinusNet = gwam - (net as number);
  }

  let speedDifference: number | null = null;
  let improvementPercent: number | null = null;
  if (args.targetGwam !== null) {
    speedDifference = args.targetGwam - gwam;
    if (gwam > 0) {
      improvementPercent = ((args.targetGwam - gwam) / gwam) * 100;
    }
  }

  let estimateMinutes: number | null = null;
  let estimateHours: number | null = null;
  let estimateSeconds: number | null = null;
  if (
    args.estimateWords !== null &&
    args.estimateGwam !== null &&
    args.estimateGwam > 0 &&
    args.estimateWords >= 0
  ) {
    estimateMinutes = args.estimateWords / args.estimateGwam;
    estimateHours = estimateMinutes / 60;
    estimateSeconds = estimateMinutes * 60;
  }

  let compare: GwamResult['compare'] = null;
  if (args.compare) {
    const aMin = toMinutes(args.compare.aTime, args.compare.aUnit);
    const bMin = toMinutes(args.compare.bTime, args.compare.bUnit);
    const aGwam = args.compare.aWords / aMin;
    const bGwam = args.compare.bWords / bMin;
    const delta = bGwam - aGwam;
    let imp: number | null = null;
    if (aGwam > 0) imp = (delta / aGwam) * 100;
    const faster: 'A' | 'B' | 'tie' =
      bGwam > aGwam ? 'B' : bGwam < aGwam ? 'A' : 'tie';
    compare = {
      aGwam,
      bGwam,
      delta,
      improvementPercent: imp,
      faster,
      aAccuracy: wordLevelAccuracy(
        args.compare.aWords,
        args.compare.aErrors
      ),
      bAccuracy: wordLevelAccuracy(
        args.compare.bWords,
        args.compare.bErrors
      ),
    };
  }

  const progress: GwamResult['progress'] = [];
  if (args.progress) {
    for (const s of args.progress) {
      const w = Number(s.words);
      const t = Number(s.timeValue);
      if (
        !Number.isSafeInteger(w) ||
        w < 0 ||
        !Number.isFinite(t) ||
        t <= 0
      ) {
        continue;
      }
      const m = toMinutes(t, s.timeUnit);
      if (!(m > 0)) continue;
      const g = w / m;
      const e = Number(s.errors);
      const acc =
        Number.isSafeInteger(e) && e >= 0
          ? wordLevelAccuracy(w, e)
          : null;
      progress.push({
        label: s.label || s.id,
        gwam: g,
        accuracy: acc,
      });
    }
  }

  return {
    wordMode: args.wordMode,
    wordsForCalc,
    totalWordsEntered: args.totalWords,
    totalCharactersEntered: args.totalCharacters,
    timeValue: args.timeValue,
    timeUnit: args.timeUnit,
    minutes,
    seconds,
    gwam,
    wordsPerSecond: wps,
    showAccuracy: args.showAccuracy,
    errors: args.errors,
    netWpm: Number.isFinite(net as number) ? (net as number) : null,
    accuracyPercent: accuracy,
    gwamMinusNet: Number.isFinite(gwamMinusNet as number)
      ? (gwamMinusNet as number)
      : null,
    targetGwam: args.targetGwam,
    speedDifference,
    improvementPercent,
    estimateMinutes,
    estimateHours,
    estimateSeconds,
    compare,
    progress,
  };
}

export function formatResultSummary(
  result: GwamResult,
  pageUrl: string
): string {
  const lines = [
    'Omega Calculators',
    'GWAM Calculator',
    '',
  ];
  if (result.wordMode === 'actual') {
    lines.push(`Total Words Typed: ${result.wordsForCalc}`);
  } else {
    lines.push(
      `Characters Typed: ${result.totalCharactersEntered ?? '—'}`,
      `Standardized Words (÷5): ${roundN(result.wordsForCalc, 2)}`
    );
  }
  lines.push(
    `Typing Time: ${result.timeValue} ${result.timeUnit}`,
    `Typing Time (minutes): ${roundN(result.minutes, 6)}`,
    '',
    `Gross Words Per Minute: ${roundN(result.gwam, 2)}`,
    `Words Per Second: ${roundN(result.wordsPerSecond, 2)}`
  );
  if (result.showAccuracy && result.netWpm !== null) {
    lines.push(
      '',
      `Uncorrected Word Errors: ${result.errors}`,
      `Net WPM (word-error model): ${roundN(result.netWpm, 2)}`,
      result.accuracyPercent !== null
        ? `Word-Level Accuracy: ${roundN(result.accuracyPercent, 2)}%`
        : 'Word-Level Accuracy: N/A'
    );
  }
  lines.push('', pageUrl);
  return lines.join('\n');
}
