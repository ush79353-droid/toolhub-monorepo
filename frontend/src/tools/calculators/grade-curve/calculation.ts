/**
 * Grade Curve Calculator — pure engine (no React / I/O).
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ClassStatistics,
  type CurveMethod,
  type GradeCurveResult,
  type RescaleOption,
  type StudentResult,
  type StudentRow,
} from './types';

export { DISCLAIMER, MODEL_NOTE };

export function validateMaximumGrade(value: number): boolean {
  return Number.isFinite(value) && value > 0;
}

export function parseGrade(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function validateStudentGrades(
  grades: readonly number[],
  highestPossible: number,
): string | null {
  if (grades.length === 0) return 'Enter at least one student grade.';
  for (const g of grades) {
    if (!Number.isFinite(g) || g < 0) return 'Grades must be numeric and ≥ 0.';
    if (g > highestPossible + 1e-9) {
      return `A grade exceeds the highest possible grade (${highestPossible}).`;
    }
  }
  return null;
}

export function calculateClassMean(grades: readonly number[]): number | null {
  if (grades.length === 0) return null;
  let sum = 0;
  for (const g of grades) {
    if (!Number.isFinite(g)) return null;
    sum += g;
  }
  return sum / grades.length;
}

export function calculatePopulationStandardDeviation(
  grades: readonly number[],
): number | null {
  const mean = calculateClassMean(grades);
  if (mean == null || grades.length === 0) return null;
  let sumSq = 0;
  for (const g of grades) sumSq += (g - mean) ** 2;
  return Math.sqrt(sumSq / grades.length);
}

export function calculateSampleStandardDeviation(
  grades: readonly number[],
): number | null {
  const mean = calculateClassMean(grades);
  if (mean == null || grades.length < 2) return null;
  let sumSq = 0;
  for (const g of grades) sumSq += (g - mean) ** 2;
  return Math.sqrt(sumSq / (grades.length - 1));
}

export function calculateLinearRescaling(
  oldGrade: number,
  oldMin: number,
  oldMax: number,
  newMin: number,
  newMax: number,
): number | null {
  if (
    !Number.isFinite(oldGrade) ||
    !Number.isFinite(oldMin) ||
    !Number.isFinite(oldMax) ||
    !Number.isFinite(newMin) ||
    !Number.isFinite(newMax)
  ) {
    return null;
  }
  if (Math.abs(oldMax - oldMin) < 1e-12) return null;
  return newMin + ((oldGrade - oldMin) / (oldMax - oldMin)) * (newMax - newMin);
}

export function calculateRatioScaling(
  oldGrade: number,
  referenceGrade: number,
  targetGrade: number,
): number | null {
  if (
    !Number.isFinite(oldGrade) ||
    !Number.isFinite(referenceGrade) ||
    !Number.isFinite(targetGrade) ||
    !(referenceGrade > 0)
  ) {
    return null;
  }
  return (oldGrade / referenceGrade) * targetGrade;
}

export function calculateBellCurve(
  oldGrade: number,
  originalMean: number,
  originalSd: number,
  targetMean: number,
  targetSd: number,
): number | null {
  if (
    !Number.isFinite(oldGrade) ||
    !Number.isFinite(originalMean) ||
    !Number.isFinite(originalSd) ||
    !Number.isFinite(targetMean) ||
    !Number.isFinite(targetSd) ||
    !(originalSd > 0) ||
    !(targetSd > 0)
  ) {
    return null;
  }
  return targetMean + ((oldGrade - originalMean) / originalSd) * targetSd;
}

export function calculateSquareRootCurve(
  oldGrade: number,
  maximumGrade: number,
): number | null {
  if (
    !Number.isFinite(oldGrade) ||
    !Number.isFinite(maximumGrade) ||
    oldGrade < 0 ||
    !(maximumGrade > 0)
  ) {
    return null;
  }
  return maximumGrade * Math.sqrt(oldGrade / maximumGrade);
}

export function calculateFixedPointAdjustment(
  oldGrade: number,
  bonusPoints: number,
): number | null {
  if (!Number.isFinite(oldGrade) || !Number.isFinite(bonusPoints)) return null;
  return oldGrade + bonusPoints;
}

/** Uniform shift so the new mean equals targetMean. */
export function calculateTargetMeanAdjustment(
  grades: readonly number[],
  targetMean: number,
): number[] | null {
  const mean = calculateClassMean(grades);
  if (mean == null || !Number.isFinite(targetMean)) return null;
  const delta = targetMean - mean;
  return grades.map((g) => g + delta);
}

