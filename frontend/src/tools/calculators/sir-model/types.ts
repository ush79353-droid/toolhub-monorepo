/** Closed-population educational SIR model. */

export type DiseasePreset = 'commonCold' | 'influenza' | 'genericR03';
export type ChartSeries = 'all' | 'susceptible' | 'infected' | 'recovered';

export interface SirInput {
  populationRaw: string;
  susceptiblePercentRaw: string;
  infectedPercentRaw: string;
  recoveredPercentRaw: string;
  disease: DiseasePreset;
  daysRaw: string;
  chartSeries: ChartSeries;
}

export interface SirPoint {
  day: number;
  S: number;
  I: number;
  R: number;
}

export interface SirResult {
  points: SirPoint[];
  beta: number;
  gamma: number;
  r0: number;
  diseaseLabel: string;
  peakInfected: number;
  peakDay: number;
  disclaimer: string;
  sourceNote: string;
}

export type SirFieldErrors = {
  populationRaw?: string;
  susceptiblePercentRaw?: string;
  infectedPercentRaw?: string;
  recoveredPercentRaw?: string;
  daysRaw?: string;
  compartments?: string;
};

export function createDefaultInput(): SirInput {
  return {
    populationRaw: '100',
    susceptiblePercentRaw: '99.8',
    infectedPercentRaw: '0.2',
    recoveredPercentRaw: '0',
    disease: 'commonCold',
    daysRaw: '200',
    chartSeries: 'all',
  };
}

export function createEmptyInput(): SirInput {
  return {
    populationRaw: '',
    susceptiblePercentRaw: '',
    infectedPercentRaw: '',
    recoveredPercentRaw: '',
    disease: 'commonCold',
    daysRaw: '',
    chartSeries: 'all',
  };
}

export function inputsEqual(a: SirInput, b: SirInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
