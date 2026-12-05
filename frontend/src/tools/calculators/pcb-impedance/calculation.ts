/**
 * PCB impedance analytical models — pure engine (no React / HTTP / Mongo).
 * Dimensions in millimeters unless noted.
 */

import type {
  PcbConductor,
  PcbImpedanceInput,
  PcbImpedanceResult,
} from './types';
import { DISCLAIMER, MODEL_NOTE } from './types';
import { toMillimeters } from './units';

const ETA0 = 120 * Math.PI; // ≈ 376.99 Ω

function trimNum(n: number, digits = 6): string {
  if (!Number.isFinite(n)) return '—';
  return String(parseFloat(n.toPrecision(digits)));
}

/** Finite-thickness width correction (Hammerstad/Wheeler style). */
export function calculateEffectiveWidth(
  wMm: number,
  hMm: number,
  tMm: number
): number {
  if (tMm <= 0 || hMm <= 0) return wMm;
  const wh = wMm / hMm;
  const th = tMm / hMm;
  const delta =
    (tMm / Math.PI) *
    Math.log(
      1 +
        (4 * Math.E) /
          (th *
            Math.pow(1 / Math.cosh(Math.sqrt(6.517 * wh)), 2) +
            Number.EPSILON)
    );
  // Soften pathological logs
  if (!Number.isFinite(delta) || delta < 0) {
    return wMm + (tMm / Math.PI) * (1 + Math.log(2 * hMm / tMm));
  }
  return wMm + delta;
}

/** Zero-thickness microstrip εeff (Hammerstad). */
export function calculateEffectiveDielectricConstant(
  er: number,
  wMm: number,
  hMm: number
): number {
  const u = wMm / hMm;
  return (
    (er + 1) / 2 +
    ((er - 1) / 2) * (1 / Math.sqrt(1 + 12 / u))
  );
}

/** Microstrip Z0 from effective width and εeff. */
export function calculateMicrostripImpedance(
  wEffMm: number,
  hMm: number,
  eEff: number
): number {
  const u = wEffMm / hMm;
  const sqrtE = Math.sqrt(eEff);
  if (u <= 1) {
    return (60 / sqrtE) * Math.log(8 / u + 0.25 * u);
  }
  return (
    ETA0 /
    (sqrtE * (u + 1.393 + 0.667 * Math.log(u + 1.444)))
  );
}

/**
 * Edge-coupled microstrip (simplified Wadell/Kirschning-style).
 * Returns Zodd, Zeven; Zdiff ≈ 2·Zodd, Zcommon ≈ Zeven/2.
 */
export function calculateEdgeCoupledMicrostrip(
  wMm: number,
  hMm: number,
  sMm: number,
  tMm: number,
  er: number,
  useWeff: boolean
): {
  zOdd: number;
  zEven: number;
  eEff: number;
  weff: number;
} {
  const we =
    useWeff && tMm > 0
      ? calculateEffectiveWidth(wMm, hMm, tMm)
      : wMm;
  const eEff = calculateEffectiveDielectricConstant(er, we, hMm);
  const zSingle = calculateMicrostripImpedance(we, hMm, eEff);
  // Coupling factor from spacing (empirical educational form)
  const g = sMm / hMm;
  const k = Math.exp(-0.96 * Math.sqrt(g) - 0.1 * g);
  const zOdd = zSingle * (1 - k);
  const zEven = zSingle * (1 + k);
  return { zOdd, zEven, eEff, weff: we };
}

/** Round wire over ground plane (air-loaded εeff≈(εr+1)/2 educational). */
export function calculateWireMicrostrip(
  diameterMm: number,
  hMm: number,
  er: number
): { z0: number; eEff: number } {
  if (diameterMm <= 0 || hMm <= diameterMm / 2) {
    throw new Error(
      'Wire diameter must be positive and center height H must exceed radius.'
    );
  }
  const eEff = (er + 1) / 2;
  const a = diameterMm / 2;
  // Z0 ≈ (60/√εeff)·acosh(h/a) for wire above ground
  const z0 = (60 / Math.sqrt(eEff)) * Math.acosh(hMm / a);
  return { z0, eEff };
}

