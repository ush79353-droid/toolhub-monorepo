/**
 * Maximum beam deflection (Omni / Euler–Bernoulli closed forms).
 *
 * Simply supported:
 *   midspan point:     PL³/(48EI)
 *   off-center point:  P b (L²−b²)^{3/2} / (9√3 L EI), b=min(a,L−a)
 *   uniform:           5wL⁴/(384EI)
 *   triangular:        wL⁴/(120EI)   (Omni table)
 *   end moment:        ML²/(9√3 EI)
 *
 * Cantilever:
 *   end point:         PL³/(3EI)
 *   uniform:           wL⁴/(8EI)
 *   end moment:        ML²/(2EI)
 *
 * Inputs converted to SI (N, m, Pa, m⁴). EI may be supplied directly (N·m²).
 *
 * Omni sample: P=400 N, L=1.5 m, E=6.8e9 Pa, I=1.6e-6 m⁴ → δ≈2.585 mm
 *
 * Source: https://www.omnicalculator.com/construction/beam-deflection
 */

import type {
  BeamDeflectionResult,
  CantileverLoad,
  SimplyLoad,
  SupportType,
} from './types';

export const SOURCE_NOTE =
  'Euler–Bernoulli closed forms as tabulated by Omni Calculator for simply-supported and cantilever beams.';

export const DISCLAIMER =
  'Educational elastic estimate for prismatic beams and simple load cases. Not a substitute for structural design.';

export function resolveEI(ePa: number | null, iM4: number | null, eiNm2: number | null): number {
  if (eiNm2 !== null && eiNm2 > 0) {
    if ((ePa !== null && ePa > 0) || (iM4 !== null && iM4 > 0)) {
      // Prefer explicit EI when provided to avoid double-counting E×I.
      return eiNm2;
    }
    return eiNm2;
  }
  if (ePa !== null && ePa > 0 && iM4 !== null && iM4 > 0) {
    return ePa * iM4;
  }
  throw new Error('Enter E and Ix, or flexural rigidity EI');
}

export function simplySupportedDeltaM(input: {
  load: SimplyLoad;
  L: number;
  P: number;
  a: number;
  w: number;
  M: number;
  EI: number;
}): number {
  const { load, L, P, a, w, M, EI } = input;
  if (!(L > 0) || !(EI > 0)) throw new Error('Span and EI must be positive');
  switch (load) {
    case 'midspan':
      if (!(P > 0)) throw new Error('Point load must be positive');
      return (P * L ** 3) / (48 * EI);
    case 'off-center': {
      if (!(P > 0)) throw new Error('Point load must be positive');
      if (!(a > 0) || !(a < L)) throw new Error('Load distance must be between 0 and L');
      const b = Math.min(a, L - a);
      return (
        (P * b * (L * L - b * b) ** 1.5) / (9 * Math.sqrt(3) * L * EI)
      );
    }
    case 'uniform':
      if (!(w > 0)) throw new Error('Distributed load must be positive');
      return (5 * w * L ** 4) / (384 * EI);
    case 'triangular':
      if (!(w > 0)) throw new Error('Distributed load must be positive');
      return (w * L ** 4) / (120 * EI);
    case 'moment':
      if (!(M > 0)) throw new Error('Moment must be positive');
      return (M * L * L) / (9 * Math.sqrt(3) * EI);
    default:
      throw new Error('Unsupported simply-supported load case');
  }
}

export function cantileverDeltaM(input: {
  load: CantileverLoad;
  L: number;
  P: number;
  w: number;
  M: number;
  EI: number;
}): number {
  const { load, L, P, w, M, EI } = input;
  if (!(L > 0) || !(EI > 0)) throw new Error('Span and EI must be positive');
  switch (load) {
    case 'end-point':
      if (!(P > 0)) throw new Error('Point load must be positive');
      return (P * L ** 3) / (3 * EI);
    case 'uniform':
      if (!(w > 0)) throw new Error('Distributed load must be positive');
      return (w * L ** 4) / (8 * EI);
    case 'end-moment':
      if (!(M > 0)) throw new Error('Moment must be positive');
      return (M * L * L) / (2 * EI);
    default:
      throw new Error('Unsupported cantilever load case');
  }
}

export function calculateBeamDeflection(input: {
  support: SupportType;
  simplyLoad: SimplyLoad;
  cantileverLoad: CantileverLoad;
  L_m: number;
  P_N: number;
  a_m: number;
  w_Npm: number;
  M_Nm: number;
  E_Pa: number | null;
  I_m4: number | null;
  EI_Nm2: number | null;
}): BeamDeflectionResult {
  const EI = resolveEI(input.E_Pa, input.I_m4, input.EI_Nm2);
  const deltaMaxM =
    input.support === 'simply-supported'
      ? simplySupportedDeltaM({
          load: input.simplyLoad,
          L: input.L_m,
          P: input.P_N,
          a: input.a_m,
          w: input.w_Npm,
          M: input.M_Nm,
          EI,
        })
      : cantileverDeltaM({
          load: input.cantileverLoad,
          L: input.L_m,
          P: input.P_N,
          w: input.w_Npm,
          M: input.M_Nm,
          EI,
        });

  const deltaMaxMm = deltaMaxM * 1000;
  const caseLabel =
    input.support === 'simply-supported'
      ? `Simply supported / ${input.simplyLoad}`
      : `Cantilever / ${input.cantileverLoad}`;

  return {
    deltaMaxM,
    deltaMaxMm: Math.round(deltaMaxMm * 10000) / 10000,
    eiNMm2: EI,
    caseLabel,
    interpretation: `${caseLabel}: δ_max ≈ ${deltaMaxMm.toFixed(4)} mm.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
