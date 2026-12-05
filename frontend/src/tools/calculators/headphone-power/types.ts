/**
 * Headphone Power Calculator — impedance, sensitivity (mW or V), target SPL,
 * optional amp capability, damping factor.
 */

export type SensitivityType = 'db-spl-mw' | 'db-spl-v';

export type PowerUnit = 'mW' | 'W';
export type CurrentUnit = 'mA' | 'A';

export const MODEL_NOTE =
  'Required electrical power uses headphone impedance and sensitivity. dB SPL / 1 mW: P_mW = 10^((L−S)/10). dB SPL / 1 V: V = 10^((L−Sv)/20), then P = V²/R. Optional headroom multiplies power by 10^(H/10). Amp sufficiency compares available power (stated, or from V/I) to required power; damping factor = R_load / R_out.';

export const DISCLAIMER =
  'Educational audio-engineering helper only—not medical hearing advice, product certification, or a guarantee of amplifier compatibility. Respect safe listening levels.';

export const SENSITIVITY_OPTIONS: readonly {
  value: SensitivityType;
  label: string;
}[] = [
  { value: 'db-spl-mw', label: 'dB SPL / 1 mW' },
  { value: 'db-spl-v', label: 'dB SPL / 1 V' },
];

export interface HeadphonePowerInput {
  impedance: string;
  sensitivityMw: string;
  sensitivityV: string;
  sensitivityType: SensitivityType;
  targetLoudness: string;
  headroomDb: string;
  ampPower: string;
  ampPowerUnit: PowerUnit;
  ampVoltage: string;
  ampCurrent: string;
  ampCurrentUnit: CurrentUnit;
  ampOutputImpedance: string;
}

export interface HeadphonePowerResult {
  impedanceOhm: number;
  sensitivityType: SensitivityType;
  sensitivityUsed: number;
  equivalentSensitivityMw: number;
  equivalentSensitivityV: number;
  targetLoudnessDb: number;
  headroomDb: number;
  requiredPowerMw: number;
  requiredPowerW: number;
  requiredPowerWithHeadroomMw: number;
  requiredVoltageRms: number;
  requiredCurrentMa: number;
  availablePowerMw: number | null;
  availablePowerSource: string | null;
  amplifierSufficient: boolean | null;
  powerRatio: number | null;
  dampingFactor: number | null;
  statusLabel: string;
  modelNote: string;
  disclaimer: string;
}

export type HeadphonePowerFieldErrors = {
  form?: string;
  impedance?: string;
  sensitivityMw?: string;
  sensitivityV?: string;
  targetLoudness?: string;
  headroomDb?: string;
  ampPower?: string;
  ampVoltage?: string;
  ampCurrent?: string;
  ampOutputImpedance?: string;
};

export function createEmptyInput(): HeadphonePowerInput {
  return {
    impedance: '32',
    sensitivityMw: '100',
    sensitivityV: '',
    sensitivityType: 'db-spl-mw',
    targetLoudness: '100',
    headroomDb: '3',
    ampPower: '',
    ampPowerUnit: 'mW',
    ampVoltage: '',
    ampCurrent: '',
    ampCurrentUnit: 'mA',
    ampOutputImpedance: '',
  };
}

export function createBlankInput(): HeadphonePowerInput {
  return {
    impedance: '',
    sensitivityMw: '',
    sensitivityV: '',
    sensitivityType: 'db-spl-mw',
    targetLoudness: '',
    headroomDb: '',
    ampPower: '',
    ampPowerUnit: 'mW',
    ampVoltage: '',
    ampCurrent: '',
    ampCurrentUnit: 'mA',
    ampOutputImpedance: '',
  };
}
