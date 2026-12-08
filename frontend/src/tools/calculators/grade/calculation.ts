/**
 * Grade Calculator — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  LETTER_GRADES,
  MODEL_NOTE,
  type AssessmentBreakdown,
  type AssessmentRow,
  type GradeMode,
  type GradePointRow,
  type GradeResult,
  type LetterBandRow,
  type LetterGrade,
  type TargetStatus,
  type WeightStatus,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function isLetterGrade(value: string): value is LetterGrade {
  return (LETTER_GRADES as readonly string[]).includes(value);
}

export function calculatePercentage(
  obtained: number,
  possible: number,
): number | null {
  if (
    !Number.isFinite(obtained) ||
    !Number.isFinite(possible) ||
    obtained < 0 ||
    !(possible > 0)
  ) {
    return null;
  }
  return (obtained / possible) * 100;
}

export function calculateWeightedGrade(
  rows: readonly { obtained: number; possible: number; weight: number }[],
): number | null {
  if (rows.length === 0) return null;
  let sum = 0;
  for (const row of rows) {
    if (
      !Number.isFinite(row.obtained) ||
      !Number.isFinite(row.possible) ||
      !Number.isFinite(row.weight) ||
      row.obtained < 0 ||
      !(row.possible > 0) ||
      row.weight < 0
    ) {
      return null;
    }
    sum += (row.obtained / row.possible) * row.weight;
  }
  return sum;
}

export function validateGradingScale(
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
  // Sorted descending mins should be unique
  const mins = parsed.map((p) => p.min).sort((a, b) => b - a);
  for (let i = 1; i < mins.length; i++) {
    if (Math.abs(mins[i]! - mins[i - 1]!) < 1e-9) {
      return 'Overlapping or identical percentage boundaries.';
    }
  }
  return null;
}

export function validateAssessmentWeights(
  totalWeight: number,
): WeightStatus {
  if (!Number.isFinite(totalWeight)) return 'n/a';
  if (Math.abs(totalWeight - 100) < 1e-9) return 'complete';
  if (totalWeight > 100) return 'over';
  return 'provisional';
}

export function calculateLetterGrade(
  percent: number,
  bands: readonly LetterBandRow[],
): LetterGrade | null {
  if (!Number.isFinite(percent)) return null;
  if (validateGradingScale(bands)) return null;
  const parsed = bands
    .map((b) => ({
      letter: b.letter,
      min: Number(b.minPercent.trim()),
    }))
    .filter((b) => isLetterGrade(b.letter) && Number.isFinite(b.min))
    .sort((a, b) => b.min - a.min);
  for (const band of parsed) {
    if (percent >= band.min) return band.letter as LetterGrade;
  }
  return 'F';
}

export function parseGradePointMap(
  rows: readonly GradePointRow[],
): Record<LetterGrade, number> | null {
  const map = {} as Record<LetterGrade, number>;
  const seen = new Set<string>();
  for (const row of rows) {
    if (!isLetterGrade(row.letter)) return null;
    if (seen.has(row.letter)) return null;
    seen.add(row.letter);
    const n = Number(row.points.trim());
    if (!Number.isFinite(n) || n < 0) return null;
    map[row.letter] = n;
  }
  for (const letter of LETTER_GRADES) {
    if (!(letter in map)) return null;
  }
  return map;
}

export function calculateGradePoints(
  letter: LetterGrade,
  rows: readonly GradePointRow[],
): number | null {
  const map = parseGradePointMap(rows);
  return map ? map[letter] : null;
}

export function calculateTargetGrade(
  currentGrade: number,
  completedWeightPercent: number,
  targetGrade: number,
  remainingWeightPercent: number,
): number | null {
  if (
    !Number.isFinite(currentGrade) ||
    !Number.isFinite(completedWeightPercent) ||
    !Number.isFinite(targetGrade) ||
    !Number.isFinite(remainingWeightPercent) ||
    currentGrade < 0 ||
    completedWeightPercent < 0 ||
    targetGrade < 0 ||
    remainingWeightPercent < 0
  ) {
    return null;
  }
  if (!(remainingWeightPercent > 0)) return null;
  const completed = completedWeightPercent / 100;
  const remaining = remainingWeightPercent / 100;
  return (targetGrade - currentGrade * completed) / remaining;
}

export function resolveTargetStatus(required: number): TargetStatus {
  if (!Number.isFinite(required)) return 'n/a';
  if (required > 100) return 'unachievable';
  if (required < 0) return 'already-secured';
  return 'achievable';
}

export function calculateTotalObtainedMarks(
  rows: readonly { obtained: number }[],
): number {
  return rows.reduce((s, r) => s + r.obtained, 0);
}

export function calculateTotalPossibleMarks(
  rows: readonly { possible: number }[],
): number {
  return rows.reduce((s, r) => s + r.possible, 0);
}

export function formatGradeResult(value: number): string {
  if (!Number.isFinite(value)) return '';
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2);
}

export function parseNumber(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function buildAssessmentBreakdown(
  assessments: readonly AssessmentRow[],
  allowBonus: boolean,
): AssessmentBreakdown[] {
  const out: AssessmentBreakdown[] = [];
  for (const a of assessments) {
    if (
      !a.obtained.trim() &&
      !a.possible.trim() &&
      !a.weight.trim() &&
      !a.name.trim()
    ) {
      continue;
    }
    const obtained = parseNumber(a.obtained);
    const possible = parseNumber(a.possible);
    const weight = parseNumber(a.weight);
    if (obtained == null || possible == null || weight == null) continue;
    if (obtained < 0 || !(possible > 0) || weight < 0) continue;
    if (!allowBonus && obtained > possible) continue;
    const percent = (obtained / possible) * 100;
    out.push({
      id: a.id,
      name: a.name.trim() || 'Assessment',
      percent,
      weight,
      contribution: (obtained / possible) * weight,
    });
  }
  return out;
}

function weightNote(status: WeightStatus, total: number): string | null {
  if (status === 'complete') return null;
  if (status === 'provisional') {
    return `Completed weight is ${formatGradeResult(total)}% (not 100%). Result is provisional — weights are not silently renormalized.`;
  }
  if (status === 'over') {
    return `Weights total ${formatGradeResult(total)}% (over 100%). Result is the raw weighted sum — not silently renormalized.`;
  }
  return null;
}

export function buildGradeResult(args: {
  mode: GradeMode;
  obtained: number | null;
  possible: number | null;
  percentInput: number | null;
  letterInput: string;
  useLetterForPoints: boolean;
  allowBonus: boolean;
  assessments: readonly AssessmentRow[];
  letterBands: readonly LetterBandRow[];
  gradePoints: readonly GradePointRow[];
  currentGrade: number | null;
  completedWeight: number | null;
  targetGrade: number | null;
  remainingWeight: number | null;
}): GradeResult | null {
  const gpMap = parseGradePointMap(args.gradePoints);
  const scaleMax = gpMap
    ? Math.max(...Object.values(gpMap), 4)
    : 4;

  if (args.mode === 'percentage' || args.mode === 'points') {
    if (args.obtained == null || args.possible == null) return null;
    if (!args.allowBonus && args.obtained > args.possible) return null;
    const percentage = calculatePercentage(args.obtained, args.possible);
    if (percentage == null || !Number.isFinite(percentage)) return null;
    const letter = calculateLetterGrade(percentage, args.letterBands);
    const points =
      letter && gpMap ? calculateGradePoints(letter, args.gradePoints) : null;
    return {
      mode: args.mode,
      primaryLabel:
        args.mode === 'points' ? 'Points-based grade' : 'Percentage grade',
      percentage,
      letterGrade: letter,
      gradePoints: points,
      scaleMax,
      totalObtained: args.obtained,
      totalPossible: args.possible,
      assessmentCount: 0,
      totalWeight: 0,
      weightStatus: 'n/a',
      weightNote: null,
      requiredScore: null,
      targetStatus: 'n/a',
      breakdown: [],
      summaryText: `Grade ${formatGradeResult(percentage)}%${letter ? ` (${letter})` : ''}`,
      explanation: `${args.obtained} / ${args.possible} × 100 = ${formatGradeResult(percentage)}%.`,
    };
  }

  if (args.mode === 'weighted') {
    const breakdown = buildAssessmentBreakdown(
      args.assessments,
      args.allowBonus,
    );
    if (breakdown.length === 0) return null;
    const totalWeight = breakdown.reduce((s, b) => s + b.weight, 0);
    const percentage = breakdown.reduce((s, b) => s + b.contribution, 0);
    if (!Number.isFinite(percentage)) return null;
    const status = validateAssessmentWeights(totalWeight);
    const letter = calculateLetterGrade(percentage, args.letterBands);
    const points =
      letter && gpMap ? calculateGradePoints(letter, args.gradePoints) : null;
    const totalObtained = calculateTotalObtainedMarks(
      breakdown.map((b) => {
        const row = args.assessments.find((a) => a.id === b.id);
        return { obtained: parseNumber(row?.obtained ?? '') ?? 0 };
      }),
    );
    const totalPossible = calculateTotalPossibleMarks(
      breakdown.map((b) => {
        const row = args.assessments.find((a) => a.id === b.id);
        return { possible: parseNumber(row?.possible ?? '') ?? 0 };
      }),
    );
    return {
      mode: args.mode,
      primaryLabel: 'Weighted grade',
      percentage,
      letterGrade: letter,
      gradePoints: points,
      scaleMax,
      totalObtained,
      totalPossible,
      assessmentCount: breakdown.length,
      totalWeight,
      weightStatus: status,
      weightNote: weightNote(status, totalWeight),
      requiredScore: null,
      targetStatus: 'n/a',
      breakdown,
      summaryText: `Weighted grade ${formatGradeResult(percentage)}%${letter ? ` (${letter})` : ''}`,
      explanation:
        weightNote(status, totalWeight) ??
        `Σ((score/max)×weight) = ${formatGradeResult(percentage)}%.`,
    };
  }

  if (args.mode === 'letter') {
    if (args.percentInput == null) return null;
    const letter = calculateLetterGrade(args.percentInput, args.letterBands);
    if (!letter) return null;
    const points = calculateGradePoints(letter, args.gradePoints);
    return {
      mode: args.mode,
      primaryLabel: 'Letter grade',
      percentage: args.percentInput,
      letterGrade: letter,
      gradePoints: points,
      scaleMax,
      totalObtained: null,
      totalPossible: null,
      assessmentCount: 0,
      totalWeight: 0,
      weightStatus: 'n/a',
      weightNote: null,
      requiredScore: null,
      targetStatus: 'n/a',
      breakdown: [],
      summaryText: `${formatGradeResult(args.percentInput)}% → ${letter}`,
      explanation: `Illustrative band mapping converts ${formatGradeResult(args.percentInput)}% to ${letter}.`,
    };
  }

  if (args.mode === 'grade-points') {
    let letter: LetterGrade | null = null;
    let percentage: number | null = null;
    if (args.useLetterForPoints) {
      if (!isLetterGrade(args.letterInput.trim())) return null;
      letter = args.letterInput.trim() as LetterGrade;
    } else {
      if (args.percentInput == null) return null;
      percentage = args.percentInput;
      letter = calculateLetterGrade(args.percentInput, args.letterBands);
      if (!letter) return null;
    }
    const points = calculateGradePoints(letter, args.gradePoints);
    if (points == null) return null;
    return {
      mode: args.mode,
      primaryLabel: 'Grade points',
      percentage,
      letterGrade: letter,
      gradePoints: points,
      scaleMax,
      totalObtained: null,
      totalPossible: null,
      assessmentCount: 0,
      totalWeight: 0,
      weightStatus: 'n/a',
      weightNote: null,
      requiredScore: null,
      targetStatus: 'n/a',
      breakdown: [],
      summaryText: `${letter} → ${formatGradeResult(points)} / ${formatGradeResult(scaleMax)}`,
      explanation: `Grade points for ${letter} = ${formatGradeResult(points)} on an illustrative ${formatGradeResult(scaleMax)} scale.`,
    };
  }

  // target
  if (
    args.currentGrade == null ||
    args.completedWeight == null ||
    args.targetGrade == null ||
    args.remainingWeight == null
  ) {
    return null;
  }
  const required = calculateTargetGrade(
    args.currentGrade,
    args.completedWeight,
    args.targetGrade,
    args.remainingWeight,
  );
  if (required == null || !Number.isFinite(required)) return null;
  const status = resolveTargetStatus(required);
  let explanation: string;
  if (status === 'unachievable') {
    explanation = `Required score ${formatGradeResult(required)}% exceeds 100%. Target is not achievable under a normal maximum.`;
  } else if (status === 'already-secured') {
    explanation = `Required score ${formatGradeResult(required)}% is below 0%. Target is already secured by completed work.`;
  } else {
    explanation = `Required = (T − C×completed) / remaining = ${formatGradeResult(required)}%.`;
  }
  return {
    mode: args.mode,
    primaryLabel: 'Required remaining score',
    percentage: null,
    letterGrade: null,
    gradePoints: null,
    scaleMax,
    totalObtained: null,
    totalPossible: null,
    assessmentCount: 0,
    totalWeight: args.completedWeight + args.remainingWeight,
    weightStatus: 'n/a',
    weightNote: null,
    requiredScore: required,
    targetStatus: status,
    breakdown: [],
    summaryText: `Required ${formatGradeResult(required)}% (${status})`,
    explanation,
  };
}

export function formatResultSummary(
  result: GradeResult,
  pageUrl: string,
): string {
  return [result.summaryText, result.explanation, pageUrl].join('\n');
}
