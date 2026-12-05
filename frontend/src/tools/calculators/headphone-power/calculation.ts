import type { HeadphonePowerResult, SensitivityType } from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';

export type { SensitivityType };

export type AmplifierCapability = {
  availablePowerMw: number | null;
  source: string | null;
};

/** P_mW = 10^((L − S_mw)/10) */
export function requiredPowerMwFromSensitivityMw(
  loudnessDb: number,
  sensitivityMw: number
): number {
  return 10 ** ((loudnessDb - sensitivityMw) / 10);
}

/** V = 10^((L − S_v)/20) */
export function requiredVoltageFromSensitivityV(
  loudnessDb: number,
  sensitivityV: number
): number {
  return 10 ** ((loudnessDb - sensitivityV) / 20);
}

/** P_mW = 1000 · V² / R */
export function powerMwFromVoltageRms(
  voltageRms: number,
  impedanceOhm: number
): number {
  if (impedanceOhm <= 0) throw new Error('Invalid impedance');
  return (1000 * voltageRms * voltageRms) / impedanceOhm;
}

/** V = √(P · R) with P in watts */
export function voltageRmsFromPowerMw(
  powerMw: number,
  impedanceOhm: number
): number {
  if (impedanceOhm <= 0) throw new Error('Invalid impedance');
  return Math.sqrt((powerMw / 1000) * impedanceOhm);
}

/** I (A) = V / R */
export function currentAmpsFromVoltage(
  voltageRms: number,
  impedanceOhm: number
): number {
  if (impedanceOhm <= 0) throw new Error('Invalid impedance');
  return voltageRms / impedanceOhm;
}

/** P_mW = 1000 · I² · R with I in amps */
export function powerMwFromCurrentAmps(
  currentAmps: number,
  impedanceOhm: number
): number {
  if (impedanceOhm <= 0) throw new Error('Invalid impedance');
  return 1000 * currentAmps * currentAmps * impedanceOhm;
}

/** S_v = S_mw + 10·log10(1000/R) */
export function convertSensitivityMwToV(
  sensitivityMw: number,
  impedanceOhm: number
): number {
  if (impedanceOhm <= 0) throw new Error('Invalid impedance');
  return sensitivityMw + 10 * Math.log10(1000 / impedanceOhm);
}

/** S_mw = S_v − 10·log10(1000/R) */
export function convertSensitivityVToMw(
  sensitivityV: number,
  impedanceOhm: number
): number {
  if (impedanceOhm <= 0) throw new Error('Invalid impedance');
  return sensitivityV - 10 * Math.log10(1000 / impedanceOhm);
}

export function convertSensitivity(
  sensitivity: number,
  impedanceOhm: number,
  from: SensitivityType,
  to: SensitivityType
): number {
  if (from === to) return sensitivity;
  if (from === 'db-spl-mw' && to === 'db-spl-v') {
    return convertSensitivityMwToV(sensitivity, impedanceOhm);
  }
  return convertSensitivityVToMw(sensitivity, impedanceOhm);
}

/** Apply headroom: P' = P · 10^(H/10) */
export function applyHeadroomMw(powerMw: number, headroomDb: number): number {
  if (headroomDb === 0) return powerMw;
  return powerMw * 10 ** (headroomDb / 10);
}

export function calculateDampingFactor(
  headphoneImpedance: number,
  amplifierOutputImpedance: number
): number | null {
  if (headphoneImpedance <= 0 || amplifierOutputImpedance < 0) return null;
  if (amplifierOutputImpedance === 0) return Infinity;
  return headphoneImpedance / amplifierOutputImpedance;
}

export interface RequiredPowerBundle {
  requiredPowerMw: number;
  requiredVoltageRms: number;
  requiredCurrentMa: number;
  equivalentSensitivityMw: number;
  equivalentSensitivityV: number;
}

export function calculateRequiredBundle(
  impedanceOhm: number,
  sensitivityType: SensitivityType,
  sensitivity: number,
  loudnessDb: number
): RequiredPowerBundle {
  let requiredPowerMw: number;
  let requiredVoltageRms: number;
  let equivalentSensitivityMw: number;
  let equivalentSensitivityV: number;

  if (sensitivityType === 'db-spl-mw') {
    equivalentSensitivityMw = sensitivity;
    equivalentSensitivityV = convertSensitivityMwToV(sensitivity, impedanceOhm);
    requiredPowerMw = requiredPowerMwFromSensitivityMw(loudnessDb, sensitivity);
    requiredVoltageRms = voltageRmsFromPowerMw(requiredPowerMw, impedanceOhm);
  } else {
    equivalentSensitivityV = sensitivity;
    equivalentSensitivityMw = convertSensitivityVToMw(sensitivity, impedanceOhm);
    requiredVoltageRms = requiredVoltageFromSensitivityV(loudnessDb, sensitivity);
    requiredPowerMw = powerMwFromVoltageRms(requiredVoltageRms, impedanceOhm);
  }

  const requiredCurrentMa =
    currentAmpsFromVoltage(requiredVoltageRms, impedanceOhm) * 1000;

  return {
    requiredPowerMw,
    requiredVoltageRms,
    requiredCurrentMa,
    equivalentSensitivityMw,
    equivalentSensitivityV,
  };
}

export interface AmpInputs {
  availablePowerMw?: number;
  voltageRms?: number;
  currentAmps?: number;
}

