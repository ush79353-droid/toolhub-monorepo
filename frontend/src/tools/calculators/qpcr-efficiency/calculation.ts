import type { QpcrEfficiencyInput, QpcrEfficiencyResult } from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/**
 * Omni:
 * Amplification_factor = 10^(-1/slope)
 * Efficiency = -1 + 10^(-1/slope)  → report as % ×100
 */
export function calculateQpcrEfficiency(
  input: QpcrEfficiencyInput,
): QpcrEfficiencyResult {
  const slope = parseNum(input.slope);
  if (slope === null || slope === 0) {
    throw new Error('Slope must be a non-zero number.');
  }

  const amplificationFactor = 10 ** (-1 / slope);
  if (!Number.isFinite(amplificationFactor) || amplificationFactor <= 0) {
    throw new Error('Slope produces a non-finite amplification factor.');
  }

  const efficiencyFraction = amplificationFactor - 1;
  const amplificationRounded =
    Math.round(amplificationFactor * 1e6) / 1e6;
  const efficiencyPercent =
    Math.round(efficiencyFraction * 100 * 1000) / 1000;

  return {
    amplificationFactor: amplificationRounded,
    efficiencyPercent,
    interpretation: `Amplification factor ${amplificationRounded}; efficiency ${efficiencyPercent}%.`,
    sourceNote:
      'Omni qPCR efficiency: E_amp = 10^(-1/slope); efficiency% = (E_amp − 1)×100.',
    disclaimer:
      'Uses the standard-curve slope only — confirm assay-specific acceptance criteria.',
  };
}
