/**
 * ISO metric thread dimensions & limits (Omni construction/thread).
 * H = P√3/2; d2 = d − 2×(3/8)H; d1 = d − 2×(5/8)H
 * Fundamental deviations + grade factors k per Omni tables.
 * Source: https://www.omnicalculator.com/construction/thread
 */

import type {
  ExternalPosition,
  InternalPosition,
  ThreadLimits,
  ThreadMode,
  ThreadResult,
} from './types';

export const SOURCE_NOTE =
  'Omni/ISO metric: H=P√3/2; d2,d1 from H; es/EI by position; Td/Td2/TD1/TD2 by grade k.';

export const DISCLAIMER =
  'Educational ISO-metric estimate. Confirm with ISO 965 / manufacturer gauges for production.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

/** k multipliers from Omni grade table. */
const K_TD: Record<number, number> = { 4: 0.63, 6: 1.0, 8: 1.6 };
const K_TD2: Record<number, number> = {
  3: 0.5,
  4: 0.63,
  5: 0.8,
  6: 1.0,
  7: 1.25,
  8: 1.6,
  9: 2.0,
};
const K_TD1: Record<number, number> = {
  4: 0.63,
  5: 0.8,
  6: 1.0,
  7: 1.25,
  8: 1.6,
};
const K_TD2_INT: Record<number, number> = {
  4: 0.85,
  5: 1.06,
  6: 1.32,
  7: 1.7,
  8: 2.12,
};

export function fundamentalTriangleHeight(pitchMm: number): number {
  return pitchMm * (Math.sqrt(3) / 2);
}

export function basicPitchDiameter(d: number, H: number): number {
  return d - 2 * (3 / 8) * H;
}

export function basicMinorDiameter(d: number, H: number): number {
  return d - 2 * (5 / 8) * H;
}

export function externalEs(position: ExternalPosition, P: number): number {
  switch (position) {
    case 'e':
      return -(50 + 11 * P) / 1000;
    case 'f':
      return -(30 + 11 * P) / 1000;
    case 'g':
      return -(15 + 11 * P) / 1000;
    case 'h':
      return 0;
  }
}

export function internalEI(position: InternalPosition, P: number): number {
  switch (position) {
    case 'G':
      return (15 + 11 * P) / 1000;
    case 'H':
      return 0;
  }
}

export function toleranceTd(grade: number, P: number): number {
  const k = K_TD[grade];
  if (k == null) throw new Error(`Unsupported major diameter grade ${grade}.`);
  return (k * (180 * P ** (2 / 3) - 3.15 * P ** -0.5)) / 1000;
}

export function toleranceTd2(grade: number, P: number, d: number): number {
  const k = K_TD2[grade];
  if (k == null) throw new Error(`Unsupported pitch diameter grade ${grade}.`);
  return (k * (90 * P ** 0.4 * d ** 0.1)) / 1000;
}

export function toleranceTD1(grade: number, P: number): number {
  const k = K_TD1[grade];
  if (k == null) throw new Error(`Unsupported internal minor grade ${grade}.`);
  const base =
    P <= 0.8
      ? 433 * P - 190 * P ** 1.22
      : 230 * P ** 0.7;
  return (k * base) / 1000;
}

export function toleranceTD2(grade: number, P: number, d: number): number {
  const k = K_TD2_INT[grade];
  if (k == null) throw new Error(`Unsupported internal pitch grade ${grade}.`);
  return (k * (90 * P ** 0.4 * d ** 0.1)) / 1000;
}

export function minorAdjustments(
  H: number,
  Td2: number,
  P: number,
): { y: number; z: number; Rmin: number } {
  const Rmin = P / 8;
  const arg = 1 - Td2 / (4 * Rmin);
  if (!(arg > -1) || !(arg < 1)) {
    throw new Error('Pitch/tolerance combination is out of range for root radius.');
  }
  const y =
    Rmin *
    (1 - Math.cos(Math.PI / 3 - Math.acos(arg)));
  const z = H / 4 + Td2 / 2 - Rmin;
  return { y, z, Rmin };
}

function externalLimits(
  d: number,
  d2: number,
  d1: number,
  es: number,
  Td: number,
  Td2: number,
  y: number,
  z: number,
): ThreadLimits {
  return {
    majorMax: d + es,
    majorMin: d + es - Td,
    pitchMax: d2 + es,
    pitchMin: d2 + es - Td2,
    // Omni: d1max = d1 − es − 2y ; d1min = d1 − es − 2z (es usually ≤ 0)
    minorMax: d1 - es - 2 * y,
    minorMin: d1 - es - 2 * z,
  };
}

