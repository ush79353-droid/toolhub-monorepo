/**
 * IELTS Score Calculator — pure band conversion & overall rounding engine.
 */

import {
  ACADEMIC_READING_TABLE,
  BAND_DESCRIPTORS,
  CONVERSION_SOURCE,
  GENERAL_READING_TABLE,
  LISTENING_TABLE,
  TOTAL_QUESTIONS,
} from './conversion-tables';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type IeltsScoreResult,
  type IeltsTestType,
} from './types';

export { CONVERSION_SOURCE, DISCLAIMER, MODEL_NOTE, TOTAL_QUESTIONS };

export function getIELTSTestTypes() {
  return ['academic', 'general'] as const satisfies readonly IeltsTestType[];
}

export function parseRawCorrect(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 0 || n > TOTAL_QUESTIONS) return null;
  return n;
}

export function parseBand(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 9) return null;
  // Must be a multiple of 0.5
  if (Math.abs(n * 2 - Math.round(n * 2)) > 1e-9) return null;
  return Math.round(n * 2) / 2;
}

/** Round module criterion averages to nearest half band. */
export function roundToHalfBand(avg: number): number | null {
  if (!Number.isFinite(avg) || avg < 0 || avg > 9) return null;
  const rounded = Math.round(avg * 2) / 2;
  return Math.min(9, Math.max(0, rounded));
}

/**
 * Official IELTS overall rounding:
 * .00–.24 → whole down; .25–.74 → .5; .75–.99 → next whole.
 */
export function roundIELTSOverallBand(average: number): number | null {
  if (!Number.isFinite(average) || average < 0 || average > 9) return null;
  // Stabilize float (e.g. 6.75 from sum/4)
  const scaled = Math.round(average * 1000) / 1000;
  const whole = Math.floor(scaled + 1e-9);
  const frac = Math.round((scaled - whole) * 1000) / 1000;
  let result: number;
  if (frac < 0.25) result = whole;
  else if (frac < 0.75) result = whole + 0.5;
  else result = whole + 1;
  return Math.min(9, Math.max(0, result));
}

export function calculateIELTSAverage(
  listening: number,
  reading: number,
  writing: number,
  speaking: number,
): number {
  return (listening + reading + writing + speaking) / 4;
}

export function getListeningBandScore(correct: number): number | null {
  if (!Number.isInteger(correct) || correct < 0 || correct > TOTAL_QUESTIONS) {
    return null;
  }
  return LISTENING_TABLE[correct] ?? null;
}

export function getAcademicReadingBandScore(correct: number): number | null {
  if (!Number.isInteger(correct) || correct < 0 || correct > TOTAL_QUESTIONS) {
    return null;
  }
  return ACADEMIC_READING_TABLE[correct] ?? null;
}

export function getGeneralTrainingReadingBandScore(
  correct: number,
): number | null {
  if (!Number.isInteger(correct) || correct < 0 || correct > TOTAL_QUESTIONS) {
    return null;
  }
  return GENERAL_READING_TABLE[correct] ?? null;
}

export function getReadingBandScore(
  correct: number,
  testType: IeltsTestType,
): number | null {
  return testType === 'academic'
    ? getAcademicReadingBandScore(correct)
    : getGeneralTrainingReadingBandScore(correct);
}

/** Writing from four equally weighted criteria (examiner-style estimate). */
export function calculateWritingAssessment(
  ta: number,
  cc: number,
  lr: number,
  gra: number,
): number | null {
  return roundToHalfBand((ta + cc + lr + gra) / 4);
}

/**
 * Optional Task 1 / Task 2 weighting: Task 2 = 2/3, Task 1 = 1/3
 * (common published practice-test guidance).
 */
export function calculateWritingFromTasks(
  task1: number,
  task2: number,
): number | null {
  return roundToHalfBand((task1 + 2 * task2) / 3);
}

export function getWritingBandScore(args: {
  mode: 'direct' | 'criteria';
  direct: number | null;
  ta: number | null;
  cc: number | null;
  lr: number | null;
  gra: number | null;
  task1: number | null;
  task2: number | null;
}): number | null {
  if (args.mode === 'direct') return args.direct;
  if (args.task1 != null && args.task2 != null) {
    return calculateWritingFromTasks(args.task1, args.task2);
  }
  if (
    args.ta != null &&
    args.cc != null &&
    args.lr != null &&
    args.gra != null
  ) {
    return calculateWritingAssessment(args.ta, args.cc, args.lr, args.gra);
  }
  return null;
}

export function calculateSpeakingAssessment(
  fc: number,
  lr: number,
  gra: number,
  pron: number,
): number | null {
  return roundToHalfBand((fc + lr + gra + pron) / 4);
}

