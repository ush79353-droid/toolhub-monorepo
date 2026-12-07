/**
 * Elevation grade (Omni Elevation Grade Calculator).
 * grade = rise/run
 * percent = 100 × grade
 * angle° = atan(grade) × 180/π
 * ratio ≈ 1 in (run/rise)
 * Source: https://www.omnicalculator.com/construction/elevation-grade
 * Defaults: rise=1 m, run=20 m → grade=0.05, 5%, ≈2.8624°
 */

import type { ElevationGradeResult } from './types';

export const SOURCE_NOTE =
  'Omni elevation grade: grade=rise/run; % =100×grade; angle=atan(grade).';

export const DISCLAIMER =
  'Educational slope estimate. Not a survey or civil design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function formatRatio(rise: number, run: number): string {
  if (!(rise > 0)) return 'flat';
  const n = run / rise;
  const rounded = Math.abs(n - Math.round(n)) < 1e-6 ? Math.round(n) : round(n, 4);
  return `1 in ${rounded}`;
}

export function calculateElevationGradeFromRiseRun(
  riseM: number,
  runM: number,
): ElevationGradeResult {
  if (!(runM > 0)) throw new Error('Run must be positive.');
  if (riseM < 0) throw new Error('Rise must be non-negative.');
  const grade = riseM / runM;
  const gradePercent = 100 * grade;
  const angleDeg = (Math.atan(grade) * 180) / Math.PI;
  return {
    riseM: round(riseM, 6),
    runM: round(runM, 6),
    grade: round(grade, 6),
    gradePercent: round(gradePercent, 6),
    angleDeg: round(angleDeg, 4),
    ratioText: formatRatio(riseM, runM),
    interpretation: `${round(gradePercent, 4)}% grade (${formatRatio(riseM, runM)}).`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function calculateElevationGradeFromGradeRun(
  grade: number,
  runM: number,
): ElevationGradeResult {
  if (!(runM > 0)) throw new Error('Run must be positive.');
  if (grade < 0) throw new Error('Grade must be non-negative.');
  return calculateElevationGradeFromRiseRun(grade * runM, runM);
}

export function calculateElevationGradeFromPercentRun(
  gradePercent: number,
  runM: number,
): ElevationGradeResult {
  return calculateElevationGradeFromGradeRun(gradePercent / 100, runM);
}

export function calculateElevationGradeFromAngleRun(
  angleDeg: number,
  runM: number,
): ElevationGradeResult {
  if (!(angleDeg >= 0) || !(angleDeg < 90)) {
    throw new Error('Angle must be in [0°, 90°).');
  }
  const grade = Math.tan((angleDeg * Math.PI) / 180);
  return calculateElevationGradeFromGradeRun(grade, runM);
}
