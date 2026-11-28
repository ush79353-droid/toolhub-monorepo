/** China CDC Feb 2020 CFR explainer — marginal tables only. */

export type Sex = 'female' | 'male';
export type YesNo = 'yes' | 'no';
export type ChartMode = 'age' | 'sex' | 'comorbidities';

export interface Covid19MortalityRiskInput {
  ageRaw: string;
  sex: Sex;
  cardiovascular: YesNo;
  diabetes: YesNo;
  respiratory: YesNo;
  hypertension: YesNo;
  malignancy: YesNo;
  chartMode: ChartMode;
}

export interface CfrBar {
  label: string;
  cfrPercent: number;
  cases: number | null;
  deaths: number | null;
  highlight?: boolean;
}

export interface Covid19MortalityRiskResult {
  ageBandLabel: string | null;
  ageCfrPercent: number | null;
  sexCfrPercent: number;
  comorbidityBars: CfrBar[];
  chartBars: CfrBar[];
  notes: string[];
  disclaimer: string;
  sourceNote: string;
}

export type Covid19MortalityRiskFieldErrors = {
  ageRaw?: string;
};

export function createDefaultInput(): Covid19MortalityRiskInput {
  return {
    ageRaw: '',
    sex: 'female',
    cardiovascular: 'no',
    diabetes: 'no',
    respiratory: 'no',
    hypertension: 'no',
    malignancy: 'no',
    chartMode: 'age',
  };
}

export function createEmptyInput(): Covid19MortalityRiskInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: Covid19MortalityRiskInput,
  b: Covid19MortalityRiskInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
