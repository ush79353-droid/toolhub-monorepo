/** Omni Zero Waste Christmas Tree / Christmas Tree Footprint presets. */

export type DesireMode = 'buy' | 'build';
export type BoughtTreeType = 'natural' | 'plastic';
export type DriveMode = 'drive' | 'walk';
export type EngineKind = 'petrol' | 'diesel';
export type EndOfLife =
  | 'landfill'
  | 'burned'
  | 'elephants'
  | 'replanted'
  | 'compost';
export type TreeSizeKey = 'small' | 'medium' | 'tall' | 'custom';
export type AltTreeType =
  | 'natural'
  | 'plastic'
  | 'book'
  | 'can'
  | 'floating'
  | 'cardboard'
  | 'succulent';
export type BuildTreeType = 'book' | 'can' | 'floating' | 'cardboard' | 'succulent';
export type PlasticSource = 'china' | 'local';
export type ShipLocation = 'usa' | 'australia' | 'canada' | 'uk' | 'custom';
export type EngineYearKey =
  | '2000'
  | '2001'
  | '2002'
  | '2003'
  | '2004'
  | '2005'
  | '2006'
  | '2007'
  | '2008'
  | '2009'
  | '2010'
  | '2011'
  | '2012'
  | '2013'
  | '2014'
  | '2015'
  | '2016';

export const NATURAL_SIZES: Record<
  Exclude<TreeSizeKey, 'custom'>,
  { heightIn: number; widthFt: number; plasticKg: number }
> = {
  small: { heightIn: 48, widthFt: 2.1325, plasticKg: 1.5 },
  medium: { heightIn: 84, widthFt: 4.667, plasticKg: 9.62 },
  tall: { heightIn: 144, widthFt: 8.01935, plasticKg: 23.6 },
};

export const BOOK_SIZES: Record<
  Exclude<TreeSizeKey, 'custom'>,
  { heightM: number; widthM: number }
> = {
  small: { heightM: 0.4826, widthM: 0.2591 },
  medium: { heightM: 0.762, widthM: 0.4572 },
  tall: { heightM: 0.9906, widthM: 0.762 },
};

export const ENGINE_CO2: Record<
  EngineYearKey,
  { petrol: number; diesel: number }
> = {
  '2000': { petrol: 177.4, diesel: 160.3 },
  '2001': { petrol: 175.3, diesel: 159.7 },
  '2002': { petrol: 173.5, diesel: 158.1 },
  '2003': { petrol: 171.7, diesel: 157.7 },
  '2004': { petrol: 170, diesel: 156.2 },
  '2005': { petrol: 168.1, diesel: 156.5 },
  '2006': { petrol: 164.9, diesel: 157.9 },
  '2007': { petrol: 161.6, diesel: 156.3 },
  '2008': { petrol: 156.6, diesel: 151.2 },
  '2009': { petrol: 147.6, diesel: 145.3 },
  '2010': { petrol: 142.5, diesel: 139.3 },
  '2011': { petrol: 137.6, diesel: 134.5 },
  '2012': { petrol: 133.7, diesel: 131.5 },
  '2013': { petrol: 128.5, diesel: 126.9 },
  '2014': { petrol: 125.6, diesel: 123.2 },
  '2015': { petrol: 122.5, diesel: 119.2 },
  '2016': { petrol: 95, diesel: 95 },
};

export const END_OF_LIFE_FACTOR: Record<EndOfLife, number> = {
  landfill: 2.35,
  burned: 0.35,
  elephants: 0.5,
  replanted: 0,
  compost: 0.00001,
};

export const SHIP_DISTANCES: Record<
  Exclude<ShipLocation, 'custom'>,
  { oceanKm: number; trainKm: number }
> = {
  usa: { oceanKm: 11242, trainKm: 2165 },
  australia: { oceanKm: 6619, trainKm: 1880 },
  canada: { oceanKm: 10660, trainKm: 2245 },
  uk: { oceanKm: 18577, trainKm: 222 },
};

