import type {
  CarryingCapacityInput,
  CarryingCapacityResult,
} from './types';

/**
 * Omni Carrying capacity (logistic growth):
 * Cp = r·N·(1 − N/K)
 * K = N / (1 − Cp/(r·N))
 * https://www.omnicalculator.com/ecology/carrying-capacity
 */

function round(n: number, d = 4): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePos(raw: string, label: string): number {
  const t = raw.trim();
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) {
    throw new Error(`${label} must be positive.`);
  }
  return n;
}

export function calculateCarryingCapacity(
  input: CarryingCapacityInput,
): CarryingCapacityResult {
  const n = parsePos(input.individualsN, 'number of individuals (N)');
  const cp = Number(input.changeCp.trim());
  if (!Number.isFinite(cp)) {
    throw new Error('Enter change in population (Cp).');
  }
  const r = parsePos(input.rateR, 'intrinsic rate of change (r)');

  const denomInner = 1 - cp / (r * n);
  if (!(denomInner > 0)) {
    throw new Error(
      'Parameters imply non-positive carrying capacity (Cp must be < r·N).',
    );
  }
  const k = n / denomInner;

  return {
    carryingCapacityK: round(k, 4),
    interpretation: `K ≈ ${round(k, 4)} individuals (logistic: Cp = rN(1 − N/K)).`,
    sourceNote:
      'Omni Carrying capacity: K = N / (1 − Cp/(r·N)) from logistic dN/dt = rN(1 − N/K).',
    disclaimer:
      'Model estimate — real populations face stochastic limits and non-logistic dynamics.',
  };
}
