import type { PolicyId, RegionId } from './presets';

export type { PolicyId, RegionId };

export interface GlobalPlasticPolicyInput {
  regionId: RegionId | '';
  policyId: PolicyId | '';
  customCutPercent: string;
  useCustom: boolean;
}

export interface GlobalPlasticPolicyResult {
  regionName: string;
  wasteGeneratedMt: number;
  baselineCo2Mt: number;
  policyName: string;
  wasteCutMt: number;
  wasteAfterMt: number;
  co2AfterMt: number;
  co2AvoidedMt: number;
  oceanTonnesBaseline: number;
  oceanTonnesAvoided: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type GlobalPlasticPolicyFieldErrors = Partial<
  Record<keyof GlobalPlasticPolicyInput | 'form', string>
>;

export function createDefaultInput(): GlobalPlasticPolicyInput {
  return {
    regionId: '',
    policyId: '',
    customCutPercent: '30',
    useCustom: false,
  };
}

export function createEmptyInput(): GlobalPlasticPolicyInput {
  return createDefaultInput();
}
