/**
 * Liters per minute (Omni Liters Per Minute Calculator).
 * Q = V/t (L, min → L/min)
 * Q = A×v with A in mm², v in m/s → L/min via 1 mm²·m/s = 0.06 L/min
 * Circle area = π(d/2)² in mm²
 * Source: https://www.omnicalculator.com/construction/liters-per-minute
 */

import type { LitersPerMinuteResult } from './types';

export const SOURCE_NOTE =
  'Omni L/min: Q=V/t; Q=A×v with 1 mm²·m/s = 0.06 L/min.';

export const DISCLAIMER =
  'Educational liquid flow conversion. Not a pump or pipe design.';

/** Omni conversion: mm² × m/s → L/min */
export const MM2_MS_TO_LPM = 0.06;

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function circleAreaMm2(diameterMm: number): number {
  if (!(diameterMm > 0)) throw new Error('Diameter must be positive.');
  const r = diameterMm / 2;
  return Math.PI * r * r;
}

export function flowFromVolumeTime(volumeL: number, timeMin: number): number {
  if (!(timeMin > 0)) throw new Error('Time must be positive.');
  if (volumeL < 0) throw new Error('Volume must be non-negative.');
  return volumeL / timeMin;
}

export function volumetricFromAreaVelocity(
  areaMm2: number,
  velocityMs: number,
): number {
  if (!(areaMm2 > 0)) throw new Error('Area must be positive.');
  if (velocityMs < 0) throw new Error('Velocity must be non-negative.');
  return areaMm2 * velocityMs * MM2_MS_TO_LPM;
}

export function calculateLitersPerMinute(input: {
  volumeL?: number;
  timeMin?: number;
  flowLpm?: number;
  diameterMm?: number;
  areaMm2?: number;
  velocityMs?: number;
  volumetricLpm?: number;
}): LitersPerMinuteResult {
  let volumeL = input.volumeL ?? null;
  let timeMin = input.timeMin ?? null;
  let flowLpm = input.flowLpm ?? null;
  const diameterMm = input.diameterMm ?? null;
  let areaMm2 = input.areaMm2 ?? null;
  let velocityMs = input.velocityMs ?? null;
  let volumetricLpm = input.volumetricLpm ?? null;

  if (diameterMm != null) {
    areaMm2 = circleAreaMm2(diameterMm);
  }

  const vtCount =
    Number(volumeL != null) + Number(timeMin != null) + Number(flowLpm != null);
  if (vtCount >= 2) {
    if (volumeL != null && timeMin != null && flowLpm == null) {
      flowLpm = flowFromVolumeTime(volumeL, timeMin);
    } else if (flowLpm != null && timeMin != null && volumeL == null) {
      if (!(timeMin > 0) || !(flowLpm >= 0)) {
        throw new Error('Flow and time must be valid.');
      }
      volumeL = flowLpm * timeMin;
    } else if (flowLpm != null && volumeL != null && timeMin == null) {
      if (!(flowLpm > 0) || !(volumeL >= 0)) {
        throw new Error('Flow must be positive to solve time.');
      }
      timeMin = volumeL / flowLpm;
    } else if (volumeL != null && timeMin != null && flowLpm != null) {
      const expected = flowFromVolumeTime(volumeL, timeMin);
      if (Math.abs(expected - flowLpm) > Math.max(1e-6, Math.abs(expected) * 1e-6)) {
        throw new Error('Volume/time/flow values are inconsistent.');
      }
    }
  }

  const avCount =
    Number(areaMm2 != null) +
    Number(velocityMs != null) +
    Number(volumetricLpm != null);
  if (avCount >= 2) {
    if (areaMm2 != null && velocityMs != null && volumetricLpm == null) {
      volumetricLpm = volumetricFromAreaVelocity(areaMm2, velocityMs);
    } else if (volumetricLpm != null && velocityMs != null && areaMm2 == null) {
      if (!(velocityMs > 0)) throw new Error('Velocity must be positive.');
      areaMm2 = volumetricLpm / (velocityMs * MM2_MS_TO_LPM);
    } else if (volumetricLpm != null && areaMm2 != null && velocityMs == null) {
      if (!(areaMm2 > 0)) throw new Error('Area must be positive.');
      velocityMs = volumetricLpm / (areaMm2 * MM2_MS_TO_LPM);
    }
  }

  if (vtCount < 2 && avCount < 2 && diameterMm == null) {
    throw new Error('Enter enough values to solve a flow section.');
  }

  const parts: string[] = [];
  if (flowLpm != null) parts.push(`Q=${round(flowLpm, 4)} L/min`);
  if (volumetricLpm != null) {
    parts.push(`A×v=${round(volumetricLpm, 4)} L/min`);
  }

  return {
    volumeL: volumeL == null ? null : round(volumeL, 6),
    timeMin: timeMin == null ? null : round(timeMin, 6),
    flowLpm: flowLpm == null ? null : round(flowLpm, 6),
    diameterMm: diameterMm == null ? null : round(diameterMm, 6),
    areaMm2: areaMm2 == null ? null : round(areaMm2, 4),
    velocityMs: velocityMs == null ? null : round(velocityMs, 6),
    volumetricLpm: volumetricLpm == null ? null : round(volumetricLpm, 6),
    interpretation: parts.join(' · ') || 'Enter volume/time or area/velocity.',
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
