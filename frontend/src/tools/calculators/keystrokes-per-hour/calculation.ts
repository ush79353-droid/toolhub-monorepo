/**
 * Keystrokes per Hour — pure WPM ↔ KPM ↔ KPH conversion.
 */

import type {
  DurationUnit,
  KeystrokesPerHourResult,
  SourceUnit,
  TypingSpeed,
} from './types';

export function roundN(n: number, digits: number): number {
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

/** Display helper: up to 2 decimals, trim trailing zeros. */
export function formatSpeed(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const r = roundN(n, digits);
  if (Number.isInteger(r)) return String(r);
  return String(r);
}

export function formatThousands(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const r = roundN(n, digits);
  return r.toLocaleString('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: 0,
  });
}

export function convertTypingSpeed(
  value: number,
  source: SourceUnit,
  keystrokesPerWord = 5
): TypingSpeed {
  if (
    !Number.isFinite(value) ||
    value < 0 ||
    !Number.isFinite(keystrokesPerWord) ||
    keystrokesPerWord <= 0
  ) {
    throw new Error('Invalid typing speed input');
  }

  let kpm: number;
  switch (source) {
    case 'wpm':
      kpm = value * keystrokesPerWord;
      break;
    case 'kpm':
      kpm = value;
      break;
    case 'kph':
      kpm = value / 60;
      break;
  }

  const wpm = kpm / keystrokesPerWord;
  const kph = kpm * 60;

  if (![wpm, kpm, kph].every(Number.isFinite)) {
    throw new Error('Typing speed exceeds supported range');
  }

  return { wpm, kpm, kph };
}

export function durationToHours(
  value: number,
  unit: DurationUnit
): number {
  switch (unit) {
    case 'seconds':
      return value / 3600;
    case 'minutes':
      return value / 60;
    case 'hours':
      return value;
  }
}

export function buildConversionTable(
  keystrokesPerWord: number,
  wpms: number[] = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
): { wpm: number; kpm: number; kph: number }[] {
  return wpms.map((wpm) => {
    const s = convertTypingSpeed(wpm, 'wpm', keystrokesPerWord);
    return { wpm: s.wpm, kpm: s.kpm, kph: s.kph };
  });
}

export function buildExplanation(
  speed: TypingSpeed,
  c: number
): string {
  return `${formatSpeed(speed.wpm)} words/min × ${formatSpeed(c)} keystrokes/word × 60 min/hour = ${formatThousands(speed.kph)} keystrokes/hour.`;
}

export function computeKeystrokesPerHour(args: {
  source: SourceUnit;
  value: number;
  keystrokesPerWord: number;
  estimate: { speedKph: number; duration: number; unit: DurationUnit } | null;
  timeCalc: { keystrokes: number; speedKph: number } | null;
  compare: {
    aValue: number;
    aUnit: SourceUnit;
    bValue: number;
    bUnit: SourceUnit;
  } | null;
  targetKph: number | null;
}): KeystrokesPerHourResult {
  const speed = convertTypingSpeed(
    args.value,
    args.source,
    args.keystrokesPerWord
  );
  const c = args.keystrokesPerWord;

  let estimateKeystrokes: number | null = null;
  let estimateWords: number | null = null;
  if (args.estimate) {
    const hours = durationToHours(
      args.estimate.duration,
      args.estimate.unit
    );
    estimateKeystrokes = args.estimate.speedKph * hours;
    estimateWords = estimateKeystrokes / c;
  }

  let timeHours: number | null = null;
  let timeMinutes: number | null = null;
  let timeSeconds: number | null = null;
  if (args.timeCalc) {
    if (args.timeCalc.speedKph <= 0) {
      // handled as validation elsewhere; leave null
    } else {
      timeHours = args.timeCalc.keystrokes / args.timeCalc.speedKph;
      timeMinutes = timeHours * 60;
      timeSeconds = timeHours * 3600;
    }
  }

  let compare: KeystrokesPerHourResult['compare'] = null;
  if (args.compare) {
    const a = convertTypingSpeed(
      args.compare.aValue,
      args.compare.aUnit,
      c
    );
    const b = convertTypingSpeed(
      args.compare.bValue,
      args.compare.bUnit,
      c
    );
    const delta = b.kph - a.kph;
    let improvementPercent: number | null = null;
    if (a.kph > 0) improvementPercent = (delta / a.kph) * 100;
    const faster: 'A' | 'B' | 'tie' =
      b.kph > a.kph ? 'B' : b.kph < a.kph ? 'A' : 'tie';
    compare = {
      aKph: a.kph,
      bKph: b.kph,
      delta,
      improvementPercent,
      faster,
    };
  }

  const targetKph = args.targetKph;
  const targetGap =
    targetKph !== null ? targetKph - speed.kph : null;

  return {
    source: args.source,
    speed,
    keystrokesPerWord: c,
    explanation: buildExplanation(speed, c),
    kps: speed.kph / 3600,
    wordsPerHour: speed.wpm * 60,
    estimateKeystrokes,
    estimateWords,
    timeHours,
    timeMinutes,
    timeSeconds,
    compare,
    targetKph,
    targetGap,
    conversionTable: buildConversionTable(c),
  };
}

export function formatResultSummary(
  result: KeystrokesPerHourResult,
  pageUrl: string
): string {
  return [
    'Omega Calculators',
    'Keystrokes per Hour Calculator',
    '',
    `Words Per Minute: ${formatSpeed(result.speed.wpm)} WPM`,
    `Keystrokes Per Minute: ${formatSpeed(result.speed.kpm)} KPM`,
    `Keystrokes Per Hour: ${formatThousands(result.speed.kph)} KPH`,
    '',
    `Keystrokes Per Word: ${formatSpeed(result.keystrokesPerWord)}`,
    '',
    pageUrl,
  ].join('\n');
}

/** Sync display strings from a computed speed; keep source field as typed raw. */
export function syncFieldsFromSpeed(
  speed: TypingSpeed,
  source: SourceUnit,
  sourceRaw: string
): { wpm: string; kpm: string; kph: string } {
  return {
    wpm: source === 'wpm' ? sourceRaw : formatSpeed(speed.wpm, 6),
    kpm: source === 'kpm' ? sourceRaw : formatSpeed(speed.kpm, 6),
    kph: source === 'kph' ? sourceRaw : formatSpeed(speed.kph, 6),
  };
}
