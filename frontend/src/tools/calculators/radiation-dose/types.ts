/** Annual personal radiation dose estimate (educational mrem sum). */

export type DistanceUnit = 'mi' | 'km';

export type XrayKind = 'dental' | 'chest' | 'other';

export interface RadiationDoseInput {
  internalMrem: string;
  cosmicMrem: string;
  terrestrialMrem: string;
  cigarettesPerDay: string;
  nearNuclear: boolean;
  nearCoal: boolean;
  stoneHouse: boolean;
  smokeDetector: boolean;
  porcelainDental: boolean;
  workerMrem: string;
  travelDistance: string;
  travelUnit: DistanceUnit;
  airportScreening: boolean;
  luggageXray: boolean;
  xrayCount: string;
  xrayKind: XrayKind;
  ctAbdomenCount: string;
  ctChestCount: string;
  ctHeadCount: string;
  mammogramCount: string;
  thyroidIodine: boolean;
}

export interface CategoryTotals {
  natural: number;
  everyday: number;
  travel: number;
  medical: number;
}

export interface RadiationDoseResult {
  totalMrem: number;
  totalMsv: number;
  formattedTotalMrem: string;
  formattedTotalMsv: string;
  categories: CategoryTotals;
  percents: CategoryTotals;
  usAverageMrem: number;
  vsUsAverage: 'lower' | 'equal' | 'higher';
  comparisonSentence: string;
  sourceNote: string;
  disclaimer: string;
}

export type RadiationDoseFieldErrors = {
  form?: string;
  internalMrem?: string;
  cosmicMrem?: string;
  terrestrialMrem?: string;
  cigarettesPerDay?: string;
  workerMrem?: string;
  travelDistance?: string;
  xrayCount?: string;
  ctAbdomenCount?: string;
  ctChestCount?: string;
  ctHeadCount?: string;
  mammogramCount?: string;
};

export function createDefaultInput(): RadiationDoseInput {
  return {
    internalMrem: '240',
    cosmicMrem: '26',
    terrestrialMrem: '21',
    cigarettesPerDay: '0',
    nearNuclear: false,
    nearCoal: false,
    stoneHouse: false,
    smokeDetector: false,
    porcelainDental: false,
    workerMrem: '0',
    travelDistance: '0',
    travelUnit: 'mi',
    airportScreening: false,
    luggageXray: false,
    xrayCount: '0',
    xrayKind: 'dental',
    ctAbdomenCount: '0',
    ctChestCount: '0',
    ctHeadCount: '0',
    mammogramCount: '0',
    thyroidIodine: false,
  };
}

export function createEmptyInput(): RadiationDoseInput {
  return {
    ...createDefaultInput(),
    internalMrem: '',
    cosmicMrem: '',
    terrestrialMrem: '',
    cigarettesPerDay: '',
    workerMrem: '',
    travelDistance: '',
    xrayCount: '',
    ctAbdomenCount: '',
    ctChestCount: '',
    ctHeadCount: '',
    mammogramCount: '',
  };
}

export function inputsEqual(a: RadiationDoseInput, b: RadiationDoseInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
