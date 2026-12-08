/**
 * Spindle speed / feed rate (Omni construction machining reference).
 * N_s = 1000·V / (π·D)   [rpm] with V in m/min, D in mm
 * F_r (mm/min) = N_s · z · F_t
 * F_r (m/min) = F_r(mm/min) / 1000
 */

export interface SpindleSpeedResult {
  diameterMm: number;
  cuttingSpeedMPerMin: number;
  teeth: number;
  feedPerToothMm: number;
  spindleRpm: number;
  feedRateMPerMin: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export const SOURCE_NOTE =
  'N_s = 1000·V/(π·D); F_r(mm/min) = N_s·z·F_t; display F_r in m/min.';

export const DISCLAIMER =
  'Educational machining estimate. Always confirm machine limits and tooling specs.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function spindleRpmFromSpeed(
  cuttingSpeedMPerMin: number,
  diameterMm: number,
): number {
  if (!(cuttingSpeedMPerMin > 0) || !(diameterMm > 0)) {
    throw new Error('Cutting speed and diameter must be positive.');
  }
  return (1000 * cuttingSpeedMPerMin) / (Math.PI * diameterMm);
}

export function cuttingSpeedFromRpm(
  spindleRpm: number,
  diameterMm: number,
): number {
  if (!(spindleRpm > 0) || !(diameterMm > 0)) {
    throw new Error('Spindle speed and diameter must be positive.');
  }
  return (spindleRpm * Math.PI * diameterMm) / 1000;
}

export function feedRateMPerMinFrom(
  spindleRpm: number,
  teeth: number,
  feedPerToothMm: number,
): number {
  if (!(spindleRpm > 0) || !(teeth >= 1) || !Number.isInteger(teeth)) {
    throw new Error('Spindle speed and positive integer tooth count required.');
  }
  if (!(feedPerToothMm > 0)) {
    throw new Error('Feed per tooth must be positive.');
  }
  return (spindleRpm * teeth * feedPerToothMm) / 1000;
}

export function calculateSpindleSpeed(input: {
  diameterMm: number | null;
  cuttingSpeedMPerMin: number | null;
  teeth: number | null;
  feedPerToothMm: number | null;
  spindleRpm: number | null;
  feedRateMPerMin: number | null;
}): SpindleSpeedResult {
  const diameterMm = input.diameterMm;
  let cuttingSpeedMPerMin = input.cuttingSpeedMPerMin;
  let spindleRpm = input.spindleRpm;
  const teeth = input.teeth;
  let feedPerToothMm = input.feedPerToothMm;
  let feedRateMPerMin = input.feedRateMPerMin;

  // Solve spindle / cutting speed when diameter known.
  if (diameterMm !== null && diameterMm > 0) {
    if (
      spindleRpm === null &&
      cuttingSpeedMPerMin !== null &&
      cuttingSpeedMPerMin > 0
    ) {
      spindleRpm = spindleRpmFromSpeed(cuttingSpeedMPerMin, diameterMm);
    } else if (
      cuttingSpeedMPerMin === null &&
      spindleRpm !== null &&
      spindleRpm > 0
    ) {
      cuttingSpeedMPerMin = cuttingSpeedFromRpm(spindleRpm, diameterMm);
    }
  }

  // Solve feed rate when spindle + teeth + Ft known.
  if (
    feedRateMPerMin === null &&
    spindleRpm !== null &&
    teeth !== null &&
    feedPerToothMm !== null
  ) {
    feedRateMPerMin = feedRateMPerMinFrom(
      spindleRpm,
      teeth,
      feedPerToothMm,
    );
  }

  // Inverse: Ft from feed rate
  if (
    feedPerToothMm === null &&
    feedRateMPerMin !== null &&
    spindleRpm !== null &&
    teeth !== null &&
    spindleRpm > 0 &&
    teeth >= 1
  ) {
    feedPerToothMm = (feedRateMPerMin * 1000) / (spindleRpm * teeth);
  }

  if (
    diameterMm === null ||
    cuttingSpeedMPerMin === null ||
    spindleRpm === null ||
    teeth === null ||
    feedPerToothMm === null ||
    feedRateMPerMin === null
  ) {
    throw new Error(
      'Enter diameter with cutting speed or spindle RPM, plus teeth and feed per tooth (or feed rate).',
    );
  }

  return {
    diameterMm: round(diameterMm, 6),
    cuttingSpeedMPerMin: round(cuttingSpeedMPerMin, 6),
    teeth,
    feedPerToothMm: round(feedPerToothMm, 6),
    spindleRpm: round(spindleRpm, 4),
    feedRateMPerMin: round(feedRateMPerMin, 6),
    interpretation: `N_s ≈ ${round(spindleRpm, 1)} rpm; F_r ≈ ${round(feedRateMPerMin, 4)} m/min.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
