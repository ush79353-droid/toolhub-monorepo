/**
 * Educational closed-population SIR model (Kermack–McKendrick).
 *
 * dS/dt = −β S I / N
 * dI/dt = β S I / N − γ I
 * dR/dt = γ I
 *
 * Teaching presets (documented rates):
 * - Common cold: R₀=2.8, infectious period 5 d → γ=0.2, β=0.56
 * - Influenza: R₀=1.3, infectious period 3 d → γ≈0.333, β≈0.433
 * - Generic R₀=3: γ=0.1/d, β=0.3/d
 *
 * Integrated with classic RK4; counts kept nonnegative; S+I+R conserved ≈ N.
 */

import type { DiseasePreset, SirPoint, SirResult } from './types';
import type { SirInput } from './types';

export const SOURCE_NOTE =
  'Closed SIR teaching model (Kermack–McKendrick). Aggregate educational dynamics — not a forecast for a named outbreak.';

export const DISCLAIMER =
  'Educational compartment model only. Not a clinical, policy, or outbreak-response forecast.';

export const DISEASE_PRESETS: Record<
  DiseasePreset,
  { label: string; beta: number; gamma: number; r0: number }
> = {
  commonCold: {
    label: 'Common cold (R₀=2.8)',
    beta: 0.56,
    gamma: 0.2,
    r0: 2.8,
  },
  influenza: {
    label: 'Influenza (R₀=1.3)',
    beta: 1.3 / 3,
    gamma: 1 / 3,
    r0: 1.3,
  },
  genericR03: {
    label: 'Generic teaching (R₀=3)',
    beta: 0.3,
    gamma: 0.1,
    r0: 3,
  },
};

function rk4Step(
  S: number,
  I: number,
  R: number,
  N: number,
  beta: number,
  gamma: number,
  dt: number,
): { S: number; I: number; R: number } {
  const f = (s: number, i: number) => {
    const infection = (beta * s * i) / N;
    const recovery = gamma * i;
    return {
      dS: -infection,
      dI: infection - recovery,
      dR: recovery,
    };
  };

  const k1 = f(S, I);
  const k2 = f(S + 0.5 * dt * k1.dS, I + 0.5 * dt * k1.dI);
  const k3 = f(S + 0.5 * dt * k2.dS, I + 0.5 * dt * k2.dI);
  const k4 = f(S + dt * k3.dS, I + dt * k3.dI);

  let nS = S + (dt / 6) * (k1.dS + 2 * k2.dS + 2 * k3.dS + k4.dS);
  let nI = I + (dt / 6) * (k1.dI + 2 * k2.dI + 2 * k3.dI + k4.dI);
  let nR = R + (dt / 6) * (k1.dR + 2 * k2.dR + 2 * k3.dR + k4.dR);

  nS = Math.max(0, nS);
  nI = Math.max(0, nI);
  nR = Math.max(0, nR);
  const sum = nS + nI + nR;
  if (sum > 0) {
    const scale = N / sum;
    nS *= scale;
    nI *= scale;
    nR *= scale;
  }
  return { S: nS, I: nI, R: nR };
}

/** Sample one point per integer day for a reproducible series. */
export function simulateSir(
  N: number,
  S0: number,
  I0: number,
  R0: number,
  beta: number,
  gamma: number,
  days: number,
): SirPoint[] {
  const dt = 0.25;
  const points: SirPoint[] = [{ day: 0, S: S0, I: I0, R: R0 }];
  let S = S0;
  let I = I0;
  let R = R0;
  let nextSample = 1;
  const steps = Math.max(0, Math.ceil(days / dt));
  for (let step = 0; step < steps; step++) {
    const next = rk4Step(S, I, R, N, beta, gamma, dt);
    S = next.S;
    I = next.I;
    R = next.R;
    const t = (step + 1) * dt;
    while (nextSample <= days && t + 1e-9 >= nextSample) {
      points.push({ day: nextSample, S, I, R });
      nextSample += 1;
    }
  }
  return points;
}

export function calculateSir(
  input: SirInput,
  parsed: {
    N: number;
    S: number;
    I: number;
    R: number;
    days: number;
  },
): SirResult {
  const preset = DISEASE_PRESETS[input.disease];
  const points = simulateSir(
    parsed.N,
    parsed.S,
    parsed.I,
    parsed.R,
    preset.beta,
    preset.gamma,
    parsed.days,
  );

  let peakInfected = 0;
  let peakDay = 0;
  for (const p of points) {
    if (p.I > peakInfected) {
      peakInfected = p.I;
      peakDay = p.day;
    }
  }

  return {
    points,
    beta: preset.beta,
    gamma: preset.gamma,
    r0: preset.r0,
    diseaseLabel: preset.label,
    peakInfected: Math.round(peakInfected * 100) / 100,
    peakDay,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
