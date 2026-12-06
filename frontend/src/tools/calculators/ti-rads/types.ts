/** ACR TI-RADS (2017) thyroid nodule ultrasound score — educational. */

export type CompositionChoice = 'cystic_spongiform' | 'mixed' | 'solid' | null;
export type EchogenicityChoice =
  | 'anechoic'
  | 'hyper_iso'
  | 'hypoechoic'
  | 'very_hypoechoic'
  | null;
export type ShapeChoice = 'wider' | 'taller' | null;
export type MarginChoice = 'smooth' | 'lobulated' | 'ete' | null;

/** ACR echogenic foci may accumulate; none/comet-tail is exclusive. */
export interface EchogenicFociFlags {
  noneOrCometTail: boolean;
  macrocalcifications: boolean;
  rimCalcifications: boolean;
  punctate: boolean;
}

export type TiradsLevel = 'TR1' | 'TR2' | 'TR3' | 'TR4' | 'TR5';

export interface TiradsInput {
  composition: CompositionChoice;
  echogenicity: EchogenicityChoice;
  shape: ShapeChoice;
  margin: MarginChoice;
  foci: EchogenicFociFlags;
}

export interface TiradsResult {
  totalPoints: number;
  level: TiradsLevel;
  levelLabel: string;
  malignancyRisk: string;
  recommendation: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type TiradsFieldErrors = {
  form?: string;
  composition?: string;
  echogenicity?: string;
  shape?: string;
  margin?: string;
  foci?: string;
};

export function createDefaultFoci(): EchogenicFociFlags {
  return {
    noneOrCometTail: false,
    macrocalcifications: false,
    rimCalcifications: false,
    punctate: false,
  };
}

export function createDefaultInput(): TiradsInput {
  return {
    composition: null,
    echogenicity: null,
    shape: null,
    margin: null,
    foci: createDefaultFoci(),
  };
}

export function createEmptyInput(): TiradsInput {
  return createDefaultInput();
}

export function inputsEqual(a: TiradsInput, b: TiradsInput): boolean {
  return (
    a.composition === b.composition &&
    a.echogenicity === b.echogenicity &&
    a.shape === b.shape &&
    a.margin === b.margin &&
    a.foci.noneOrCometTail === b.foci.noneOrCometTail &&
    a.foci.macrocalcifications === b.foci.macrocalcifications &&
    a.foci.rimCalcifications === b.foci.rimCalcifications &&
    a.foci.punctate === b.foci.punctate
  );
}