/**
 * Embedded (covered) microstrip — approximate εeff pulled toward εr
 * with cover height h2 above the strip (educational).
 */
export function calculateEmbeddedMicrostrip(
  wMm: number,
  hMm: number,
  h2Mm: number,
  tMm: number,
  er: number,
  useWeff: boolean
): { z0: number; eEff: number; weff: number } {
  const we =
    useWeff && tMm > 0
      ? calculateEffectiveWidth(wMm, hMm, tMm)
      : wMm;
  const eAir = calculateEffectiveDielectricConstant(er, we, hMm);
  // Blend toward full εr as cover thins relative to H
  const coverFactor = hMm / (hMm + Math.max(h2Mm, 1e-9));
  const eEff = eAir + (er - eAir) * Math.min(1, 0.85 * coverFactor + 0.15);
  const z0 = calculateMicrostripImpedance(we, hMm, eEff);
  return { z0, eEff, weff: we };
}

/** Symmetric stripline (centered strip between grounds, b = 2H total). */
export function calculateSymmetricStripline(
  wMm: number,
  bMm: number,
  tMm: number,
  er: number,
  useWeff: boolean
): { z0: number; weff: number } {
  if (bMm <= tMm) {
    throw new Error('Ground-plane spacing B must exceed copper thickness T.');
  }
  let we = wMm;
  if (useWeff && tMm > 0) {
    // IPC-style thickness correction for stripline
    we =
      wMm +
      (tMm / Math.PI) *
        (1 + Math.log(4 * Math.PI * wMm / tMm)) *
        (bMm - tMm) /
        bMm;
  }
  const x = we / (bMm - tMm);
  let z0: number;
  if (x < 0.35) {
    z0 = (60 / Math.sqrt(er)) * Math.log(4 * bMm / (Math.PI * we));
  } else {
    z0 =
      (94.15 / Math.sqrt(er)) /
      (we / (bMm - tMm) + 0.441);
  }
  return { z0, weff: we };
}

/** Asymmetric stripline — unequal H (to top) and H2 (to bottom). */
export function calculateAsymmetricStripline(
  wMm: number,
  hMm: number,
  h2Mm: number,
  tMm: number,
  er: number,
  useWeff: boolean
): { z0: number; weff: number } {
  const b = hMm + h2Mm + tMm;
  // Cohn / educational: parallel combination of two half-spaces
  const top = calculateSymmetricStripline(wMm, 2 * hMm + tMm, tMm, er, useWeff);
  const bot = calculateSymmetricStripline(
    wMm,
    2 * h2Mm + tMm,
    tMm,
    er,
    useWeff
  );
  // Approximate Z0 from harmonic-ish blend of distances
  const z0 =
    2 /
    (1 / top.z0 + 1 / bot.z0);
  void b;
  return { z0, weff: top.weff };
}

/** Edge-coupled stripline (simplified). */
export function calculateEdgeCoupledStripline(
  wMm: number,
  bMm: number,
  sMm: number,
  tMm: number,
  er: number,
  useWeff: boolean
): { zOdd: number; zEven: number; weff: number } {
  const single = calculateSymmetricStripline(wMm, bMm, tMm, er, useWeff);
  const g = sMm / bMm;
  const k = Math.exp(-1.1 * Math.sqrt(g) - 0.15 * g);
  return {
    zOdd: single.z0 * (1 - k),
    zEven: single.z0 * (1 + k),
    weff: single.weff,
  };
}

