/**
 * Test Grade Calculator — pure percentage + letter-scale engine.
 */

import {
  DISCLAIMER,
  DISPLAY_DECIMALS,
  LETTER_GRADES,
  MODEL_NOTE,
  type LetterBandRow,
  type LetterGrade,
  type TestGradeResult,
} from './types';

export { DISCLAIMER, MODEL_NOTE, LETTER_GRADES };

export function parseNonNegativeNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

export function calculateCorrectAnswers(
  total: number,
  wrong: number,
): number | null {
  if (
    !Number.isFinite(total) ||
    !Number.isFinite(wrong) ||
    !(total > 0) ||
    wrong < 0 ||
    wrong > total
  ) {
    return null;
  }
  return total - wrong;
}

export function calculateTestPercentage(
  correct: number,
  total: number,
): number | null {
  if (
    !Number.isFinite(correct) ||
    !Number.isFinite(total) ||
    !(total > 0) ||
    correct < 0 ||
    correct > total
  ) {
    return null;
  }
  return (correct / total) * 100;
}

export function isLetterGrade(value: string): value is LetterGrade {
  return (LETTER_GRADES as readonly string[]).includes(value);
}

export function validateGradeScale(
  bands: readonly LetterBandRow[],
): string | null {
  const parsed: { letter: LetterGrade; min: number }[] = [];
  const seen = new Set<string>();
  for (const b of bands) {
    if (!isLetterGrade(b.letter)) return 'Invalid letter in grading scale.';
    if (seen.has(b.letter)) return 'Duplicate letter in grading scale.';
    seen.add(b.letter);
    const min = Number(b.minPercent.trim());
    if (!Number.isFinite(min) || min < 0 || min > 100) {
      return 'Each band minimum must be between 0 and 100.';
    }
    parsed.push({ letter: b.letter, min });
  }
  for (const letter of LETTER_GRADES) {
    if (!seen.has(letter)) return 'Grading scale is missing a letter grade.';
  }
  const mins = parsed.map((p) => p.min).sort((a, b) => b - a);
  for (let i = 1; i < mins.length; i++) {
    if (Math.abs(mins[i]! - mins[i - 1]!) < 1e-9) {
      return 'Overlapping or identical percentage boundaries.';
    }
  }
  return null;
}

export function calculateLetterGrade(
  percent: number,
  bands: readonly LetterBandRow[],
): LetterGrade | null {
  if (!Number.isFinite(percent)) return null;
  if (validateGradeScale(bands)) return null;
  const parsed = bands
    .map((b) => ({
      letter: b.letter,
      min: Number(b.minPercent.trim()),
    }))
    .filter((b) => isLetterGrade(b.letter) && Number.isFinite(b.min))
    .sort((a, b) => b.min - a.min);
  for (const band of parsed) {
    if (percent >= band.min) return band.letter;
  }
  return 'F';
}

export function updateGradeScale(
  bands: readonly LetterBandRow[],
  letter: LetterGrade,
  minPercent: string,
): LetterBandRow[] {
  return bands.map((b) =>
    b.letter === letter ? { ...b, minPercent } : { ...b },
  );
}

export function formatPercentage(
  value: number,
  decimals = DISPLAY_DECIMALS,
): string {
  if (!Number.isFinite(value)) return '';
  const factor = 10 ** decimals;
  const rounded = Math.round((value + Number.EPSILON) * factor) / factor;
  return rounded.toFixed(decimals);
}

/** Human-readable range labels for the default (or current) scale. */
export function gradeScaleRangeLabel(
  letter: LetterGrade,
  bands: readonly LetterBandRow[],
): string {
  const parsed = bands
    .map((b) => ({ letter: b.letter, min: Number(b.minPercent.trim()) }))
    .filter((b) => Number.isFinite(b.min))
    .sort((a, b) => b.min - a.min);
  const idx = parsed.findIndex((b) => b.letter === letter);
  if (idx < 0) return '';
  const min = parsed[idx]!.min;
  if (letter === 'F') return `Below ${parsed[idx - 1]?.min ?? 60}%`;
  const nextHigher = parsed[idx - 1];
  if (!nextHigher) return `${min}–100%`;
  const max = nextHigher.min - 0.01;
  // Prefer whole-number display when mins are integers
  if (Number.isInteger(min) && Number.isInteger(nextHigher.min)) {
    return `${min}–${nextHigher.min - 1}%`;
  }
  return `${formatPercentage(min)}–${formatPercentage(max)}%`;
}

export function formatTestGradeResult(args: {
  total: number;
  wrong: number;
  correct: number;
  percentage: number;
  letterGrade: LetterGrade;
}): TestGradeResult {
  const percentageDisplay = formatPercentage(args.percentage);
  const breakdownText = [
    `Total = ${args.total}`,
    `Wrong = ${args.wrong}`,
    `Correct = ${args.total} − ${args.wrong} = ${args.correct}`,
    `Percentage = (${args.correct} / ${args.total}) × 100 = ${percentageDisplay}%`,
    `Letter grade = ${args.letterGrade}`,
  ].join('\n');

  return {
    total: args.total,
    wrong: args.wrong,
    correct: args.correct,
    percentage: args.percentage,
    percentageDisplay,
    letterGrade: args.letterGrade,
    scaleNote: 'Letter grade from the selected grading scale (illustrative).',
    breakdownText,
    summaryText: `Test score ${percentageDisplay}% (${args.letterGrade})`,
    explanation: `Correct ${args.correct} of ${args.total} → ${percentageDisplay}% → ${args.letterGrade}.`,
  };
}

export function buildTestGradeResult(args: {
  total: number;
  wrong: number;
  letterBands: readonly LetterBandRow[];
}): TestGradeResult | null {
  const correct = calculateCorrectAnswers(args.total, args.wrong);
  if (correct == null) return null;
  const percentage = calculateTestPercentage(correct, args.total);
  if (percentage == null) return null;
  const letterGrade = calculateLetterGrade(percentage, args.letterBands);
  if (letterGrade == null) return null;
  return formatTestGradeResult({
    total: args.total,
    wrong: args.wrong,
    correct,
    percentage,
    letterGrade,
  });
}

export function formatResultSummary(
  result: TestGradeResult,
  pageUrl: string,
): string {
  return [
    result.summaryText,
    `Correct: ${result.correct}`,
    `Wrong: ${result.wrong}`,
    `Total: ${result.total}`,
    result.breakdownText,
    pageUrl,
  ].join('\n');
}
