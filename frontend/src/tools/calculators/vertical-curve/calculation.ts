/**
 * Symmetric parabolic vertical curve (Omni construction/vertical-curve).
 * Grades as decimals (percent/100). x from BVC.
 * Ex = EBVC + g1·x + (g2−g1)·x²/(2L)
 * EPVI = EBVC + g1·(L/2); EEVC = EBVC + ((g1+g2)/2)·L
 * Source: https://www.omnicalculator.com/construction/vertical-curve
 */

export const SOURCE_NOTE =
  'Omni vertical curve: Ex=EBVC+g1x+(g2−g1)x²/(2L); grades as decimals.';

export const DISCLAIMER =
  'Educational symmetric parabolic vertical curve. Confirm with roadway design standards.';

export interface VerticalCurveResult {
  elevationBvcM: number;
  g1: number;
  g2: number;
  lengthM: number;
  elevationPviM: number;
  elevationEvcM: number;
  elevationAtXM: number | null;
  xM: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

/** percent → decimal grade */
export function gradeFromPercent(percent: number): number {
  return percent / 100;
}

export function elevationAt(
  elevationBvcM: number,
  g1: number,
  g2: number,
  lengthM: number,
  xM: number,
): number {
  return (
    elevationBvcM +
    g1 * xM +
    ((g2 - g1) * xM * xM) / (2 * lengthM)
  );
}

export function calculateVerticalCurve(input: {
  elevationBvcM: number;
  g1Percent: number;
  g2Percent: number;
  lengthM: number;
  xM?: number | null;
}): VerticalCurveResult {
  const { elevationBvcM, g1Percent, g2Percent, lengthM } = input;
  if (!(lengthM > 0)) throw new Error('Curve length must be positive.');
  const g1 = gradeFromPercent(g1Percent);
  const g2 = gradeFromPercent(g2Percent);
  const elevationPviM = elevationBvcM + g1 * (lengthM / 2);
  const elevationEvcM = elevationBvcM + ((g1 + g2) / 2) * lengthM;

  let elevationAtXM: number | null = null;
  let xM: number | null = null;
  if (input.xM != null && Number.isFinite(input.xM)) {
    if (input.xM < 0 || input.xM > lengthM) {
      throw new Error('Station x must be between 0 and L.');
    }
    xM = input.xM;
    elevationAtXM = elevationAt(elevationBvcM, g1, g2, lengthM, xM);
  }

  return {
    elevationBvcM: round(elevationBvcM, 6),
    g1: round(g1, 8),
    g2: round(g2, 8),
    lengthM: round(lengthM, 6),
    elevationPviM: round(elevationPviM, 6),
    elevationEvcM: round(elevationEvcM, 6),
    elevationAtXM:
      elevationAtXM === null ? null : round(elevationAtXM, 6),
    xM: xM === null ? null : round(xM, 6),
    interpretation: `PVI ${round(elevationPviM, 3)} m · EVC ${round(elevationEvcM, 3)} m.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
