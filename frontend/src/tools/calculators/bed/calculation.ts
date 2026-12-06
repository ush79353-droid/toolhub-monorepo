/**
 * Biologically Effective Dose (BED) and EQD2 for fractionated radiotherapy.
 *
 * Short irradiation (≪ repair half-time / “few minutes” teaching model):
 *   BED = D × (1 + d / (α/β))
 *
 * Longer fraction delivery (intracellular repair during the fraction):
 *   BED = D × (1 + g × d / (α/β))
 * where g is the dose-rate / incomplete-repair factor (0 < g ≤ 1).
 *
 * Equivalent dose in 2 Gy fractions:
 *   EQD2 = D × (d + α/β) / (2 + α/β)
 *
 * Sources (LQ model teaching forms):
 * - Fowler JF. The linear-quadratic formula and progress in fractionated
 *   radiotherapy. Br J Radiol. 1989.
 * - Joiner & van der Kogel, Basic Clinical Radiobiology (standard LQ BED/EQD2).
 *
 * Educational radiobiology worksheet only — not a prescription or plan check.
 */

import type { BedResult, DoseUnit, IrradiationDuration } from './types';

export const SOURCE_NOTE =
  'Linear-quadratic BED and EQD2 as taught in clinical radiobiology (Fowler / Joiner). Long-fraction form multiplies the quadratic term by repair factor g.';

export const DISCLAIMER =
  'Educational BED/EQD2 worksheet only. Not a radiotherapy prescription, plan verification, or clinical decision tool. Tissue α/β and g must be chosen by a qualified clinician.';

/** Convert entered dose to Gray. */
export function toGy(value: number, unit: DoseUnit): number {
  return unit === 'cGy' ? value / 100 : value;
}

/** Convert Gray to display unit. */
export function fromGy(valueGy: number, unit: DoseUnit): number {
  return unit === 'cGy' ? valueGy * 100 : valueGy;
}

export function computeBed(
  totalDoseGy: number,
  dosePerFractionGy: number,
  alphaBeta: number,
  duration: IrradiationDuration,
  doseRateFactor: number | null,
): number {
  const quadratic =
    duration === 'long' && doseRateFactor != null
      ? (doseRateFactor * dosePerFractionGy) / alphaBeta
      : dosePerFractionGy / alphaBeta;
  return totalDoseGy * (1 + quadratic);
}

export function computeEqd2(
  totalDoseGy: number,
  dosePerFractionGy: number,
  alphaBeta: number,
): number {
  return (
    (totalDoseGy * (dosePerFractionGy + alphaBeta)) / (2 + alphaBeta)
  );
}

export function formatDose(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  const digits = abs >= 100 ? 1 : abs >= 10 ? 2 : 3;
  const rounded = Number(value.toFixed(digits));
  return String(rounded);
}

export function calculateBed(input: {
  duration: IrradiationDuration;
  alphaBeta: number;
  dosePerFraction: number;
  dosePerFractionUnit: DoseUnit;
  totalDose: number;
  totalDoseUnit: DoseUnit;
  doseRateFactor: number | null;
  resultUnit: DoseUnit;
}): BedResult | null {
  const {
    duration,
    alphaBeta,
    dosePerFraction,
    dosePerFractionUnit,
    totalDose,
    totalDoseUnit,
    doseRateFactor,
    resultUnit,
  } = input;

  if (
    !(alphaBeta > 0) ||
    !(dosePerFraction > 0) ||
    !(totalDose > 0) ||
    !Number.isFinite(alphaBeta) ||
    !Number.isFinite(dosePerFraction) ||
    !Number.isFinite(totalDose)
  ) {
    return null;
  }

  if (duration === 'long') {
    if (
      doseRateFactor == null ||
      !Number.isFinite(doseRateFactor) ||
      !(doseRateFactor > 0) ||
      doseRateFactor > 1
    ) {
      return null;
    }
  }

  const dGy = toGy(dosePerFraction, dosePerFractionUnit);
  const dTotalGy = toGy(totalDose, totalDoseUnit);
  if (!(dGy > 0) || !(dTotalGy > 0)) return null;

  const bedGy = computeBed(
    dTotalGy,
    dGy,
    alphaBeta,
    duration,
    duration === 'long' ? doseRateFactor : null,
  );
  const eqd2Gy = computeEqd2(dTotalGy, dGy, alphaBeta);
  if (!Number.isFinite(bedGy) || !Number.isFinite(eqd2Gy)) return null;

  const bedDisplay = fromGy(bedGy, resultUnit);
  const eqd2Display = fromGy(eqd2Gy, resultUnit);

  const formulaNote =
    duration === 'long'
      ? `BED = D × (1 + g×d/(α/β)) with g=${doseRateFactor}; EQD2 = D × (d+α/β)/(2+α/β).`
      : 'BED = D × (1 + d/(α/β)); EQD2 = D × (d+α/β)/(2+α/β).';

  return {
    bedGy,
    eqd2Gy,
    formattedBed: formatDose(bedDisplay),
    formattedEqd2: formatDose(eqd2Display),
    bedDisplay,
    eqd2Display,
    formulaNote,
    disclaimer: DISCLAIMER,
  };
}
