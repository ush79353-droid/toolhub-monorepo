/**
 * Medical imaging effective dose worksheet.
 *
 * Total (mSv) = effective dose per exam (mSv) × number of exams
 * % annual US average = total ÷ 6.2 mSv/year × 100
 * % natural background = total ÷ 3.1 mSv/year × 100
 *
 * Dose tables: xrayrisk.com catalog (Omni Medical Radiation Calculator, 2026).
 * Annual / background references: same Omni tool (6.2 mSv/year US average;
 * 3–3.1 mSv/year natural background in article text).
 */

import {
  ANNUAL_US_AVERAGE_MSV,
  DOSE_SOURCE_NOTE,
  NATURAL_BACKGROUND_MSV,
} from './dose-catalog';
import type { MedicalRadiationResult } from './types';

export {
  ANNUAL_US_AVERAGE_MSV,
  DOSE_SOURCE_NOTE,
  NATURAL_BACKGROUND_MSV,
};

export const DISCLAIMER =
  'Educational average effective doses only. Values vary with protocol, equipment, and patient factors. Do not use to avoid medically indicated imaging. Not individualized risk assessment.';

export function formatDoseMSv(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  if (abs === 0) return '0';
  if (abs >= 100) return value.toFixed(1).replace(/\.0$/, '');
  if (abs >= 10) return value.toFixed(2).replace(/\.?0+$/, '');
  if (abs >= 1) return value.toFixed(2).replace(/\.?0+$/, '');
  if (abs >= 0.01) {
    const s = value.toFixed(3);
    return s.replace(/\.?0+$/, '');
  }
  if (abs >= 0.001) return value.toFixed(4).replace(/\.?0+$/, '');
  return value.toPrecision(2);
}

export function formatPercentOfReference(totalMSv: number, referenceMSv: number): number {
  return (totalMSv / referenceMSv) * 100;
}

export function formatPercentDisplay(value: number): string {
  return value.toFixed(2).replace(/\.?0+$/, '');
}

export function computeTotalDoseMSv(
  effectiveDosePerExamMSv: number,
  examCount: number,
): number {
  return effectiveDosePerExamMSv * examCount;
}

export function calculateMedicalRadiation(opts: {
  effectiveDosePerExamMSv: number;
  examCount: number;
  examLabel: string;
  procedureLabel: string;
}): MedicalRadiationResult | null {
  const { effectiveDosePerExamMSv, examCount, examLabel, procedureLabel } = opts;
  if (!(effectiveDosePerExamMSv > 0) || !(examCount >= 0)) return null;
  if (!Number.isFinite(effectiveDosePerExamMSv) || !Number.isFinite(examCount)) {
    return null;
  }

  const totalDoseMSv = computeTotalDoseMSv(effectiveDosePerExamMSv, examCount);
  const percentOfAnnualUS = formatPercentOfReference(
    totalDoseMSv,
    ANNUAL_US_AVERAGE_MSV,
  );
  const percentOfNaturalBackground = formatPercentOfReference(
    totalDoseMSv,
    NATURAL_BACKGROUND_MSV,
  );

  return {
    effectiveDosePerExamMSv,
    examCount,
    totalDoseMSv,
    formattedEffectiveDose: formatDoseMSv(effectiveDosePerExamMSv),
    formattedTotalDose: formatDoseMSv(totalDoseMSv),
    percentOfAnnualUS,
    percentOfNaturalBackground,
    formattedPercentAnnual: formatPercentDisplay(percentOfAnnualUS),
    formattedPercentBackground: formatPercentDisplay(percentOfNaturalBackground),
    examLabel,
    procedureLabel,
    sourceNote: DOSE_SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}