export function calculateAvailablePowerMw(
  amp: AmpInputs,
  impedanceOhm: number
): AmplifierCapability {
  const candidates: { mw: number; source: string }[] = [];

  if (amp.availablePowerMw != null && Number.isFinite(amp.availablePowerMw)) {
    candidates.push({ mw: amp.availablePowerMw, source: 'stated amp power' });
  }
  if (amp.voltageRms != null && Number.isFinite(amp.voltageRms) && amp.voltageRms > 0) {
    candidates.push({
      mw: powerMwFromVoltageRms(amp.voltageRms, impedanceOhm),
      source: 'from amplifier voltage',
    });
  }
  if (amp.currentAmps != null && Number.isFinite(amp.currentAmps) && amp.currentAmps > 0) {
    candidates.push({
      mw: powerMwFromCurrentAmps(amp.currentAmps, impedanceOhm),
      source: 'from amplifier current',
    });
  }

  if (candidates.length === 0) {
    return { availablePowerMw: null, source: null };
  }

  // Limiting capability when multiple paths are provided.
  candidates.sort((a, b) => a.mw - b.mw);
  const lim = candidates[0]!;
  return { availablePowerMw: lim.mw, source: lim.source };
}

export function formatPowerMw(mw: number): string {
  if (!Number.isFinite(mw)) return '—';
  if (mw >= 1000) return `${(mw / 1000).toFixed(3)} W`;
  if (mw >= 1) return `${mw.toFixed(3)} mW`;
  if (mw >= 0.001) return `${mw.toFixed(4)} mW`;
  return `${mw.toExponential(3)} mW`;
}

export function buildHeadphonePowerResult(args: {
  impedanceOhm: number;
  sensitivityType: SensitivityType;
  sensitivity: number;
  loudnessDb: number;
  headroomDb: number;
  amp: AmpInputs;
  ampOutputImpedance?: number;
}): HeadphonePowerResult {
  const bundle = calculateRequiredBundle(
    args.impedanceOhm,
    args.sensitivityType,
    args.sensitivity,
    args.loudnessDb
  );
  const withHeadroom = applyHeadroomMw(bundle.requiredPowerMw, args.headroomDb);
  const voltageHr = voltageRmsFromPowerMw(withHeadroom, args.impedanceOhm);
  const currentHrMa = currentAmpsFromVoltage(voltageHr, args.impedanceOhm) * 1000;

  const avail = calculateAvailablePowerMw(args.amp, args.impedanceOhm);
  let amplifierSufficient: boolean | null = null;
  let powerRatio: number | null = null;
  if (avail.availablePowerMw != null && withHeadroom > 0) {
    powerRatio = avail.availablePowerMw / withHeadroom;
    amplifierSufficient = avail.availablePowerMw + 1e-12 >= withHeadroom;
  }

  const dampingFactor =
    args.ampOutputImpedance != null
      ? calculateDampingFactor(args.impedanceOhm, args.ampOutputImpedance)
      : null;

  let statusLabel = 'Required listening power calculated';
  if (amplifierSufficient === true) {
    statusLabel = 'Amplifier power appears sufficient for this target (with headroom)';
  } else if (amplifierSufficient === false) {
    statusLabel = 'Amplifier power appears insufficient for this target (with headroom)';
  } else if (avail.availablePowerMw == null) {
    statusLabel = 'Required power calculated · amplifier data incomplete';
  }

  return {
    impedanceOhm: args.impedanceOhm,
    sensitivityType: args.sensitivityType,
    sensitivityUsed: args.sensitivity,
    equivalentSensitivityMw: bundle.equivalentSensitivityMw,
    equivalentSensitivityV: bundle.equivalentSensitivityV,
    targetLoudnessDb: args.loudnessDb,
    headroomDb: args.headroomDb,
    requiredPowerMw: bundle.requiredPowerMw,
    requiredPowerW: bundle.requiredPowerMw / 1000,
    requiredPowerWithHeadroomMw: withHeadroom,
    requiredVoltageRms: voltageHr,
    requiredCurrentMa: currentHrMa,
    availablePowerMw: avail.availablePowerMw,
    availablePowerSource: avail.source,
    amplifierSufficient,
    powerRatio,
    dampingFactor,
    statusLabel,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: HeadphonePowerResult,
  pageUrl: string
): string {
  const lines = [
    'Headphone Power Calculator — Omega Calculators',
    '',
    `Impedance: ${result.impedanceOhm} Ω`,
    `Sensitivity used (${result.sensitivityType}): ${result.sensitivityUsed.toFixed(2)}`,
    `Equivalent dB SPL/1 mW: ${result.equivalentSensitivityMw.toFixed(2)}`,
    `Equivalent dB SPL/1 V: ${result.equivalentSensitivityV.toFixed(2)}`,
    `Target loudness: ${result.targetLoudnessDb} dB SPL`,
    `Headroom: ${result.headroomDb} dB`,
    `Required power (listening): ${formatPowerMw(result.requiredPowerMw)}`,
    `Required power (with headroom): ${formatPowerMw(result.requiredPowerWithHeadroomMw)}`,
    `Required voltage (RMS): ${result.requiredVoltageRms.toFixed(4)} V`,
    `Required current (RMS): ${result.requiredCurrentMa.toFixed(3)} mA`,
  ];
  if (result.availablePowerMw != null) {
    lines.push(
      `Available amp power: ${formatPowerMw(result.availablePowerMw)} (${result.availablePowerSource})`,
      `Sufficient: ${result.amplifierSufficient ? 'Yes' : 'No'}`
    );
  }
  if (result.dampingFactor != null && Number.isFinite(result.dampingFactor)) {
    lines.push(`Damping factor: ${result.dampingFactor.toFixed(2)}`);
  }
  lines.push('', result.modelNote, result.disclaimer, '', pageUrl);
  return lines.join('\n');
}