/** Broadside-coupled stripline (vertical overlap, separation = S). */
export function calculateBroadsideCoupledStripline(
  wMm: number,
  bMm: number,
  sMm: number,
  tMm: number,
  er: number,
  useWeff: boolean
): { zOdd: number; zEven: number; weff: number } {
  const single = calculateSymmetricStripline(wMm, bMm, tMm, er, useWeff);
  if (sMm <= 0 || sMm >= bMm) {
    throw new Error('Broadside separation S must lie between the ground planes.');
  }
  const g = sMm / bMm;
  const k = Math.exp(-0.7 * g) * (0.55 + 0.35 * (wMm / bMm));
  const kk = Math.min(0.85, Math.max(0.05, k));
  return {
    zOdd: single.z0 * (1 - kk),
    zEven: single.z0 * (1 + kk),
    weff: single.weff,
  };
}

export function convertPcbImpedance(
  input: PcbImpedanceInput
): PcbImpedanceResult | { error: string } {
  const er = Number(input.er.trim());
  if (!Number.isFinite(er) || er <= 0) {
    return { error: 'Dielectric constant εr must be greater than zero.' };
  }

  const t = toMillimeters(Number(input.t), input.tUnit);
  const w = toMillimeters(Number(input.w), input.wUnit);
  const h = toMillimeters(Number(input.h), input.hUnit);
  const s = toMillimeters(Number(input.s), input.sUnit);
  const h2 = toMillimeters(Number(input.h2), input.h2Unit);
  const useWe = input.useEffectiveWidth;

  let z0Ohm: number | null = null;
  let zOddOhm: number | null = null;
  let zEvenOhm: number | null = null;
  let eEff: number | null = null;
  let weffMm: number | null = null;
  let whRatio: number | null = null;
  let modelLabel = '';

  try {
    switch (input.conductor) {
      case 'microstrip': {
        if (!(w > 0 && h > 0) || t < 0) {
          return { error: 'Microstrip needs W>0, H>0, T≥0.' };
        }
        const we =
          useWe && t > 0 ? calculateEffectiveWidth(w, h, t) : w;
        eEff = calculateEffectiveDielectricConstant(er, we, h);
        z0Ohm = calculateMicrostripImpedance(we, h, eEff);
        weffMm = we;
        whRatio = we / h;
        modelLabel =
          'Microstrip (Hammerstad Z0 + Wheeler-style thickness correction)';
        break;
      }
      case 'edge-coupled-microstrip': {
        if (!(w > 0 && h > 0 && s > 0) || t < 0) {
          return { error: 'Edge-coupled microstrip needs W,H,S>0 and T≥0.' };
        }
        const r = calculateEdgeCoupledMicrostrip(w, h, s, t, er, useWe);
        zOddOhm = r.zOdd;
        zEvenOhm = r.zEven;
        eEff = r.eEff;
        weffMm = r.weff;
        whRatio = r.weff / h;
        modelLabel = 'Edge-coupled microstrip (coupled Zodd/Zeven approx.)';
        break;
      }
      case 'wire-microstrip': {
        if (!(t > 0 && h > 0)) {
          return { error: 'Wire microstrip needs diameter T>0 and height H>0.' };
        }
        const r = calculateWireMicrostrip(t, h, er);
        z0Ohm = r.z0;
        eEff = r.eEff;
        modelLabel = 'Wire microstrip (round wire over ground, acosh model)';
        break;
      }
      case 'embedded-microstrip': {
        if (!(w > 0 && h > 0 && h2 > 0) || t < 0) {
          return {
            error: 'Embedded microstrip needs W,H,cover H2>0 and T≥0.',
          };
        }
        const r = calculateEmbeddedMicrostrip(w, h, h2, t, er, useWe);
        z0Ohm = r.z0;
        eEff = r.eEff;
        weffMm = r.weff;
        whRatio = r.weff / h;
        modelLabel = 'Embedded microstrip (covered εeff blend)';
        break;
      }
      case 'symmetric-stripline': {
        // H interpreted as half-spacing; B = 2H
        const b = 2 * h;
        if (!(w > 0 && b > 0) || t < 0) {
          return { error: 'Symmetric stripline needs W>0, H>0 (half-gap), T≥0.' };
        }
        const r = calculateSymmetricStripline(w, b, t, er, useWe);
        z0Ohm = r.z0;
        weffMm = r.weff;
        eEff = er;
        whRatio = r.weff / b;
        modelLabel = 'Symmetric stripline (IPC-style centered strip)';
        break;
      }
      case 'asymmetric-stripline': {
        if (!(w > 0 && h > 0 && h2 > 0) || t < 0) {
          return {
            error: 'Asymmetric stripline needs W, H (top), H2 (bottom) > 0.',
          };
        }
        const r = calculateAsymmetricStripline(w, h, h2, t, er, useWe);
        z0Ohm = r.z0;
        weffMm = r.weff;
        eEff = er;
        modelLabel = 'Asymmetric stripline (unequal ground distances)';
        break;
      }
      case 'edge-coupled-stripline': {
        const b = 2 * h;
        if (!(w > 0 && h > 0 && s > 0) || t < 0) {
          return { error: 'Edge-coupled stripline needs W,H,S>0 and T≥0.' };
        }
        const r = calculateEdgeCoupledStripline(w, b, s, t, er, useWe);
        zOddOhm = r.zOdd;
        zEvenOhm = r.zEven;
        weffMm = r.weff;
        eEff = er;
        modelLabel = 'Edge-coupled stripline (coupled Zodd/Zeven approx.)';
        break;
      }
      case 'broadside-coupled-stripline': {
        const b = 2 * h;
        if (!(w > 0 && h > 0 && s > 0) || t < 0) {
          return {
            error: 'Broadside-coupled stripline needs W,H,S>0 and T≥0.',
          };
        }
        const r = calculateBroadsideCoupledStripline(w, b, s, t, er, useWe);
        zOddOhm = r.zOdd;
        zEvenOhm = r.zEven;
        weffMm = r.weff;
        eEff = er;
        modelLabel = 'Broadside-coupled stripline (vertical pair approx.)';
        break;
      }
    }
  } catch (e) {
    return {
      error: e instanceof Error ? e.message : 'Geometry rejected by the model.',
    };
  }

  const zDiffOhm =
    zOddOhm != null && Number.isFinite(zOddOhm) ? 2 * zOddOhm : null;
  const zCommonOhm =
    zEvenOhm != null && Number.isFinite(zEvenOhm) ? zEvenOhm / 2 : null;

  const lines = [
    'PCB Impedance Calculator',
    `Conductor: ${input.conductor}`,
    `Model: ${modelLabel}`,
    eEff != null ? `εeff: ${trimNum(eEff)}` : null,
    weffMm != null ? `Weff: ${trimNum(weffMm)} mm` : null,
    z0Ohm != null ? `Z0: ${trimNum(z0Ohm)} Ω` : null,
    zOddOhm != null ? `Zodd: ${trimNum(zOddOhm)} Ω` : null,
    zEvenOhm != null ? `Zeven: ${trimNum(zEvenOhm)} Ω` : null,
    zDiffOhm != null ? `Zdiff≈2·Zodd: ${trimNum(zDiffOhm)} Ω` : null,
    zCommonOhm != null ? `Zcommon≈Zeven/2: ${trimNum(zCommonOhm)} Ω` : null,
  ].filter(Boolean) as string[];

  return {
    conductor: input.conductor,
    z0Ohm,
    zOddOhm,
    zEvenOhm,
    zDiffOhm,
    zCommonOhm,
    eEff,
    weffMm,
    whRatio,
    modelLabel,
    summaryText: lines.join('\n'),
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PcbImpedanceResult,
  pageUrl: string
): string {
  return [result.summaryText, pageUrl].join('\n');
}

export function formatOhm(n: number | null): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return `${trimNum(n)} Ω`;
}

export function formatDimless(n: number | null): string {
  if (n == null || !Number.isFinite(n)) return '—';
  return trimNum(n);
}