export function getSpeakingBandScore(args: {
  mode: 'direct' | 'criteria';
  direct: number | null;
  fc: number | null;
  lr: number | null;
  gra: number | null;
  pron: number | null;
}): number | null {
  if (args.mode === 'direct') return args.direct;
  if (
    args.fc != null &&
    args.lr != null &&
    args.gra != null &&
    args.pron != null
  ) {
    return calculateSpeakingAssessment(args.fc, args.lr, args.gra, args.pron);
  }
  return null;
}

export function getIELTSBandDescriptor(overallBand: number): {
  label: string;
  description: string;
} {
  const whole = Math.floor(overallBand + 1e-9);
  const row =
    BAND_DESCRIPTORS.find((d) => d.band === whole) ??
    BAND_DESCRIPTORS[BAND_DESCRIPTORS.length - 1]!;
  const isHalf = Math.abs(overallBand - whole - 0.5) < 1e-9;
  if (isHalf && whole < 9) {
    const upper = BAND_DESCRIPTORS.find((d) => d.band === whole + 1);
    return {
      label: `${row.label} / ${upper?.label ?? 'higher'}`,
      description: `Half band ${overallBand.toFixed(1)} falls between ${row.label.toLowerCase()} and ${upper?.label.toLowerCase() ?? 'the next level'}.`,
    };
  }
  return { label: row.label, description: row.description };
}

export function formatBand(band: number): string {
  return band.toFixed(1);
}

export function generateIELTSBreakdown(args: {
  listeningCorrect: number;
  listeningBand: number;
  readingCorrect: number;
  readingBand: number;
  writingBand: number;
  speakingBand: number;
  averageExact: number;
  overallBand: number;
  testType: IeltsTestType;
}): string {
  const total =
    args.listeningBand +
    args.readingBand +
    args.writingBand +
    args.speakingBand;
  return [
    `Listening ${args.listeningCorrect}/40 → ${formatBand(args.listeningBand)}`,
    `Reading (${args.testType}) ${args.readingCorrect}/40 → ${formatBand(args.readingBand)}`,
    `Writing → ${formatBand(args.writingBand)}`,
    `Speaking → ${formatBand(args.speakingBand)}`,
    `Total = ${formatBand(total)}`,
    `Average = ${total} ÷ 4 = ${args.averageExact.toFixed(3)}`,
    `Final overall band = ${formatBand(args.overallBand)}`,
  ].join('\n');
}

export function buildIeltsScoreResult(args: {
  testType: IeltsTestType;
  listeningCorrect: number;
  readingCorrect: number;
  writingBand: number;
  speakingBand: number;
}): IeltsScoreResult | null {
  const listeningBand = getListeningBandScore(args.listeningCorrect);
  const readingBand = getReadingBandScore(args.readingCorrect, args.testType);
  if (listeningBand == null || readingBand == null) return null;

  const averageExact = calculateIELTSAverage(
    listeningBand,
    readingBand,
    args.writingBand,
    args.speakingBand,
  );
  const overallBand = roundIELTSOverallBand(averageExact);
  if (overallBand == null) return null;

  const descriptor = getIELTSBandDescriptor(overallBand);
  const breakdownText = generateIELTSBreakdown({
    listeningCorrect: args.listeningCorrect,
    listeningBand,
    readingCorrect: args.readingCorrect,
    readingBand,
    writingBand: args.writingBand,
    speakingBand: args.speakingBand,
    averageExact,
    overallBand,
    testType: args.testType,
  });

  return {
    testType: args.testType,
    listeningCorrect: args.listeningCorrect,
    listeningBand,
    readingCorrect: args.readingCorrect,
    readingBand,
    writingBand: args.writingBand,
    speakingBand: args.speakingBand,
    averageExact,
    overallBand,
    descriptorLabel: descriptor.label,
    descriptorText: descriptor.description,
    summaryText: `Overall IELTS ${formatBand(overallBand)} (L${formatBand(listeningBand)} R${formatBand(readingBand)} W${formatBand(args.writingBand)} S${formatBand(args.speakingBand)})`,
    explanation: `Average ${averageExact.toFixed(3)} rounds to overall ${formatBand(overallBand)}. ${descriptor.label}. ${CONVERSION_SOURCE}`,
    breakdownText,
  };
}

export function formatResultSummary(
  result: IeltsScoreResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Test: ${result.testType}`,
    `Listening ${result.listeningCorrect}/40 → ${formatBand(result.listeningBand)}`,
    `Reading ${result.readingCorrect}/40 → ${formatBand(result.readingBand)}`,
    `Writing ${formatBand(result.writingBand)}`,
    `Speaking ${formatBand(result.speakingBand)}`,
    `Average ${result.averageExact.toFixed(3)} → overall ${formatBand(result.overallBand)}`,
    pageUrl,
  ].join('\n');
}

export function generateIELTSShareResult(
  result: IeltsScoreResult,
  pageUrl: string,
): string {
  return formatResultSummary(result, pageUrl);
}
