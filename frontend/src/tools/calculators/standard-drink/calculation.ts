import {
  BEVERAGE_PRESETS,
  COCKTAIL_PRESETS,
  type StandardDrinkInput,
  type StandardDrinkRegion,
  type StandardDrinkResult,
  type VolumeUnit,
} from './types';

/** Ethanol density at ~20°C (g/mL). */
export const ETHANOL_DENSITY_G_PER_ML = 0.789;

export const FL_OZ_TO_ML = 29.5735295625;

/** US Dietary Guidelines standard drink ≈ 14 g. */
export const US_STANDARD_DRINK_GRAMS = 14;

/**
 * Canada’s official standard drink is 13.45 g (17.05 mL) ethanol.
 * Grouped USA/Canada mode uses 14 g — labeled approximation (prompt).
 */
export const CANADA_OFFICIAL_STANDARD_DRINK_GRAMS = 13.45;

/** Australia / New Zealand standard drink = 10 g. */
export const AU_NZ_STANDARD_DRINK_GRAMS = 10;

export function gramsPerStandardDrink(region: StandardDrinkRegion): number {
  return region === 'au_nz' ? AU_NZ_STANDARD_DRINK_GRAMS : US_STANDARD_DRINK_GRAMS;
}

export function regionNote(region: StandardDrinkRegion): string {
  if (region === 'au_nz') {
    return 'Australia/New Zealand standard drink = 10 g pure alcohol.';
  }
  return `USA/Canada mode uses ${US_STANDARD_DRINK_GRAMS} g (US Dietary Guidelines). Canada’s official definition is ${CANADA_OFFICIAL_STANDARD_DRINK_GRAMS} g — grouped approximation.`;
}

export function volumeToMl(volume: number, unit: VolumeUnit): number {
  return unit === 'fl_oz' ? volume * FL_OZ_TO_ML : volume;
}

export function ethanolGramsFromVolumeAbv(
  volumeMl: number,
  abvPercent: number,
  count = 1,
): number {
  return volumeMl * (abvPercent / 100) * ETHANOL_DENSITY_G_PER_ML * count;
}

export function roundDrinks(n: number): number {
  return Math.round(n * 100) / 100;
}

function parseCount(raw: string): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return 0;
  return n;
}

export function calculateStandardDrinks(
  input: StandardDrinkInput,
): StandardDrinkResult {
  const gps = gramsPerStandardDrink(input.region);
  let total = 0;

  const counts: Record<string, number> = {
    regularBeer: parseCount(input.regularBeerCount),
    pintBeer: parseCount(input.pintBeerCount),
    bomberBeer: parseCount(input.bomberBeerCount),
    wine: parseCount(input.wineCount),
    maltLiquor: parseCount(input.maltLiquorCount),
    spirit: parseCount(input.spiritCount),
  };

  for (const preset of BEVERAGE_PRESETS) {
    const c = counts[preset.id] ?? 0;
    const ml = preset.volumeFlOz * FL_OZ_TO_ML;
    total += ethanolGramsFromVolumeAbv(ml, preset.abvPercent, c);
  }

  const cocktailCounts: Record<string, number> = {
    margarita: parseCount(input.margaritaCount),
    martini: parseCount(input.martiniCount),
    mojito: parseCount(input.mojitoCount),
    rumCoke: parseCount(input.rumCokeCount),
    vodkaTonic: parseCount(input.vodkaTonicCount),
  };
  for (const c of COCKTAIL_PRESETS) {
    total += c.ethanolGrams * (cocktailCounts[c.id] ?? 0);
  }

  let customEthanolGrams = 0;
  const customVol = Number(input.customVolumeRaw);
  const customAbv = Number(input.customAbvRaw);
  const customCount = parseCount(input.customCountRaw || '1');
  if (
    Number.isFinite(customVol) &&
    customVol > 0 &&
    Number.isFinite(customAbv) &&
    customAbv >= 0
  ) {
    const ml = volumeToMl(customVol, input.customVolumeUnit);
    customEthanolGrams = ethanolGramsFromVolumeAbv(ml, customAbv, customCount);
    total += customEthanolGrams;
  }

  return {
    region: input.region,
    gramsPerStandardDrink: gps,
    totalEthanolGrams: Math.round(total * 100) / 100,
    standardDrinks: roundDrinks(total / gps),
    customEthanolGrams: Math.round(customEthanolGrams * 100) / 100,
    customStandardDrinks: roundDrinks(customEthanolGrams / gps),
    regionNote: regionNote(input.region),
  };
}
