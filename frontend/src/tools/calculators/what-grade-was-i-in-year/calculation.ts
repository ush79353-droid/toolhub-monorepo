/**
 * What Grade Was I in Year — pure school-year progression engine.
 */

import type {
  GradeId,
  WhatGradeWasIInYearResult,
} from './types';
import {
  DISCLAIMER,
  MODEL_NOTE,
  getGradeOption,
  hsClassificationForIndex,
  labelForIndex,
} from './types';

export function yearsElapsed(
  schoolYearBeginning: number,
  yearOfInterest: number
): number {
  return yearOfInterest - schoolYearBeginning;
}

export function calculateWhatGradeWasIInYear(args: {
  startingGradeId: GradeId;
  schoolYearBeginning: number;
  yearOfInterest: number;
}): WhatGradeWasIInYearResult {
  const start = getGradeOption(args.startingGradeId);
  const elapsed = yearsElapsed(
    args.schoolYearBeginning,
    args.yearOfInterest
  );
  const gradeIndex = start.index + elapsed;

  if (elapsed < 0) {
    const yearsUntil = Math.abs(elapsed);
    return {
      startingGradeId: args.startingGradeId,
      startingGradeLabel: start.label,
      schoolYearBeginning: args.schoolYearBeginning,
      yearOfInterest: args.yearOfInterest,
      yearsElapsed: elapsed,
      gradeIndex,
      status: 'not_started',
      gradeLabel: 'Not yet started school',
      hsClassification: null,
      primaryLabel: 'Not yet started school',
      detailLines: [
        `${yearsUntil} year${yearsUntil === 1 ? '' : 's'} until ${start.label} in ${args.schoolYearBeginning}.`,
        `Starting grade: ${start.label} (${args.schoolYearBeginning}).`,
        `Year of interest: ${args.yearOfInterest}.`,
      ],
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  if (gradeIndex > 12) {
    const yearsBeyond = gradeIndex - 12;
    const yearsSinceStart = elapsed;
    return {
      startingGradeId: args.startingGradeId,
      startingGradeLabel: start.label,
      schoolYearBeginning: args.schoolYearBeginning,
      yearOfInterest: args.yearOfInterest,
      yearsElapsed: elapsed,
      gradeIndex,
      status: 'completed',
      gradeLabel: 'Completed 12th Grade',
      hsClassification: null,
      primaryLabel: 'Completed 12th Grade',
      detailLines: [
        `Approximately ${yearsSinceStart} year${yearsSinceStart === 1 ? '' : 's'} since starting ${start.label}.`,
        `About ${yearsBeyond} year${yearsBeyond === 1 ? '' : 's'} beyond 12th Grade (not a standard US high school grade).`,
        `Starting grade: ${start.label} (${args.schoolYearBeginning}).`,
        `Year of interest: ${args.yearOfInterest}.`,
      ],
      modelNote: MODEL_NOTE,
      disclaimer: DISCLAIMER,
    };
  }

  const gradeLabel = labelForIndex(gradeIndex);
  const hs = hsClassificationForIndex(gradeIndex);
  const primaryLabel = hs ? `${gradeLabel} (${hs})` : gradeLabel;

  return {
    startingGradeId: args.startingGradeId,
    startingGradeLabel: start.label,
    schoolYearBeginning: args.schoolYearBeginning,
    yearOfInterest: args.yearOfInterest,
    yearsElapsed: elapsed,
    gradeIndex,
    status: 'in_grade',
    gradeLabel,
    hsClassification: hs,
    primaryLabel,
    detailLines: [
      `You were in ${primaryLabel} in ${args.yearOfInterest}.`,
      `Years elapsed: ${elapsed}.`,
      `Starting grade: ${start.label} (${args.schoolYearBeginning}).`,
    ],
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: WhatGradeWasIInYearResult,
  pageUrl: string
): string {
  return [
    'What Grade Was I in Year Calculator — Omega Calculators',
    '',
    `Starting grade: ${result.startingGradeLabel}`,
    `School year beginning: ${result.schoolYearBeginning}`,
    `Year of interest: ${result.yearOfInterest}`,
    `Result: ${result.primaryLabel}`,
    ...result.detailLines,
    '',
    result.modelNote,
    result.disclaimer,
    '',
    pageUrl,
  ].join('\n');
}

/**
 * Typical US HS “class of G” in fall schoolYear.
 * Senior year starts in G−1 (graduate spring G); freshman starts in G−4.
 */
export function classOfGradeInYear(
  graduationYear: number,
  schoolYear: number
): { gradeIndex: number; label: string } | null {
  const gradeIndex = schoolYear - graduationYear + 13;
  if (gradeIndex < 9 || gradeIndex > 12) return null;
  return {
    gradeIndex,
    label: labelForIndex(gradeIndex),
  };
}
