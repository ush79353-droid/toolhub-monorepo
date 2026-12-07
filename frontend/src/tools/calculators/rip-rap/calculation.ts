/**
 * Rip rap Isbash size + volume (Omni Rip Rap Calculator).
 *
 * D50 = V² / (2 × g × C² × (S − 1))
 * V   = sqrt(D50 × 2 × g × C² × (S − 1))
 * volume = area × depth × (1 + waste/100)
 * weight = volume × density
 *
 * Omni sample: V=2 m/s, C=1.2, g=9.806, S=2.5 → D50 ≈ 0.09442 m (9.442 cm).
 */

import type { RipRapResult } from './types';

export const SOURCE_NOTE =
  'Omni rip rap Isbash: D50=V²/(2gC²(S−1)); volume=area×depth×(1+waste).';

export const DISCLAIMER =
  'Preliminary educational estimate — not hydraulic or structural design.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateD50M(input: {
  velocityMs: number;
  g: number;
  c: number;
  specificGravity: number;
}): number {
  if (!(input.velocityMs > 0)) throw new Error('Velocity must be positive');
  if (!(input.g > 0)) throw new Error('Gravity must be positive');
  if (!(input.c > 0)) throw new Error('Isbash constant must be positive');
  if (!(input.specificGravity > 1)) {
    throw new Error('Specific gravity must be greater than 1');
  }
  const denom =
    2 * input.g * input.c * input.c * (input.specificGravity - 1);
  return (input.velocityMs * input.velocityMs) / denom;
}

export function calculateVelocityFromD50(input: {
  d50M: number;
  g: number;
  c: number;
  specificGravity: number;
}): number {
  if (!(input.d50M > 0)) throw new Error('D50 must be positive');
  if (!(input.g > 0)) throw new Error('Gravity must be positive');
  if (!(input.c > 0)) throw new Error('Isbash constant must be positive');
  if (!(input.specificGravity > 1)) {
    throw new Error('Specific gravity must be greater than 1');
  }
  return Math.sqrt(
    input.d50M * 2 * input.g * input.c * input.c * (input.specificGravity - 1),
  );
}

export function calculateRipRapVolume(input: {
  areaM2: number;
  depthM: number;
  densityKgM3: number;
  wastePct: number;
}): { volumeM3: number; weightKg: number } {
  if (!(input.areaM2 > 0) || !(input.depthM > 0)) {
    throw new Error('Area and depth must be positive');
  }
  if (!(input.densityKgM3 > 0)) throw new Error('Density must be positive');
  if (input.wastePct < 0) throw new Error('Waste percent must be non-negative');
  const volumeM3 = input.areaM2 * input.depthM * (1 + input.wastePct / 100);
  return {
    volumeM3: round(volumeM3, 4),
    weightKg: round(volumeM3 * input.densityKgM3, 2),
  };
}

export function calculateRipRap(input: {
  mode: 'd50' | 'volume' | 'both';
  velocityMs: number | null;
  d50M: number | null;
  g: number;
  c: number;
  specificGravity: number;
  areaM2: number | null;
  depthM: number | null;
  densityKgM3: number | null;
  wastePct: number;
}): RipRapResult {
  let d50M: number | null = null;
  let velocityMs: number | null = null;
  let volumeM3: number | null = null;
  let weightKg: number | null = null;

  if (input.mode === 'd50' || input.mode === 'both') {
    if (input.velocityMs != null) {
      d50M = calculateD50M({
        velocityMs: input.velocityMs,
        g: input.g,
        c: input.c,
        specificGravity: input.specificGravity,
      });
      velocityMs = input.velocityMs;
    } else if (input.d50M != null) {
      d50M = input.d50M;
      velocityMs = calculateVelocityFromD50({
        d50M: input.d50M,
        g: input.g,
        c: input.c,
        specificGravity: input.specificGravity,
      });
    } else {
      throw new Error('Enter water velocity or D50');
    }
  }

  if (input.mode === 'volume' || input.mode === 'both') {
    if (input.areaM2 == null || input.depthM == null || input.densityKgM3 == null) {
      throw new Error('Enter area, depth, and density for volume');
    }
    const vol = calculateRipRapVolume({
      areaM2: input.areaM2,
      depthM: input.depthM,
      densityKgM3: input.densityKgM3,
      wastePct: input.wastePct,
    });
    volumeM3 = vol.volumeM3;
    weightKg = vol.weightKg;
  }

  const parts: string[] = [];
  if (d50M != null) parts.push(`D50 ${round(d50M * 100, 3)} cm`);
  if (velocityMs != null && input.d50M != null && input.velocityMs == null) {
    parts.push(`V ${round(velocityMs, 3)} m/s`);
  }
  if (volumeM3 != null) parts.push(`${volumeM3} m³`);
  if (weightKg != null) parts.push(`${weightKg} kg`);

  return {
    d50M: d50M == null ? null : round(d50M, 6),
    d50Cm: d50M == null ? null : round(d50M * 100, 4),
    velocityMs: velocityMs == null ? null : round(velocityMs, 4),
    volumeM3,
    weightKg,
    interpretation: `${parts.join(' · ')}.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
