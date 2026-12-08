/**
 * Typical AWG wire sizes — geometry from ASTM B258 (shared conductor helpers).
 * Copper DC resistance at 20°C from IEC 60228 resistivity / area.
 */

import {
  ALUMINUM,
  COPPER,
  awgAreaMm2,
  awgDiameterMm,
  awgLabel,
  resistivityOhmM,
} from '@/tools/electrical/conductor';

export interface AwgReferenceRow {
  awg: number;
  label: string;
  diameterInch: number;
  diameterMm: number;
  turnsPerInch: number;
  turnsPerCm: number;
  areaMm2: number;
  areaKcmil: number;
  copperOhmPerKm: number;
  copperOhmPer1000Ft: number;
}

const MM_PER_INCH = 25.4;
const FT_PER_KM = 1000 / 0.3048;

/** AWG −3 (4/0) through 40. */
export function buildAwgReferenceTable(): readonly AwgReferenceRow[] {
  const rho = resistivityOhmM(COPPER, 20);
  const rows: AwgReferenceRow[] = [];
  for (let awg = -3; awg <= 40; awg += 1) {
    const diameterMm = awgDiameterMm(awg);
    const diameterInch = diameterMm / MM_PER_INCH;
    const areaMm2 = awgAreaMm2(awg);
    const areaM2 = areaMm2 * 1e-6;
    const ohmPerM = rho / areaM2;
    const circularMils = (diameterInch * 1000) ** 2;
    rows.push({
      awg,
      label: awgLabel(awg),
      diameterInch,
      diameterMm,
      turnsPerInch: 1 / diameterInch,
      turnsPerCm: 10 / diameterMm,
      areaMm2,
      areaKcmil: circularMils / 1000,
      copperOhmPerKm: ohmPerM * 1000,
      copperOhmPer1000Ft: ohmPerM * 304.8,
    });
  }
  return rows;
}

export const AWG_REFERENCE_ROWS = buildAwgReferenceTable();

/** Estimated-mode size list: 4/0…40 AWG as string ids matching awg numbers. */
export function estimatedWireOptions(): readonly { id: string; label: string }[] {
  return AWG_REFERENCE_ROWS.map((r) => ({
    id: String(r.awg),
    label: r.label,
  }));
}

export function estimatedResistanceOhmPerMeter(
  awg: number,
  material: 'copper' | 'aluminum',
  tempC: number,
): number {
  const mat = material === 'copper' ? COPPER : ALUMINUM;
  const rho = resistivityOhmM(mat, tempC);
  const areaM2 = awgAreaMm2(awg) * 1e-6;
  return rho / areaM2;
}

export { FT_PER_KM };
