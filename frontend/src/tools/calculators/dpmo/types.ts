/**
 * DPMO Calculator — Defects Per Million Opportunities + DPO/DPU + optional sigma (1.5 shift).
 */

export const MODEL_NOTE =
  'DPMO = (defects ÷ (units × opportunities per unit)) × 1,000,000. DPO = defects ÷ total opportunities. DPU = defects ÷ units. Estimated sigma uses Φ⁻¹(1 − DPMO/1e6) + 1.5 (conventional long-term shift)—not a universal quality certificate.';

export const DISCLAIMER =
  'Quality planning metric only. Defect ≠ defective unit. Sigma level depends on the chosen statistical convention and sample definition.';

export const GUIDANCE_NOTE =
  'Enter defects found, units inspected, and opportunities per unit. Review DPMO, DPO, DPU, and the optional estimated sigma level.';

export type QualityBand =
  | 'very-low'
  | 'low'
  | 'moderate'
  | 'high'
  | 'very-high';

export interface DpmoInput {
  defects: string;
  units: string;
  opportunitiesPerUnit: string;
}

export interface DpmoResult {
  defects: number;
  units: number;
  opportunitiesPerUnit: number;
  totalOpportunities: number;
  dpmo: number;
  dpo: number;
  dpu: number;
  defectPercentage: number;
  defectFreePercentage: number;
  defectsPerMillion: number;
  sigmaLevel: number | null;
  sigmaNote: string;
  qualityBand: QualityBand;
  qualityLabel: string;
  qualityExplanation: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type DpmoFieldErrors = {
  form?: string;
  defects?: string;
  units?: string;
  opportunitiesPerUnit?: string;
};

export function createEmptyInput(): DpmoInput {
  return {
    defects: '20',
    units: '10000',
    opportunitiesPerUnit: '5',
  };
}

export function createBlankInput(): DpmoInput {
  return {
    defects: '',
    units: '',
    opportunitiesPerUnit: '',
  };
}