export function calculateGradeDifferences(
  original: number,
  curved: number,
): number {
  return curved - original;
}

export function formatCurveResults(value: number): string {
  if (!Number.isFinite(value)) return '';
  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  return rounded.toFixed(2);
}

export function calculateClassStatistics(
  originals: readonly number[],
  curved: readonly number[],
): ClassStatistics | null {
  if (originals.length === 0 || originals.length !== curved.length) return null;
  const originalMean = calculateClassMean(originals);
  const curvedMean = calculateClassMean(curved);
  if (originalMean == null || curvedMean == null) return null;
  return {
    count: originals.length,
    originalMean,
    curvedMean,
    originalHigh: Math.max(...originals),
    curvedHigh: Math.max(...curved),
    originalLow: Math.min(...originals),
    curvedLow: Math.min(...curved),
    originalPopulationSd: calculatePopulationStandardDeviation(originals),
    originalSampleSd: calculateSampleStandardDeviation(originals),
  };
}

function exceedNote(curved: number, max: number): string | null {
  if (curved > max + 1e-9) {
    return `Exceeds highest possible grade ${formatCurveResults(max)} (not silently clamped).`;
  }
  return null;
}

function applyMethodCore(
  method: CurveMethod,
  rescale: RescaleOption,
  grades: readonly number[],
  highestPossible: number,
  newMin: number,
  bonusPoints: number,
  targetMean: number,
  targetSd: number,
): { curved: number[]; warnings: string[]; explanation: string } | null {
  const warnings: string[] = [];
  const n = grades.length;
  const oldMin = Math.min(...grades);
  const oldMax = Math.max(...grades);
  const mean = calculateClassMean(grades);
  if (mean == null) return null;

  if (method === 'linear') {
    if (rescale === 'fixed') {
      const curved = grades.map((g) => {
        const v = calculateFixedPointAdjustment(g, bonusPoints);
        return v ?? Number.NaN;
      });
      if (curved.some((v) => !Number.isFinite(v))) return null;
      return {
        curved,
        warnings,
        explanation: `Linear path with fixed points: each grade + ${bonusPoints}.`,
      };
    }
    if (rescale === 'target-mean') {
      const shifted = calculateTargetMeanAdjustment(grades, targetMean);
      if (!shifted) return null;
      // Then linear-map the shifted set into [newMin, highestPossible] if spread exists
      const sMin = Math.min(...shifted);
      const sMax = Math.max(...shifted);
      if (Math.abs(sMax - sMin) < 1e-12) {
        warnings.push(
          'All grades identical after mean shift; linear span undefined — returning shifted values.',
        );
        return {
          curved: shifted,
          warnings,
          explanation: `Shifted by ${formatCurveResults(targetMean - mean)} to target mean ${targetMean}.`,
        };
      }
      const curved = shifted.map(
        (g) =>
          calculateLinearRescaling(
            g,
            sMin,
            sMax,
            newMin,
            highestPossible,
          ) ?? Number.NaN,
      );
      if (curved.some((v) => !Number.isFinite(v))) return null;
      return {
        curved,
        warnings,
        explanation: `Shifted toward mean ${targetMean}, then linearly mapped to [${newMin}, ${highestPossible}].`,
      };
    }
    // highest
    if (Math.abs(oldMax - oldMin) < 1e-12) {
      warnings.push(
        'All original grades are identical — linear rescaling is undefined (division by zero). Mapped each score to the highest possible grade.',
      );
      return {
        curved: grades.map(() => highestPossible),
        warnings,
        explanation: 'Identical scores: assigned highest possible grade.',
      };
    }
    const curved = grades.map(
      (g) =>
        calculateLinearRescaling(
          g,
          oldMin,
          oldMax,
          newMin,
          highestPossible,
        ) ?? Number.NaN,
    );
    if (curved.some((v) => !Number.isFinite(v))) return null;
    return {
      curved,
      warnings,
      explanation: `Linear map from [${formatCurveResults(oldMin)}, ${formatCurveResults(oldMax)}] → [${newMin}, ${highestPossible}].`,
    };
  }

  if (method === 'ratios') {
    if (rescale === 'fixed') {
      const curved = grades.map((g) => {
        const v = calculateFixedPointAdjustment(g, bonusPoints);
        return v ?? Number.NaN;
      });
      if (curved.some((v) => !Number.isFinite(v))) return null;
      return {
        curved,
        warnings,
        explanation: `Ratio method with fixed add: each grade + ${bonusPoints}.`,
      };
    }
    if (rescale === 'target-mean') {
      if (!(mean > 0)) {
        warnings.push('Cannot scale to a target mean when original mean is 0.');
        return null;
      }
      const factor = targetMean / mean;
      const curved = grades.map((g) => g * factor);
      return {
        curved,
        warnings,
        explanation: `Proportional scale by ${formatCurveResults(factor)} so mean → ${targetMean}.`,
      };
    }
    // highest
    if (!(oldMax > 0)) {
      warnings.push('Cannot use ratio scaling with a zero reference (highest) grade.');
      return null;
    }
    const curved = grades.map(
      (g) =>
        calculateRatioScaling(g, oldMax, highestPossible) ?? Number.NaN,
    );
    if (curved.some((v) => !Number.isFinite(v))) return null;
    return {
      curved,
      warnings,
      explanation: `Ratio: (grade / ${formatCurveResults(oldMax)}) × ${highestPossible}.`,
    };
  }

  if (method === 'bell') {
    const popSd = calculatePopulationStandardDeviation(grades);
    if (rescale === 'fixed') {
      const curved = grades.map((g) => {
        const v = calculateFixedPointAdjustment(g, bonusPoints);
        return v ?? Number.NaN;
      });
      if (curved.some((v) => !Number.isFinite(v))) return null;
      return {
        curved,
        warnings,
        explanation: `Bell path with fixed points: each grade + ${bonusPoints}.`,
      };
    }
    let tMean = targetMean;
    let tSd = targetSd;
    if (rescale === 'highest') {
      // Map so original max → highestPossible while preserving z-structure using target SD
      tMean = targetMean;
      tSd = targetSd;
    }
    if (popSd == null || !(popSd > 0)) {
      warnings.push(
        'Population SD is zero (identical grades) — bell-curve z-scores are undefined.',
      );
      if (rescale === 'target-mean' || rescale === 'highest') {
        const shifted = calculateTargetMeanAdjustment(grades, tMean);
        if (!shifted) return null;
        warnings.push('Fell back to a uniform mean shift.');
        return {
          curved: shifted,
          warnings,
          explanation: `Identical grades: shifted mean to ${tMean}.`,
        };
      }
      return null;
    }
    const curved = grades.map(
      (g) => calculateBellCurve(g, mean, popSd, tMean, tSd) ?? Number.NaN,
    );
    if (curved.some((v) => !Number.isFinite(v))) return null;
    if (rescale === 'highest') {
      const curvedMax = Math.max(...curved);
      if (curvedMax > 0 && Math.abs(curvedMax - highestPossible) > 1e-9) {
        // Optionally note; do not silently rescale unless we want highest mapping
        warnings.push(
          `Bell output high is ${formatCurveResults(curvedMax)}; highest possible is ${highestPossible} (not silently remapped).`,
        );
      }
    }
    return {
      curved,
      warnings,
      explanation: `Bell: targetMean ${tMean} + z × targetSD ${tSd} (population σ = ${formatCurveResults(popSd)}).`,
    };
  }

  // sqrt
  if (method === 'sqrt') {
    let curved = grades.map(
      (g) => calculateSquareRootCurve(g, highestPossible) ?? Number.NaN,
    );
    if (curved.some((v) => !Number.isFinite(v))) return null;
    if (rescale === 'fixed') {
      curved = curved.map((g) => g + bonusPoints);
      return {
        curved,
        warnings,
        explanation: `Square-root curve then + ${bonusPoints}.`,
      };
    }
    if (rescale === 'target-mean') {
      const cMean = calculateClassMean(curved);
      if (cMean == null || !(cMean > 0)) return null;
      const factor = targetMean / cMean;
      curved = curved.map((g) => g * factor);
      return {
        curved,
        warnings,
        explanation: `Square-root curve, then proportional scale to mean ${targetMean}.`,
      };
    }
    return {
      curved,
      warnings,
      explanation: `Square root: Max × √(grade/Max) with Max = ${highestPossible}.`,
    };
  }

  return null;
}

