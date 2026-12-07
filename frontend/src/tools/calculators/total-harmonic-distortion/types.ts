/**
 * Total Harmonic Distortion Calculator — THD% ↔ attenuation dB.
 */

export type EditedField = 'attenuationDb' | 'thdPercent' | null;

export const MODEL_NOTE =
  'Uses the amplitude-ratio identity A_dB = 20·log₁₀(THD/100) and its inverse. This converts a THD percentage to/from a logarithmic attenuation; it does not measure individual harmonic voltages (and is not THD+N).';

export const DISCLAIMER =
  'Educational converter for the THD↔dB amplitude-ratio relationship. Real audio specs depend on level, bandwidth, and method—THD alone does not define perceived sound quality.';

export const GUIDANCE_NOTE =
  'Enter either distortion attenuation (dB) or THD (%). The other field updates automatically. Zero THD is shown as a zero-distortion state (not −∞ dB).';

export interface ThdInput {
  attenuationDb: string;
  thdPercent: string;
  lastEdited: EditedField;
}

export interface ThdResult {
  attenuationDb: number | null;
  thdPercent: number | null;
  /** True when THD is exactly 0% (no finite dB). */
  zeroDistortion: boolean;
  statusLabel: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ThdFieldErrors = {
  attenuationDb?: string;
  thdPercent?: string;
  form?: string;
};

export function createEmptyInput(): ThdInput {
  return {
    attenuationDb: '',
    thdPercent: '',
    lastEdited: null,
  };
}

export function createBlankInput(): ThdInput {
  return createEmptyInput();
}

export function inputsEqual(a: ThdInput, b: ThdInput): boolean {
  return (
    a.attenuationDb === b.attenuationDb && a.thdPercent === b.thdPercent
  );
}