function internalLimits(
  D: number,
  D2: number,
  D1: number,
  EI: number,
  TD1: number,
  TD2: number,
): ThreadLimits {
  return {
    majorMax: null,
    majorMin: D + EI,
    pitchMax: D2 + EI + TD2,
    pitchMin: D2 + EI,
    minorMax: D1 + EI + TD1,
    minorMin: D1 + EI,
  };
}

export function calculateThread(input: {
  mode: ThreadMode;
  pitchMm: number;
  majorDiameterMm: number;
  extPitchGrade?: number;
  extMajorGrade?: number;
  extPosition?: ExternalPosition;
  intPitchGrade?: number;
  intMinorGrade?: number;
  intPosition?: InternalPosition;
}): ThreadResult {
  const { mode, pitchMm: P, majorDiameterMm: d } = input;
  if (!(P > 0)) throw new Error('Pitch must be positive.');
  if (!(d > 0)) throw new Error('Major diameter must be positive.');

  const H = fundamentalTriangleHeight(P);
  const d2 = basicPitchDiameter(d, H);
  const d1 = basicMinorDiameter(d, H);
  const RminBase = P / 8;

  let es: number | null = null;
  let EI: number | null = null;
  let Td: number | null = null;
  let Td2: number | null = null;
  let TD1: number | null = null;
  let TD2: number | null = null;
  let y: number | null = null;
  let z: number | null = null;
  let Rmin = RminBase;
  let external: ThreadLimits | null = null;
  let internal: ThreadLimits | null = null;

  const needExt = mode === 'external' || mode === 'both';
  const needInt = mode === 'internal' || mode === 'both';

  if (needExt) {
    if (
      input.extPitchGrade == null ||
      input.extMajorGrade == null ||
      input.extPosition == null
    ) {
      throw new Error('External tolerance class is required.');
    }
    es = externalEs(input.extPosition, P);
    Td = toleranceTd(input.extMajorGrade, P);
    Td2 = toleranceTd2(input.extPitchGrade, P, d);
    const adj = minorAdjustments(H, Td2, P);
    y = adj.y;
    z = adj.z;
    Rmin = adj.Rmin;
    external = externalLimits(d, d2, d1, es, Td, Td2, y, z);
  }

  if (needInt) {
    if (
      input.intPitchGrade == null ||
      input.intMinorGrade == null ||
      input.intPosition == null
    ) {
      throw new Error('Internal tolerance class is required.');
    }
    EI = internalEI(input.intPosition, P);
    TD1 = toleranceTD1(input.intMinorGrade, P);
    TD2 = toleranceTD2(input.intPitchGrade, P, d);
    internal = internalLimits(d, d2, d1, EI, TD1, TD2);
  }

  const interpretation = needExt && external
    ? `External d ${round(external.majorMin!, 3)}–${round(external.majorMax!, 3)} mm · d₂ ${round(external.pitchMin, 3)}–${round(external.pitchMax, 3)} mm.`
    : needInt && internal
      ? `Internal Dₘᵢₙ ${round(internal.majorMin!, 3)} mm · D₂ ${round(internal.pitchMin, 3)}–${round(internal.pitchMax, 3)} mm.`
      : 'Thread dimensions calculated.';

  return {
    H: round(H, 6),
    d: round(d, 6),
    d2: round(d2, 6),
    d1: round(d1, 6),
    es: es === null ? null : round(es, 6),
    EI: EI === null ? null : round(EI, 6),
    Td: Td === null ? null : round(Td, 6),
    Td2: Td2 === null ? null : round(Td2, 6),
    TD1: TD1 === null ? null : round(TD1, 6),
    TD2: TD2 === null ? null : round(TD2, 6),
    y: y === null ? null : round(y, 6),
    z: z === null ? null : round(z, 6),
    Rmin: round(Rmin, 6),
    external: external
      ? {
          majorMax:
            external.majorMax === null ? null : round(external.majorMax, 6),
          majorMin:
            external.majorMin === null ? null : round(external.majorMin, 6),
          pitchMax: round(external.pitchMax, 6),
          pitchMin: round(external.pitchMin, 6),
          minorMax:
            external.minorMax === null ? null : round(external.minorMax, 6),
          minorMin:
            external.minorMin === null ? null : round(external.minorMin, 6),
        }
      : null,
    internal: internal
      ? {
          majorMax: null,
          majorMin:
            internal.majorMin === null ? null : round(internal.majorMin, 6),
          pitchMax: round(internal.pitchMax, 6),
          pitchMin: round(internal.pitchMin, 6),
          minorMax:
            internal.minorMax === null ? null : round(internal.minorMax, 6),
          minorMin:
            internal.minorMin === null ? null : round(internal.minorMin, 6),
        }
      : null,
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
