import type { ShannonDiversityIndexResult } from './types';

const DISCLAIMER =
  'Shannon diversity H′ = −Σ pᵢ log_b(pᵢ) with pᵢ = nᵢ / N. Zero abundances are ignored.';

const E = Math.E;

function roundPrecision(n: number, precision: number): number {
  return Number(n.toPrecision(precision));
}

/**
 * Omni Shannon diversity (customJs): H′ = −Σ (nᵢ/N) · log_b(nᵢ/N).
 * Evenness = H′ / log_b(S) when S > 1.
 */
export function calculateShannonDiversityIndex(
  abundances: number[],
  logBase: number,
  precision = 3,
): ShannonDiversityIndexResult | null {
  const values = abundances.filter((n) => Number.isFinite(n) && n > 0);
  if (values.length === 0) return null;

  const sum = values.reduce((a, b) => a + b, 0);
  if (sum <= 0) return null;

  let sh = 0;
  for (const sample of values) {
    const pi = sample / sum;
    sh += pi * (Math.log(pi) / Math.log(logBase));
  }
  const shannon = roundPrecision(-sh, precision);
  const count = values.length;
  let evenness: number | null = null;
  if (count > 1) {
    const shannonMax = Math.log(count) / Math.log(logBase);
    evenness = roundPrecision(-sh / shannonMax, precision);
  }

  return {
    shannon,
    evenness,
    richness: count,
    total: roundPrecision(sum, precision),
    interpretation: `H′ ≈ ${shannon}${evenness != null ? `; evenness ≈ ${evenness}` : ''} (S = ${count}).`,
    disclaimer: DISCLAIMER,
  };
}

export { E as NATURAL_LOG_BASE };
