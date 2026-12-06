/**
 * Pediatric epinephrine educational volume worksheet.
 *
 * Verified sources (not Omni max conflicts):
 *
 * Cardiac arrest IV/IO — AHA/AAP PALS 2025 Pediatric Cardiac Arrest Algorithm:
 *   0.01 mg/kg IV/IO using 0.1 mg/mL (1:10,000). Max single dose 1 mg.
 *   https://cpr.heart.org (2025 Algorithms)
 *
 * Cardiac arrest ET — older AHA PALS medication tables (IV/IO preferred in
 *   2020/2025 guidance): 0.1 mg/kg ET of 1 mg/mL (1:1,000); historical max
 *   10 mg. Shown only as educational ET alternative.
 *
 * Anaphylaxis IM — AAAAI/ACAAI Anaphylaxis Practice Parameter 2023:
 *   0.01 mg/kg IM of 1 mg/mL (1:1,000); max 0.3 mg prepubertal children
 *   (0.5 mg adults — this tool uses 0.3 mg pediatric educational max).
 *
 * Nebulized L-epinephrine (croup teaching): 0.5 mL/kg of 1:1,000 (=0.5 mg/kg)
 *   up to 5 mL (5 mg) — common pediatric emergency teaching; not PALS arrest.
 *
 * Concentrations: 1:1,000 = 1 mg/mL; 1:10,000 = 0.1 mg/mL.
 *
 * Not an emergency substitute. Blank weight by default. Values not stored.
 */

import type {
  EpiContext,
  PediatricEpinephrineResult,
  WeightUnit,
} from './types';

export const KG_PER_LB = 0.45359237;

export const DISCLAIMER =
  'Educational worksheet only — not an emergency protocol, prescription, or substitute for current AHA/PALS, allergy, or institutional dosing cards. Confirm concentration, route, indication, and maxima before any administration. Patient values are not stored.';

export interface EpiRegimen {
  context: EpiContext;
  label: string;
  doseMgPerKg: number;
  maxDoseMg: number;
  concentrationMgPerMl: number;
  concentrationLabel: string;
  sourceNote: string;
}

export const REGIMENS: Record<EpiContext, EpiRegimen> = {
  arrestIvIo: {
    context: 'arrestIvIo',
    label: 'Cardiac arrest — IV / IO',
    doseMgPerKg: 0.01,
    maxDoseMg: 1,
    concentrationMgPerMl: 0.1,
    concentrationLabel: '1:10,000 (0.1 mg/mL)',
    sourceNote:
      'AHA/AAP PALS 2025 Pediatric Cardiac Arrest Algorithm: epinephrine 0.01 mg/kg IV/IO (0.1 mg/mL), max 1 mg.',
  },
  arrestEt: {
    context: 'arrestEt',
    label: 'Cardiac arrest — ET (IV/IO preferred)',
    doseMgPerKg: 0.1,
    maxDoseMg: 10,
    concentrationMgPerMl: 1,
    concentrationLabel: '1:1,000 (1 mg/mL)',
    sourceNote:
      'Historical AHA PALS ET epinephrine 0.1 mg/kg of 1 mg/mL (max 10 mg). 2020/2025 guidance prefers IV/IO over ET when vascular access is available.',
  },
  anaphylaxisIm: {
    context: 'anaphylaxisIm',
    label: 'Anaphylaxis — IM',
    doseMgPerKg: 0.01,
    maxDoseMg: 0.3,
    concentrationMgPerMl: 1,
    concentrationLabel: '1:1,000 (1 mg/mL)',
    sourceNote:
      'AAAAI/ACAAI Anaphylaxis Practice Parameter 2023: 0.01 mg/kg IM of 1 mg/mL; educational max 0.3 mg for prepubertal children (adults often 0.5 mg).',
  },
  nebulizedCroup: {
    context: 'nebulizedCroup',
    label: 'Nebulized L-epinephrine (croup teaching)',
    doseMgPerKg: 0.5,
    maxDoseMg: 5,
    concentrationMgPerMl: 1,
    concentrationLabel: '1:1,000 (1 mg/mL)',
    sourceNote:
      'Common pediatric emergency teaching: nebulized L-epinephrine 0.5 mL/kg of 1:1,000 (0.5 mg/kg) up to 5 mL. Not a PALS cardiac-arrest dose.',
  },
};

export const CONTEXT_OPTIONS = (
  Object.keys(REGIMENS) as EpiContext[]
).map((key) => ({
  value: key,
  label: REGIMENS[key].label,
}));

export function weightToKg(value: number, unit: WeightUnit): number {
  return unit === 'lb' ? value * KG_PER_LB : value;
}

export function weightFromKg(kg: number, unit: WeightUnit): number {
  return unit === 'lb' ? kg / KG_PER_LB : kg;
}

export function formatVolumeMl(ml: number): string {
  if (!Number.isFinite(ml)) return '';
  const rounded = Math.round(ml * 1000) / 1000;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function formatDoseMg(mg: number): string {
  if (!Number.isFinite(mg)) return '';
  const rounded = Math.round(mg * 10000) / 10000;
  if (Number.isInteger(rounded)) return String(rounded);
  return String(rounded)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export function calculatePediatricEpinephrine(
  weightKg: number,
  context: EpiContext,
): PediatricEpinephrineResult | null {
  if (!Number.isFinite(weightKg) || weightKg <= 0) return null;
  const regimen = REGIMENS[context];
  const uncapped = regimen.doseMgPerKg * weightKg;
  const capped = uncapped > regimen.maxDoseMg;
  const doseMg = capped ? regimen.maxDoseMg : uncapped;
  const volumeMl = doseMg / regimen.concentrationMgPerMl;

  return {
    context,
    contextLabel: regimen.label,
    doseMgPerKg: regimen.doseMgPerKg,
    uncappedDoseMg: uncapped,
    doseMg,
    capped,
    maxDoseMg: regimen.maxDoseMg,
    concentrationMgPerMl: regimen.concentrationMgPerMl,
    concentrationLabel: regimen.concentrationLabel,
    volumeMl,
    formattedVolumeMl: formatVolumeMl(volumeMl),
    formattedDoseMg: formatDoseMg(doseMg),
    sourceNote: regimen.sourceNote,
    disclaimer: DISCLAIMER,
  };
}
