/**
 * EUI Calculator – Energy Use Intensity (annual energy / floor area).
 * Lower EUI ≠ automatically better performance without context.
 */

export type EnergyUnit =
  | 'kWh'
  | 'MWh'
  | 'MJ'
  | 'GJ'
  | 'Btu'
  | 'kBtu'
  | 'MMBtu'
  | 'therm';

export type AreaUnit = 'm2' | 'ft2';

export type EUIUnit =
  | 'kWh/m2/year'
  | 'kWh/ft2/year'
  | 'kBtu/ft2/year'
  | 'MJ/m2/year'
  | 'GJ/m2/year';

export type CalcMode = 'eui' | 'energy' | 'area';

export type BuildingType =
  | 'residential'
  | 'office'
  | 'retail'
  | 'school'
  | 'hospital'
  | 'hotel'
  | 'restaurant'
  | 'warehouse'
  | 'mixed-use'
  | 'other';

export const ENERGY_UNIT_LABELS: Record<EnergyUnit, string> = {
  kWh: 'kWh/year',
  MWh: 'MWh/year',
  MJ: 'MJ/year',
  GJ: 'GJ/year',
  Btu: 'Btu/year',
  kBtu: 'kBtu/year',
  MMBtu: 'MMBtu/year',
  therm: 'Therms/year',
};

export const AREA_UNIT_LABELS: Record<AreaUnit, string> = {
  m2: 'm²',
  ft2: 'ft²',
};

export const EUI_UNIT_LABELS: Record<EUIUnit, string> = {
  'kWh/m2/year': 'kWh/m²/year',
  'kWh/ft2/year': 'kWh/ft²/year',
  'kBtu/ft2/year': 'kBtu/ft²/year',
  'MJ/m2/year': 'MJ/m²/year',
  'GJ/m2/year': 'GJ/m²/year',
};

export const MODE_LABELS: Record<CalcMode, string> = {
  eui: 'Calculate EUI',
  energy: 'Calculate annual energy',
  area: 'Calculate floor area',
};

export const BUILDING_TYPE_LABELS: Record<BuildingType, string> = {
  residential: 'Residential',
  office: 'Office',
  retail: 'Retail',
  school: 'School',
  hospital: 'Hospital',
  hotel: 'Hotel',
  restaurant: 'Restaurant',
  warehouse: 'Warehouse',
  'mixed-use': 'Mixed-use',
  other: 'Other',
};

export interface EuiInput {
  mode: CalcMode;
  annualEnergy: string;
  energyUnit: EnergyUnit;
  floorArea: string;
  areaUnit: AreaUnit;
  eui: string;
  euiUnit: EUIUnit;
  buildingType: BuildingType;
  showComparison: boolean;
  energyA: string;
  areaA: string;
  energyB: string;
  areaB: string;
  compareEnergyUnit: EnergyUnit;
  compareAreaUnit: AreaUnit;
  compareEuiUnit: EUIUnit;
  showSavings: boolean;
  currentEui: string;
  targetEui: string;
  savingsArea: string;
  savingsEuiUnit: EUIUnit;
  savingsAreaUnit: AreaUnit;
}

export interface ComparisonResult {
  euiA: number;
  euiB: number;
  absoluteDiff: number;
  percentDiff: number;
  unit: EUIUnit;
  interpretation: string;
}

export interface SavingsResult {
  currentEnergyKWh: number;
  targetEnergyKWh: number;
  deltaKWh: number;
  percentChange: number;
  isSavings: boolean;
  unitLabel: string;
}

export interface EuiResult {
  mode: CalcMode;
  annualEnergyKWh: number;
  floorAreaM2: number;
  euiKWhPerM2: number;
  euiKBtuPerFt2: number;
  euiMJPerM2: number;
  displayEui: number;
  displayEuiUnit: EUIUnit;
  displayEnergy: number;
  displayEnergyUnit: EnergyUnit;
  displayArea: number;
  displayAreaUnit: AreaUnit;
  comparison: ComparisonResult | null;
  savings: SavingsResult | null;
  buildingType: BuildingType;
  explanation: string;
  warnings: string[];
  formulaSteps: string[];
}

export type EuiFieldErrors = {
  annualEnergy?: string;
  floorArea?: string;
  eui?: string;
  energyA?: string;
  areaA?: string;
  energyB?: string;
  areaB?: string;
  currentEui?: string;
  targetEui?: string;
  savingsArea?: string;
  form?: string;
};

export function createEmptyInput(): EuiInput {
  return {
    mode: 'eui',
    annualEnergy: '200000',
    energyUnit: 'kBtu',
    floorArea: '10000',
    areaUnit: 'ft2',
    eui: '',
    euiUnit: 'kBtu/ft2/year',
    buildingType: 'office',
    showComparison: false,
    energyA: '100000',
    areaA: '2000',
    energyB: '80000',
    areaB: '2000',
    compareEnergyUnit: 'kWh',
    compareAreaUnit: 'm2',
    compareEuiUnit: 'kWh/m2/year',
    showSavings: false,
    currentEui: '100',
    targetEui: '75',
    savingsArea: '1000',
    savingsEuiUnit: 'kWh/m2/year',
    savingsAreaUnit: 'm2',
  };
}

export function createBlankInput(): EuiInput {
  return {
    ...createEmptyInput(),
    annualEnergy: '',
    floorArea: '',
    eui: '',
    energyA: '',
    areaA: '',
    energyB: '',
    areaB: '',
    currentEui: '',
    targetEui: '',
    savingsArea: '',
  };
}
