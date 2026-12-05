/**
 * Crosstalk Calculator — pure quasi-static NEXT engine (no React / HTTP / Mongo).
 *
 * Model (documented educational SI approximation):
 * - Microstrip K_geom = 1 / (1 + (s/h)²)
 * - Stripline K_geom = 1 / (1 + (π·s/(2·h))²)  [stronger confinement]
 * - εeff_ms = (εr+1)/2 ; εeff_sl = εr
 * - vp = c / √εeff ; Lcrit = vp · tr / 2
 * - lengthFactor = min(1, L/Lcrit)  → NEXT saturates for long couples
 * - K = K_geom · lengthFactor ; Vc = K · Vs
 *
 * Assumes loosely coupled identical traces, matched termination for NEXT
 * saturation picture, homogeneous/quasi-TEM dielectric, no frequency
 * dependence beyond rise-time ↔ critical-length mapping.
 */

import {
  DISCLAIMER,
  MODEL_NOTE,
  type ConductorType,
  type CrosstalkResult,
} from './types';

export const C_LIGHT = 299_792_458;

function clean(n: number): number {
  if (!Number.isFinite(n)) return n;
  return Number(n.toPrecision(12));
}

export function calculateEffectivePermittivity(
  er: number,
  type: ConductorType
): number {
  if (!(er > 0)) return NaN;
  return type === 'microstrip' ? (er + 1) / 2 : er;
}

export function calculatePropagationVelocity(erEff: number): number {
  if (!(erEff > 0)) return NaN;
  return C_LIGHT / Math.sqrt(erEff);
}

/** Critical parallel length (m) for NEXT saturation: vp·tr/2. */
export function calculateCriticalLengthM(
  velocityMs: number,
  riseTimeS: number
): number {
  if (!(velocityMs > 0) || !(riseTimeS > 0)) return NaN;
  return (velocityMs * riseTimeS) / 2;
}

export function calculateMicrostripGeometryK(
  spacingM: number,
  heightM: number
): number {
  if (!(spacingM > 0) || !(heightM > 0)) return NaN;
  const ratio = spacingM / heightM;
  return clean(1 / (1 + ratio * ratio));
}

export function calculateStriplineGeometryK(
  spacingM: number,
  heightM: number
): number {
  if (!(spacingM > 0) || !(heightM > 0)) return NaN;
  const ratio = (Math.PI * spacingM) / (2 * heightM);
  return clean(1 / (1 + ratio * ratio));
}

export function calculateCouplingCoefficient(opts: {
  conductorType: ConductorType;
  spacingM: number;
  heightM: number;
  lengthM: number;
  riseTimeS: number;
  er: number;
}): {
  K: number;
  geometryK: number;
  lengthFactor: number;
  criticalLengthM: number;
  erEff: number;
  velocityMs: number;
  saturated: boolean;
} {
  const erEff = calculateEffectivePermittivity(
    opts.er,
    opts.conductorType
  );
  const velocityMs = calculatePropagationVelocity(erEff);
  const criticalLengthM = calculateCriticalLengthM(
    velocityMs,
    opts.riseTimeS
  );
  const geometryK =
    opts.conductorType === 'microstrip'
      ? calculateMicrostripGeometryK(opts.spacingM, opts.heightM)
      : calculateStriplineGeometryK(opts.spacingM, opts.heightM);

  if (
    !Number.isFinite(geometryK) ||
    !Number.isFinite(criticalLengthM) ||
    !(criticalLengthM > 0)
  ) {
    return {
      K: NaN,
      geometryK,
      lengthFactor: NaN,
      criticalLengthM,
      erEff,
      velocityMs,
      saturated: false,
    };
  }

  const lengthFactor = Math.min(1, opts.lengthM / criticalLengthM);
  const K = clean(geometryK * lengthFactor);
  return {
    K,
    geometryK,
    lengthFactor: clean(lengthFactor),
    criticalLengthM,
    erEff,
    velocityMs,
    saturated: opts.lengthM >= criticalLengthM,
  };
}

export function calculateCoupledVoltage(
  K: number,
  sourceVoltageV: number
): number {
  if (!Number.isFinite(K) || !Number.isFinite(sourceVoltageV)) return NaN;
  return clean(K * sourceVoltageV);
}

export function formatVoltage(v: number): string {
  if (!Number.isFinite(v)) return '—';
  const a = Math.abs(v);
  if (a !== 0 && (a < 1e-3 || a >= 1e4)) {
    return `${v.toExponential(4)} V`;
  }
  return `${Number(v.toPrecision(6))} V`;
}

export function formatCrosstalkCoefficient(k: number): string {
  if (!Number.isFinite(k)) return '—';
  if (k !== 0 && (k < 1e-4 || k >= 10)) {
    return k.toExponential(4);
  }
  return String(Number(k.toPrecision(6)));
}

export function generateCrosstalkResult(opts: {
  conductorType: ConductorType;
  riseTimeNs: number;
  sourceVoltageV: number;
  parallelLengthCm: number;
  substrateHeightUm: number;
  traceSpacingUm: number;
  dielectricEr: number;
}): CrosstalkResult {
  const riseTimeS = opts.riseTimeNs * 1e-9;
  const lengthM = opts.parallelLengthCm / 100;
  const heightM = opts.substrateHeightUm * 1e-6;
  const spacingM = opts.traceSpacingUm * 1e-6;

  const coup = calculateCouplingCoefficient({
    conductorType: opts.conductorType,
    spacingM,
    heightM,
    lengthM,
    riseTimeS,
    er: opts.dielectricEr,
  });
  const Vc = calculateCoupledVoltage(coup.K, opts.sourceVoltageV);
  const criticalLengthCm = coup.criticalLengthM * 100;

  const assumptions = [
    `Mode: ${opts.conductorType} NEXT (quasi-static)`,
    `εeff=${Number(coup.erEff.toPrecision(6))}`,
    `Lcrit=${Number(criticalLengthCm.toPrecision(6))} cm`,
    coup.saturated ? 'Length: saturated' : 'Length: linear regime',
    `K_geom=${formatCrosstalkCoefficient(coup.geometryK)}`,
  ].join(' · ');

  return {
    conductorType: opts.conductorType,
    couplingCoefficient: coup.K,
    coupledVoltageV: Vc,
    geometryK: coup.geometryK,
    lengthFactor: coup.lengthFactor,
    criticalLengthCm,
    effectiveEr: coup.erEff,
    velocityMs: coup.velocityMs,
    saturated: coup.saturated,
    displayK: formatCrosstalkCoefficient(coup.K),
    displayVc: formatVoltage(Vc),
    assumptions,
    summaryText: [
      'Crosstalk Calculator',
      `Type: ${opts.conductorType}`,
      `K: ${formatCrosstalkCoefficient(coup.K)}`,
      `Vc: ${formatVoltage(Vc)}`,
      assumptions,
    ].join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: CrosstalkResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}
