import {
  DISCLAIMER,
  MATH_TOTAL_QUESTIONS,
  NO_ESTIMATE_METHOD,
  OVERALL_QUESTIONS,
  RW_TOTAL_QUESTIONS,
  SECTION_MAX,
  SECTION_MIN,
  SECTION_STEP,
  TOTAL_MAX,
  TOTAL_MIN,
  type AdaptiveRoute,
  type SatOfficialResult,
  type SatPracticeResult,
  type SatScoreResult,
} from './types';

export function roundPct(n: number): number {
  return Math.round(n * 100) / 100;
}

export function computePracticeRaw(args: {
  rwM1: number;
  rwM2: number;
  mathM1: number;
  mathM2: number;
  rwRoute: AdaptiveRoute;
  mathRoute: AdaptiveRoute;
}): SatPracticeResult {
  const readingWritingCorrect = args.rwM1 + args.rwM2;
  const mathCorrect = args.mathM1 + args.mathM2;
  const totalCorrect = readingWritingCorrect + mathCorrect;
  const readingWritingAccuracy = roundPct(
    (readingWritingCorrect / RW_TOTAL_QUESTIONS) * 100
  );
  const mathAccuracy = roundPct((mathCorrect / MATH_TOTAL_QUESTIONS) * 100);
  const overallAccuracy = roundPct((totalCorrect / OVERALL_QUESTIONS) * 100);

  // Honest policy: do not invent Digital SAT scaled scores from raw counts.
  return {
    readingWritingCorrect,
    mathCorrect,
    totalCorrect,
    readingWritingAccuracy,
    mathAccuracy,
    overallAccuracy,
    readingWritingEstimate: null,
    mathEstimate: null,
    totalEstimate: null,
    estimationMethod: NO_ESTIMATE_METHOD,
    estimateAvailable: false,
    disclaimer: DISCLAIMER,
    rwRoute: args.rwRoute,
    mathRoute: args.mathRoute,
  };
}

export function isValidOfficialSection(score: number): boolean {
  if (!Number.isInteger(score)) return false;
  if (score < SECTION_MIN || score > SECTION_MAX) return false;
  return (score - SECTION_MIN) % SECTION_STEP === 0;
}

export function computeOfficialTotal(
  readingWriting: number,
  math: number
): SatOfficialResult {
  if (!isValidOfficialSection(readingWriting) || !isValidOfficialSection(math)) {
    throw new Error('Invalid official section scores');
  }
  const total = readingWriting + math;
  if (total < TOTAL_MIN || total > TOTAL_MAX) {
    throw new Error('Total out of SAT bounds');
  }
  return { readingWriting, math, total };
}

export function clampRangeToSectionBounds(
  min: number,
  max: number
): { minimum: number; maximum: number } {
  return {
    minimum: Math.max(SECTION_MIN, Math.min(SECTION_MAX, min)),
    maximum: Math.max(SECTION_MIN, Math.min(SECTION_MAX, max)),
  };
}

export function formatResultSummary(
  result: SatScoreResult,
  pageUrl: string
): string {
  const lines: string[] = ['SAT® Score Calculator — Omega Calculators'];
  if (result.mode === 'practice' && result.practice) {
    const p = result.practice;
    lines.push('Mode: Unofficial practice performance (not an official score)');
    lines.push(
      `Reading & Writing: ${p.readingWritingCorrect}/${RW_TOTAL_QUESTIONS} (${p.readingWritingAccuracy}%)`
    );
    lines.push(
      `Math: ${p.mathCorrect}/${MATH_TOTAL_QUESTIONS} (${p.mathAccuracy}%)`
    );
    lines.push(
      `Overall: ${p.totalCorrect}/${OVERALL_QUESTIONS} (${p.overallAccuracy}%)`
    );
    lines.push(
      p.estimateAvailable
        ? `Estimate method: ${p.estimationMethod}`
        : 'Scaled estimate: not available (no verified conversion table)'
    );
    lines.push(p.disclaimer);
  } else if (result.mode === 'official' && result.official) {
    const o = result.official;
    lines.push('Mode: Official section scores (exact total)');
    lines.push(`Reading and Writing: ${o.readingWriting} / 800`);
    lines.push(`Math: ${o.math} / 800`);
    lines.push(`Total SAT Score: ${o.total} / 1600`);
  }
  lines.push(pageUrl);
  return lines.join('\n');
}
