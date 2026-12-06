/**
 * Maximum bending stress σ = M c / I = M / S.
 *
 * Square side a: I = a⁴/12, c = a/2, S = a³/6, σ = 6M/a³
 * Rectangle b×h: I = b h³/12, c = h/2, S = b h²/6
 * Circle diameter d: I = π r⁴/4, c = r, S = π r³/4
 *
 * Omni FAQ: a=0.10 m, M=200 N·m → σ = 1.2 MPa
 *
 * Source: https://www.omnicalculator.com/construction/bending-stress
 */

import type { BendingStressResult, SectionShape } from './types';

export const SOURCE_NOTE =
  'σ_max = M c / I = M / S with centroidal Ix and extreme-fiber distance c for the selected solid section.';

export const DISCLAIMER =
  'Educational elastic bending-stress estimate for prismatic solid sections. Not a design code check.';

export function sectionProperties(input: {
  shape: SectionShape;
  sideM: number;
  widthM: number;
  heightM: number;
  diameterM: number;
}): { ixM4: number; cM: number; sxM3: number } {
  switch (input.shape) {
    case 'square': {
      const a = input.sideM;
      if (!(a > 0)) throw new Error('Side must be positive');
      const ixM4 = a ** 4 / 12;
      const cM = a / 2;
      return { ixM4, cM, sxM3: ixM4 / cM };
    }
    case 'rectangle': {
      const b = input.widthM;
      const h = input.heightM;
      if (!(b > 0) || !(h > 0)) throw new Error('Width and height must be positive');
      const ixM4 = (b * h ** 3) / 12;
      const cM = h / 2;
      return { ixM4, cM, sxM3: ixM4 / cM };
    }
    case 'circle': {
      const d = input.diameterM;
      if (!(d > 0)) throw new Error('Diameter must be positive');
      const r = d / 2;
      const ixM4 = (Math.PI * r ** 4) / 4;
      const cM = r;
      return { ixM4, cM, sxM3: ixM4 / cM };
    }
    default:
      throw new Error('Unsupported cross-section');
  }
}

export function calculateBendingStress(input: {
  shape: SectionShape;
  sideM: number;
  widthM: number;
  heightM: number;
  diameterM: number;
  momentNm: number;
}): BendingStressResult {
  if (!Number.isFinite(input.momentNm)) {
    throw new Error('Moment must be finite');
  }
  const { ixM4, cM, sxM3 } = sectionProperties(input);
  const sigmaPa = (Math.abs(input.momentNm) * cM) / ixM4;
  const sigmaMaxMPa = sigmaPa / 1e6;

  return {
    ixM4,
    cM,
    sxM3,
    sigmaMaxMPa: Math.round(sigmaMaxMPa * 1e6) / 1e6,
    interpretation: `σ_max = |M|/Sx ≈ ${sigmaMaxMPa.toFixed(4)} MPa.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
