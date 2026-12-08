/**
 * Resistor Calculator — color code, series, parallel, conductor resistance.
 */

export type BandCount = 3 | 4 | 5 | 6;

export type ResistorColor =
  | 'black'
  | 'brown'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'blue'
  | 'violet'
  | 'grey'
  | 'white'
  | 'gold'
  | 'silver'
  | 'none';

export type LengthUnit = 'm' | 'cm' | 'mm' | 'km' | 'ft' | 'in';
export type DiameterUnit = 'm' | 'cm' | 'mm' | 'in';

export type ConductorMaterial =
  | 'copper'
  | 'aluminum'
  | 'silver'
  | 'gold'
  | 'iron'
  | 'brass'
  | 'tungsten'
  | 'nichrome'
  | 'custom';

export interface ColorCodeInput {
  bandCount: BandCount;
  band1: ResistorColor;
  band2: ResistorColor;
  band3: ResistorColor;
  multiplier: ResistorColor;
  tolerance: ResistorColor;
  tempCoeff: ResistorColor;
}

export interface SeriesParallelInput {
  valuesText: string;
}

export interface ConductorInput {
  length: string;
  lengthUnit: LengthUnit;
  diameter: string;
  diameterUnit: DiameterUnit;
  conductivity: string;
  material: ConductorMaterial;
}

export interface ResistorCalculatorInput {
  color: ColorCodeInput;
  parallel: SeriesParallelInput;
  series: SeriesParallelInput;
  conductor: ConductorInput;
}

export interface ColorCodeResult {
  resistanceOhms: number;
  resistanceFormatted: string;
  tolerancePercent: number | null;
  toleranceLabel: string;
  minOhms: number | null;
  maxOhms: number | null;
  minFormatted: string | null;
  maxFormatted: string | null;
  tempCoeffPpm: number | null;
  tempCoeffLabel: string | null;
  bandSummary: string;
  summaryText: string;
  explanation: string;
}

export interface NetworkResult {
  mode: 'series' | 'parallel';
  values: number[];
  totalOhms: number;
  totalFormatted: string;
  formula: string;
  steps: string;
  summaryText: string;
  explanation: string;
}

export interface ConductorResult {
  material: ConductorMaterial;
  lengthM: number;
  diameterM: number;
  areaM2: number;
  conductivity: number;
  resistanceOhms: number;
  resistanceFormatted: string;
  summaryText: string;
  explanation: string;
}

export interface ResistorFieldErrors {
  form?: string;
  color?: string;
  parallel?: string;
  series?: string;
  length?: string;
  diameter?: string;
  conductivity?: string;
}

export const MODEL_NOTE =
  'IEC resistor color codes, series/parallel network formulas, and R = L/(σ·A) for round conductors. Conductivity values are approximate room-temperature references.';

export const DISCLAIMER =
  'Educational electronics aid only—not a substitute for datasheet values, lab measurement, or professional circuit design.';

export const GUIDANCE_NOTE =
  'Four independent tools: color-code bands, parallel network, series network, and round-conductor resistance.';

/** Approximate conductivity at ~20 °C (S/m). */
export const MATERIAL_CONDUCTIVITY: Readonly<
  Record<Exclude<ConductorMaterial, 'custom'>, number>
> = {
  copper: 59_600_000,
  aluminum: 37_700_000,
  silver: 63_000_000,
  gold: 41_000_000,
  iron: 10_000_000,
  brass: 15_900_000,
  tungsten: 17_900_000,
  nichrome: 1_100_000,
};

export const MATERIAL_OPTIONS: readonly {
  value: ConductorMaterial;
  label: string;
}[] = [
  { value: 'copper', label: 'Copper' },
  { value: 'aluminum', label: 'Aluminum' },
  { value: 'silver', label: 'Silver' },
  { value: 'gold', label: 'Gold' },
  { value: 'iron', label: 'Iron' },
  { value: 'brass', label: 'Brass' },
  { value: 'tungsten', label: 'Tungsten' },
  { value: 'nichrome', label: 'Nichrome' },
  { value: 'custom', label: 'Custom (manual σ)' },
];

export function createDefaultColorInput(): ColorCodeInput {
  return {
    bandCount: 4,
    band1: 'yellow',
    band2: 'violet',
    band3: 'black',
    multiplier: 'red',
    tolerance: 'gold',
    tempCoeff: 'brown',
  };
}

export function createDefaultParallelInput(): SeriesParallelInput {
  return { valuesText: '10, 20, 30' };
}

export function createDefaultSeriesInput(): SeriesParallelInput {
  return { valuesText: '10, 20, 30' };
}

export function createDefaultConductorInput(): ConductorInput {
  return {
    length: '100',
    lengthUnit: 'm',
    diameter: '0.05',
    diameterUnit: 'cm',
    conductivity: String(MATERIAL_CONDUCTIVITY.copper),
    material: 'copper',
  };
}

export function createDefaultInput(): ResistorCalculatorInput {
  return {
    color: createDefaultColorInput(),
    parallel: createDefaultParallelInput(),
    series: createDefaultSeriesInput(),
    conductor: createDefaultConductorInput(),
  };
}

export function createEmptyInput(): ResistorCalculatorInput {
  return createDefaultInput();
}

export function createBlankColorInput(): ColorCodeInput {
  return createDefaultColorInput();
}

export function createBlankParallelInput(): SeriesParallelInput {
  return { valuesText: '' };
}

export function createBlankSeriesInput(): SeriesParallelInput {
  return { valuesText: '' };
}

export function createBlankConductorInput(): ConductorInput {
  return {
    ...createDefaultConductorInput(),
    length: '',
    diameter: '',
    conductivity: '',
  };
}
