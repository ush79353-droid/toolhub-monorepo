/**
 * Cable Impedance Calculator — coaxial & idealized twisted-pair Z0, C′, L′, delay.
 */

export const MODEL_NOTE =
  'Coax: Z₀=(60/√εr)ln(D/d). Twisted pair (idealized two-wire): Z₀=(120/√εr)acosh(s/d). C′/L′/delay from TEM homogeneous dielectric. Cutoff N/A for these TEM models.';

export const DISCLAIMER =
  'Idealized lossless homogeneous-dielectric models. Real cables depend on frequency, losses, twist pitch, and construction. Twisted-pair equation is an approximation—not a universal commercial cable model.';

export const GUIDANCE_NOTE =
  'Select Coaxial or Twisted Pair, enter geometry (mm) and εr. Results update automatically. Defaults: coax d=1 mm, D=5 mm, εr=2.25.';

export type CableType = 'coaxial' | 'twisted-pair';

export interface CableImpedanceInput {
  propertiesOpen: boolean;
  resultsOpen: boolean;
  cableType: CableType;
  /** Coax: inner conductor diameter (mm). Twisted: conductor diameter (mm). */
  conductorDiameter: string;
  /** Coax: inner diameter of outer shield (mm). */
  shieldInnerDiameter: string;
  /** Twisted: center-to-center spacing (mm). */
  centerSpacing: string;
  relativePermittivity: string;
  /** Optional length (m) for total delay. */
  cableLength: string;
}

export interface CableImpedanceResult {
  cableType: CableType;
  impedanceOhm: number;
  capacitancePfPerM: number;
  inductanceUhPerM: number;
  delayNsPerM: number;
  velocityMs: number;
  totalDelayNs: number | null;
  cutoffLabel: string;
  formulaLabel: string;
  explanation: string;
  displayZ: string;
  displayC: string;
  displayL: string;
  displayDelay: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type CiFieldErrors = {
  form?: string;
  conductorDiameter?: string;
  shieldInnerDiameter?: string;
  centerSpacing?: string;
  relativePermittivity?: string;
  cableLength?: string;
};

export function createEmptyInput(): CableImpedanceInput {
  return {
    propertiesOpen: true,
    resultsOpen: true,
    cableType: 'coaxial',
    conductorDiameter: '1',
    shieldInnerDiameter: '5',
    centerSpacing: '1.5',
    relativePermittivity: '2.25',
    cableLength: '',
  };
}

export function createBlankInput(): CableImpedanceInput {
  return {
    ...createEmptyInput(),
    conductorDiameter: '',
    shieldInnerDiameter: '',
    centerSpacing: '',
    relativePermittivity: '',
    cableLength: '',
  };
}
