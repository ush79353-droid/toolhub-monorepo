/** LRINEC score (Wong et al.) — laboratory risk indicator. */

export type CrpBand = 'lt150' | 'ge150';
export type WbcBand = 'lt15' | '15to25' | 'gt25';
export type HbBand = 'gt135' | '11to135' | 'lt11';
export type NaBand = 'ge135' | 'lt135';
export type CrBand = 'le16' | 'gt16';
export type GlucoseBand = 'le180' | 'gt180';

export interface LrinecInput {
  crp: CrpBand;
  wbc: WbcBand;
  hemoglobin: HbBand;
  sodium: NaBand;
  creatinine: CrBand;
  glucose: GlucoseBand;
}

export type LrinecRisk = 'low' | 'moderate' | 'high';

export interface LrinecResult {
  totalScore: number;
  risk: LrinecRisk;
  interpretation: string;
  disclaimer: string;
  sourceNote: string;
}

export type LrinecFieldErrors = Record<string, never>;

/** Screenshot default: CRP ≥150 only → score 4. */
export function createDefaultInput(): LrinecInput {
  return {
    crp: 'ge150',
    wbc: 'lt15',
    hemoglobin: 'gt135',
    sodium: 'ge135',
    creatinine: 'le16',
    glucose: 'le180',
  };
}

export function createEmptyInput(): LrinecInput {
  return createDefaultInput();
}

export function inputsEqual(a: LrinecInput, b: LrinecInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
