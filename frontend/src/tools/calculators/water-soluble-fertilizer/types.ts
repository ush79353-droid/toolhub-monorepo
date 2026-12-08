import type { DesiredElement } from './presets';
import { findPreset } from './presets';

export type LabelType = 'npk' | 'elemental';

export interface WaterSolubleFertilizerInput {
  presetId: string;
  labelType: LabelType;
  labelN: string;
  labelP: string;
  labelK: string;
  ca: string;
  mg: string;
  fe: string;
  s: string;
  mn: string;
  zn: string;
  cu: string;
  mo: string;
  b: string;
  desiredElement: DesiredElement;
  targetPpm: string;
  volumeL: string;
}

export interface WaterSolubleFertilizerResult {
  elementalN: number;
  elementalP: number;
  elementalK: number;
  elementalSum: number;
  impossibleComposition: boolean;
  fertilizerRateMgPerL: number | null;
  fertilizerWeightG: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type WaterSolubleFertilizerFieldErrors = Partial<
  Record<keyof WaterSolubleFertilizerInput | 'form', string>
>;

export function createDefaultInput(): WaterSolubleFertilizerInput {
  const p = findPreset('20-20-20')!;
  return {
    presetId: '20-20-20',
    labelType: 'npk',
    labelN: String(p.labelN),
    labelP: String(p.labelP),
    labelK: String(p.labelK),
    ca: '',
    mg: '',
    fe: '',
    s: '',
    mn: '',
    zn: '',
    cu: '',
    mo: '',
    b: '',
    desiredElement: '',
    targetPpm: '',
    volumeL: '',
  };
}

export function createEmptyInput(): WaterSolubleFertilizerInput {
  return {
    ...createDefaultInput(),
    labelN: '',
    labelP: '',
    labelK: '',
    desiredElement: '',
    targetPpm: '',
    volumeL: '',
  };
}
