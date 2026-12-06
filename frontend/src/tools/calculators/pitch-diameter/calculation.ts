/**
 * ISO metric thread pitch-diameter limits (ISO 965 / Omni construction reference).
 *
 * Basic: d2 = d − 3√3·P/8 ≈ d − 0.6495190528·P
 * External: es for e/f/g/h; d2max = d2+es; d2min = d2+es−Td2
 * Internal: EI for G/H; D2min = D2+EI; D2max = D2+EI+TD2
 * Td2 = k·(90·P^0.4·d^0.1)/1000 mm
 */

import type {
  ExternalPosition,
  InternalPosition,
  PitchDiameterBand,
  PitchDiameterResult,
  PitchMode,
  ToleranceGrade,
} from './types';

const GRADE_K: Record<ToleranceGrade, number> = {
  '3': 0.5,
  '4': 0.63,
  '5': 0.8,
  '6': 1,
  '7': 1.25,
  '8': 1.6,
  '9': 2,
};

/** 3*sqrt(3)/8 */
export const PITCH_DIAMETER_FACTOR = (3 * Math.sqrt(3)) / 8;

/** 5*sqrt(3)/8 — basic minor diameter factor */
export const MINOR_DIAMETER_FACTOR = (5 * Math.sqrt(3)) / 8;

export interface PitchDiameterCalcInput {
  mode: PitchMode;
  pitchMm: number;
  majorDiameterMm: number;
  externalGrade: ToleranceGrade;
  externalPosition: ExternalPosition;
  internalGrade: ToleranceGrade;
  internalPosition: InternalPosition;
}

export function basicPitchDiameterMm(
  majorDiameterMm: number,
  pitchMm: number,
): number {
  return majorDiameterMm - PITCH_DIAMETER_FACTOR * pitchMm;
}

export function basicMinorDiameterMm(
  majorDiameterMm: number,
  pitchMm: number,
): number {
  return majorDiameterMm - MINOR_DIAMETER_FACTOR * pitchMm;
}

export function threadHeightMm(pitchMm: number): number {
  return (Math.sqrt(3) / 2) * pitchMm;
}

/** Fundamental deviation es (mm) for external positions — negative or zero. */
export function externalFundamentalDeviationMm(
  position: ExternalPosition,
  pitchMm: number,
): number {
  switch (position) {
    case 'e':
      return -(50 + 11 * pitchMm) / 1000;
    case 'f':
      return -(30 + 11 * pitchMm) / 1000;
    case 'g':
      return -(15 + 11 * pitchMm) / 1000;
    case 'h':
      return 0;
  }
}

/** Fundamental deviation EI (mm) for internal positions — positive or zero. */
export function internalFundamentalDeviationMm(
  position: InternalPosition,
  pitchMm: number,
): number {
  switch (position) {
    case 'G':
      return (15 + 11 * pitchMm) / 1000;
    case 'H':
      return 0;
  }
}

export function pitchDiameterToleranceMm(
  grade: ToleranceGrade,
  pitchMm: number,
  majorDiameterMm: number,
): number {
  const k = GRADE_K[grade];
  return (k * (90 * pitchMm ** 0.4 * majorDiameterMm ** 0.1)) / 1000;
}

function externalBand(
  basicMm: number,
  pitchMm: number,
  majorDiameterMm: number,
  grade: ToleranceGrade,
  position: ExternalPosition,
): PitchDiameterBand {
  const deviationMm = externalFundamentalDeviationMm(position, pitchMm);
  const toleranceMm = pitchDiameterToleranceMm(
    grade,
    pitchMm,
    majorDiameterMm,
  );
  const maxMm = basicMm + deviationMm;
  const minMm = maxMm - toleranceMm;
  return { basicMm, maxMm, minMm, deviationMm, toleranceMm };
}

function internalBand(
  basicMm: number,
  pitchMm: number,
  majorDiameterMm: number,
  grade: ToleranceGrade,
  position: InternalPosition,
): PitchDiameterBand {
  const deviationMm = internalFundamentalDeviationMm(position, pitchMm);
  const toleranceMm = pitchDiameterToleranceMm(
    grade,
    pitchMm,
    majorDiameterMm,
  );
  const minMm = basicMm + deviationMm;
  const maxMm = minMm + toleranceMm;
  return { basicMm, maxMm, minMm, deviationMm, toleranceMm };
}

function roundDisplay(n: number): number {
  return Math.round(n * 1e6) / 1e6;
}

export function calculatePitchDiameter(
  input: PitchDiameterCalcInput,
): PitchDiameterResult {
  const { mode, pitchMm, majorDiameterMm } = input;
  if (!(pitchMm > 0) || !(majorDiameterMm > 0)) {
    throw new Error('Pitch and major diameter must be positive.');
  }
  if (pitchMm >= majorDiameterMm) {
    throw new Error('Pitch must be smaller than the major diameter.');
  }

  const basic = basicPitchDiameterMm(majorDiameterMm, pitchMm);
  if (!(basic > 0)) {
    throw new Error('Pitch diameter would be non-positive for these inputs.');
  }

  const wantExternal = mode === 'external' || mode === 'both';
  const wantInternal = mode === 'internal' || mode === 'both';

  const external = wantExternal
    ? externalBand(
        basic,
        pitchMm,
        majorDiameterMm,
        input.externalGrade,
        input.externalPosition,
      )
    : null;
  const internal = wantInternal
    ? internalBand(
        basic,
        pitchMm,
        majorDiameterMm,
        input.internalGrade,
        input.internalPosition,
      )
    : null;

  const parts: string[] = [
    `Basic pitch diameter d₂ = ${roundDisplay(basic)} mm.`,
  ];
  if (external) {
    parts.push(
      `External ${input.externalGrade}${input.externalPosition}: max ${roundDisplay(external.maxMm)} mm, min ${roundDisplay(external.minMm)} mm.`,
    );
  }
  if (internal) {
    parts.push(
      `Internal ${input.internalGrade}${input.internalPosition}: max ${roundDisplay(internal.maxMm)} mm, min ${roundDisplay(internal.minMm)} mm.`,
    );
  }

  return {
    basicPitchDiameterMm: roundDisplay(basic),
    threadHeightMm: roundDisplay(threadHeightMm(pitchMm)),
    basicMinorDiameterMm: roundDisplay(
      basicMinorDiameterMm(majorDiameterMm, pitchMm),
    ),
    external: external
      ? {
          basicMm: roundDisplay(external.basicMm),
          maxMm: roundDisplay(external.maxMm),
          minMm: roundDisplay(external.minMm),
          deviationMm: roundDisplay(external.deviationMm),
          toleranceMm: roundDisplay(external.toleranceMm),
        }
      : null,
    internal: internal
      ? {
          basicMm: roundDisplay(internal.basicMm),
          maxMm: roundDisplay(internal.maxMm),
          minMm: roundDisplay(internal.minMm),
          deviationMm: roundDisplay(internal.deviationMm),
          toleranceMm: roundDisplay(internal.toleranceMm),
        }
      : null,
    interpretation: parts.join(' '),
    sourceNote:
      'ISO metric pitch-diameter model (d₂ = d − 3√3·P/8; ISO 965-style es/EI and Td₂).',
    disclaimer:
      'Educational ISO-metric estimate. Verify critical fits against the applicable standard tables.',
  };
}