/** kg CO₂ / ha / day (Omni default). */
export const TREE_PROD_AREA_KG_PER_HA_DAY = 5.4757;

export interface ChristmasTreeFootprintInput {
  desire: DesireMode;
  /** Buy: current tree type. */
  treeType: BoughtTreeType;
  treeSize: TreeSizeKey;
  customHeightM: string;
  customWidthM: string;
  customPlasticKg: string;
  treeDistanceKm: string;
  drive: DriveMode;
  pickupDistanceKm: string;
  engineType: EngineKind;
  engineYear: EngineYearKey;
  endOfLife: EndOfLife;
  landfillDistanceKm: string;
  plasticSource: PlasticSource;
  shipLocation: ShipLocation;
  customOceanKm: string;
  customTrainKm: string;
  reuseNextYear: boolean;
  /** Buy mode alternative (comparison). */
  altType: AltTreeType;
  altTreeSize: TreeSizeKey;
  altCustomHeightM: string;
  altCustomWidthM: string;
  altCustomPlasticKg: string;
  altTreeDistanceKm: string;
  altDrive: DriveMode;
  altPickupDistanceKm: string;
  altEngineType: EngineKind;
  altEngineYear: EngineYearKey;
  altEndOfLife: EndOfLife;
  altLandfillDistanceKm: string;
  altPlasticSource: PlasticSource;
  altShipLocation: ShipLocation;
  altCustomOceanKm: string;
  altCustomTrainKm: string;
  altReuseNextYear: boolean;
  /** Build / DIY size. */
  buildType: BuildTreeType;
  diySize: TreeSizeKey;
  diyCustomHeightM: string;
  diyCustomWidthM: string;
  hardbacksWide: boolean;
}

export interface EquivalencyLine {
  label: string;
  value: number;
}

export interface ChristmasTreeFootprintResult {
  currentKg: number;
  alternativeKg: number;
  savedKg: number;
  bookCount: number | null;
  differenceNote: string;
  equivalencies: EquivalencyLine[];
  interpretation: string;
  disclaimer: string;
  systemBoundary: string;
}

export type ChristmasTreeFootprintFieldErrors = Partial<
  Record<keyof ChristmasTreeFootprintInput | 'form', string>
>;

export function createDefaultInput(): ChristmasTreeFootprintInput {
  return {
    desire: 'buy',
    treeType: 'natural',
    treeSize: 'medium',
    customHeightM: '2.13',
    customWidthM: '1.42',
    customPlasticKg: '9.62',
    treeDistanceKm: '2',
    drive: 'drive',
    pickupDistanceKm: '5',
    engineType: 'petrol',
    engineYear: '2010',
    endOfLife: 'landfill',
    landfillDistanceKm: '40',
    plasticSource: 'china',
    shipLocation: 'usa',
    customOceanKm: '11242',
    customTrainKm: '2165',
    reuseNextYear: false,
    altType: 'book',
    altTreeSize: 'medium',
    altCustomHeightM: '2.13',
    altCustomWidthM: '1.42',
    altCustomPlasticKg: '9.62',
    altTreeDistanceKm: '2',
    altDrive: 'drive',
    altPickupDistanceKm: '5',
    altEngineType: 'petrol',
    altEngineYear: '2010',
    altEndOfLife: 'landfill',
    altLandfillDistanceKm: '40',
    altPlasticSource: 'china',
    altShipLocation: 'usa',
    altCustomOceanKm: '11242',
    altCustomTrainKm: '2165',
    altReuseNextYear: false,
    buildType: 'book',
    diySize: 'medium',
    diyCustomHeightM: '0.76',
    diyCustomWidthM: '0.46',
    hardbacksWide: false,
  };
}

export function createEmptyInput(): ChristmasTreeFootprintInput {
  return createDefaultInput();
}
