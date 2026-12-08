import type { WaterPotentialInput, WaterPotentialResult } from './types';

/**
 * Omni Water potential:
 * Ψ = Ψo + Ψh + Ψp + Ψm + Ψa + Ψg  (same pressure unit)
 * https://www.omnicalculator.com/biology/water-potential
 */

function parseAny(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n)) {
    throw new Error(`${label} must be a number (negative values allowed).`);
  }
  return n;
}

function round(n: number, d = 4): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

export function calculateWaterPotential(
  input: WaterPotentialInput,
): WaterPotentialResult {
  const o = parseAny(input.osmoticBar, 'osmotic potential');
  const p = parseAny(input.pressureBar, 'pressure potential');
  const g = parseAny(input.gravitationalBar, 'gravitational potential');
  const m = parseAny(input.matricBar, 'matric potential');
  const h = parseAny(input.humidityBar, 'humidity potential');
  const a = parseAny(input.atmosphericBar, 'atmospheric potential');

  const totalBar = round(o + h + p + m + a + g);

  return {
    totalBar,
    interpretation: `Ψ ≈ ${totalBar} bar (sum of component potentials).`,
    sourceNote:
      'Omni Water potential: Ψ = Ψo + Ψh + Ψp + Ψm + Ψa + Ψg (bar). Negative osmotic/matric values allowed.',
    disclaimer:
      'Educational estimate — field sensors and plant water relations may differ.',
  };
}
