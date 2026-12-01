export type StandardDrinkRegion = 'us_canada' | 'au_nz';

export type VolumeUnit = 'mL' | 'fl_oz';

export interface BeveragePreset {
  readonly id: string;
  readonly label: string;
  readonly volumeFlOz: number;
  readonly abvPercent: number;
}

export interface CocktailPreset {
  readonly id: string;
  readonly label: string;
  /** Approximate ethanol grams per serving (recipe average). */
  readonly ethanolGrams: number;
}

export interface StandardDrinkInput {
  region: StandardDrinkRegion;
  regularBeerCount: string;
  pintBeerCount: string;
  bomberBeerCount: string;
  wineCount: string;
  maltLiquorCount: string;
  spiritCount: string;
  margaritaCount: string;
  martiniCount: string;
  mojitoCount: string;
  rumCokeCount: string;
  vodkaTonicCount: string;
  customVolumeRaw: string;
  customVolumeUnit: VolumeUnit;
  customAbvRaw: string;
  customCountRaw: string;
}

export interface StandardDrinkResult {
  region: StandardDrinkRegion;
  gramsPerStandardDrink: number;
  totalEthanolGrams: number;
  standardDrinks: number;
  customEthanolGrams: number;
  customStandardDrinks: number;
  regionNote: string;
}

export type StandardDrinkFieldErrors = {
  form?: string;
  customVolumeRaw?: string;
  customAbvRaw?: string;
  customCountRaw?: string;
};

export const BEVERAGE_PRESETS: readonly BeveragePreset[] = [
  { id: 'regularBeer', label: 'Regular beer (12 fl oz)', volumeFlOz: 12, abvPercent: 5 },
  { id: 'pintBeer', label: 'Pint of beer (16 fl oz)', volumeFlOz: 16, abvPercent: 5 },
  { id: 'bomberBeer', label: 'Bomber of beer (22 fl oz)', volumeFlOz: 22, abvPercent: 5 },
  { id: 'wine', label: 'Glass of wine (5 fl oz)', volumeFlOz: 5, abvPercent: 12 },
  { id: 'maltLiquor', label: 'Malt liquor (8–9 fl oz)', volumeFlOz: 8.5, abvPercent: 7 },
  { id: 'spirit', label: 'Jigger of spirit (1.5 fl oz)', volumeFlOz: 1.5, abvPercent: 40 },
] as const;

/** Cocktail ethanol grams from typical bar recipes (educational averages). */
export const COCKTAIL_PRESETS: readonly CocktailPreset[] = [
  { id: 'margarita', label: 'Margarita', ethanolGrams: 18.9 },
  { id: 'martini', label: 'Martini', ethanolGrams: 22.1 },
  { id: 'mojito', label: 'Mojito', ethanolGrams: 15.8 },
  { id: 'rumCoke', label: 'Rum & coke', ethanolGrams: 15.8 },
  { id: 'vodkaTonic', label: 'Vodka & tonic', ethanolGrams: 15.8 },
] as const;

export function createEmptyInput(): StandardDrinkInput {
  return {
    region: 'us_canada',
    regularBeerCount: '0',
    pintBeerCount: '0',
    bomberBeerCount: '0',
    wineCount: '0',
    maltLiquorCount: '0',
    spiritCount: '0',
    margaritaCount: '0',
    martiniCount: '0',
    mojitoCount: '0',
    rumCokeCount: '0',
    vodkaTonicCount: '0',
    customVolumeRaw: '',
    customVolumeUnit: 'mL',
    customAbvRaw: '',
    customCountRaw: '1',
  };
}

export function createDefaultInput(): StandardDrinkInput {
  return createEmptyInput();
}

export function inputsEqual(
  a: StandardDrinkInput,
  b: StandardDrinkInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
