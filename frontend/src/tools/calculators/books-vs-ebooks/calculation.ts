import type {
  BooksVsEbooksInput,
  BooksVsEbooksResult,
  EreaderDevice,
} from './types';

/**
 * Omni Books vs e-Books (metric):
 * device CF: e-paper 168, tablet 130, smartphone 55 kg CO₂
 * paper book 7.46, magazine 0.95, newspaper 0.62 kg CO₂ each
 * lifetime_count = (items/month)×12×lifetime_years
 * CO₂ reduction = Σ(paper_CF×lifetime_count) − device_CF
 * trees = (CO₂_reduction / lifetime_years) / (48×0.453592)
 * https://www.omnicalculator.com/ecology/books-vs-ebooks
 */

export const DEVICE_CARBON_KG: Record<EreaderDevice, number> = {
  epaper: 168,
  tablet: 130,
  phone: 55,
};

export const BOOK_CARBON_KG = 7.46;
export const MAGAZINE_CARBON_KG = 0.95;
export const NEWSPAPER_CARBON_KG = 0.62;
export const LB_TO_KG = 0.453592;
export const TREE_LB_CO2_PER_YEAR = 48;

function round(n: number, d = 4): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parseNonNeg(raw: string, label: string, required: boolean): number {
  const t = raw.trim();
  if (!t) {
    if (required) throw new Error(`Enter ${label}.`);
    return 0;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) {
    throw new Error(`${label} must be ≥ 0.`);
  }
  return n;
}

export function calculateBooksVsEbooks(
  input: BooksVsEbooksInput,
): BooksVsEbooksResult {
  const lifetime = parseNonNeg(input.lifetimeYears, 'e-reader lifetime', true);
  if (!(lifetime > 0)) throw new Error('E-reader lifetime must be positive.');

  const booksPerMonth = parseNonNeg(
    input.booksPerMonth,
    'books per month',
    true,
  );
  const magPerMonth = input.magazines
    ? parseNonNeg(input.magazinesPerMonth, 'magazines per month', true)
    : 0;
  const newsPerMonth = input.newspapers
    ? parseNonNeg(input.newspapersPerMonth, 'newspapers per month', true)
    : 0;

  const lifetimeBooks = booksPerMonth * 12 * lifetime;
  const lifetimeMagazines = input.magazines ? magPerMonth * 12 * lifetime : 0;
  const lifetimeNewspapers = input.newspapers
    ? newsPerMonth * 12 * lifetime
    : 0;

  const deviceCarbonKg = DEVICE_CARBON_KG[input.device];
  const co2ReductionKg =
    BOOK_CARBON_KG * lifetimeBooks +
    MAGAZINE_CARBON_KG * lifetimeMagazines +
    NEWSPAPER_CARBON_KG * lifetimeNewspapers -
    deviceCarbonKg;

  const treesEquivalent =
    co2ReductionKg / lifetime / (TREE_LB_CO2_PER_YEAR * LB_TO_KG);

  return {
    lifetimeBooks: round(lifetimeBooks, 2),
    lifetimeMagazines: round(lifetimeMagazines, 2),
    lifetimeNewspapers: round(lifetimeNewspapers, 2),
    deviceCarbonKg,
    co2ReductionKg: round(co2ReductionKg, 2),
    treesEquivalent: round(treesEquivalent, 4),
    interpretation: `≈ ${round(co2ReductionKg, 2)} kg CO₂ change vs paper; ~${round(treesEquivalent, 2)} planted-tree-years equivalent.`,
    sourceNote:
      'Omni Books vs e-Books: device 168/130/55 kg; book 7.46, magazine 0.95, newspaper 0.62 kg; trees via 48 lb CO₂/yr.',
    disclaimer:
      'LCA estimate with Omni factors — grid mix, printing, and use-phase assumptions vary.',
  };
}