export function buildGradeCurveResult(args: {
  method: CurveMethod;
  rescale: RescaleOption;
  highestPossible: number;
  newMin: number;
  bonusPoints: number;
  targetMean: number;
  targetSd: number;
  students: readonly StudentRow[];
}): GradeCurveResult | null {
  const {
    method,
    rescale,
    highestPossible,
    newMin,
    bonusPoints,
    targetMean,
    targetSd,
    students,
  } = args;

  if (!validateMaximumGrade(highestPossible)) return null;

  const parsed: { id: string; index: number; grade: number }[] = [];
  students.forEach((s, index) => {
    const g = parseGrade(s.grade);
    if (g == null) return;
    parsed.push({ id: s.id, index: index + 1, grade: g });
  });
  if (parsed.length === 0) return null;

  const grades = parsed.map((p) => p.grade);
  const invalid = validateStudentGrades(grades, highestPossible);
  // Still allow calculation if over max? Brief says must not exceed - validation catches in evaluate

  const core = applyMethodCore(
    method,
    rescale,
    grades,
    highestPossible,
    newMin,
    bonusPoints,
    targetMean,
    targetSd,
  );
  if (!core) return null;

  const warnings = [...core.warnings];
  if (invalid) warnings.push(invalid);

  const studentResults: StudentResult[] = parsed.map((p, i) => {
    const curved = core.curved[i]!;
    return {
      id: p.id,
      index: p.index,
      original: p.grade,
      curved,
      difference: calculateGradeDifferences(p.grade, curved),
      note: exceedNote(curved, highestPossible),
    };
  });

  for (const s of studentResults) {
    if (s.note) warnings.push(`Student ${s.index}: ${s.note}`);
  }

  const stats = calculateClassStatistics(
    grades,
    studentResults.map((s) => s.curved),
  );
  if (!stats) return null;

  return {
    method,
    rescale,
    highestPossible,
    students: studentResults,
    stats,
    warnings: [...new Set(warnings)],
    summaryText: `Curved mean ${formatCurveResults(stats.curvedMean)} (was ${formatCurveResults(stats.originalMean)}); n=${stats.count}; method ${method}`,
    explanation: core.explanation,
  };
}

export function formatResultSummary(
  result: GradeCurveResult,
  pageUrl: string,
): string {
  const lines = [
    result.summaryText,
    result.explanation,
    ...result.students.map(
      (s) =>
        `Student ${s.index}: ${formatCurveResults(s.original)} → ${formatCurveResults(s.curved)} (${s.difference >= 0 ? '+' : ''}${formatCurveResults(s.difference)})`,
    ),
    pageUrl,
  ];
  return lines.join('\n');
}
