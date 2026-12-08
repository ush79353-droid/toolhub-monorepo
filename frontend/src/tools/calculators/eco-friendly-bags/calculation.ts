import {
  BAG_TYPES,
  BREAK_EVEN_VS_PLASTIC,
  WEEKS_PER_YEAR,
  type BagTypeId,
  type EcoFriendlyBagsInput,
  type EcoFriendlyBagsResult,
} from './types';

/**
 * Omni Eco-Friendly Bags (carbon-equivalence reuse counts).
 * Relative to HDPE plastic: paper×3, reusable plastic×4, cotton×131.
 * Equivalent uses for bag B vs selected bag A used T times:
 * uses_B = T × (factor_B / factor_A)
 * https://www.omnicalculator.com/ecology/eco-friendly-bags
 */

export const SOURCE_NOTE =
  'Omni eco-friendly bags carbon break-even factors vs HDPE plastic (paper×3, reusable plastic×4, cotton×131).';

export const DISCLAIMER =
  'Educational LCA-style comparison only — factors are Omni’s published break-evens, not a guarantee for your local bags or climate.';

function round(n: number, d: number): number {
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

export function calculateEcoFriendlyBags(
  input: EcoFriendlyBagsInput,
): EcoFriendlyBagsResult {
  const bag = BAG_TYPES.find((b) => b.id === input.bagTypeId);
  if (!bag) throw new Error('Select a bag type.');

  const reuseTimes = parsePos(input.reuseTimes, 'number of times reused');
  const thrownPerWeek = parsePos(
    input.thrownPerWeek,
    'bags thrown away every week',
  );

  const factorA = BREAK_EVEN_VS_PLASTIC[input.bagTypeId];
  const equivalences = (Object.keys(BREAK_EVEN_VS_PLASTIC) as BagTypeId[])
    .filter((id) => id !== input.bagTypeId)
    .map((id) => {
      const name = BAG_TYPES.find((b) => b.id === id)!.name;
      const uses = reuseTimes * (BREAK_EVEN_VS_PLASTIC[id] / factorA);
      return {
        id,
        name,
        usesForEquivalentFootprint: round(uses, 2),
      };
    });

  const bagsPerYear = round(thrownPerWeek * WEEKS_PER_YEAR, 1);

  const lines = equivalences
    .map((e) => `${e.name}: ${e.usesForEquivalentFootprint}`)
    .join('; ');

  return {
    bagName: bag.name,
    reuseTimes,
    equivalences,
    bagsPerYear,
    interpretation: `For carbon footprint ≈ one ${bag.name} used ${reuseTimes}×, equivalent uses — ${lines}. At ${thrownPerWeek}/week you discard ~${bagsPerYear}/year.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
