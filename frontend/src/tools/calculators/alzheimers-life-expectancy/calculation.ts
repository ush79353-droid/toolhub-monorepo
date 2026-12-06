/**
 * Alzheimer's stage duration / life-expectancy lookup (Global Deterioration
 * Scale educational table matching the reference screenshot/prompt).
 *
 * This is NOT an individualized survival model. Ranges are population-style
 * educational estimates that vary widely by age and comorbidity.
 *
 * Stage 1 (no cognitive impairment): duration and LE not applicable.
 * Stages 2–7: screenshot/prompt ranges (verified against task packet):
 *  2: ~15 years; LE more than 10 years
 *  3: 2–7 years; LE about 10 years
 *  4: ~2 years; LE 3–8 years
 *  5: ~1.5 years; LE 1.5–6.5 years
 *  6: ~2.5 years; LE 4 years or less
 *  7: ~1.5–2.5 years; LE 2.5 years or less
 */

import type { AlzheimersResult, AlzheimersStage } from './types';

export interface StageRow {
  stage: AlzheimersStage;
  label: string;
  duration: string;
  lifeExpectancy: string;
}

export const ALZHEIMERS_STAGES: readonly StageRow[] = [
  {
    stage: '1',
    label: 'No cognitive impairment',
    duration: 'Not applicable',
    lifeExpectancy: 'Not applicable',
  },
  {
    stage: '2',
    label: 'Very mild cognitive decline',
    duration: 'About 15 years',
    lifeExpectancy: 'More than 10 years',
  },
  {
    stage: '3',
    label: 'Mild cognitive decline',
    duration: '2–7 years',
    lifeExpectancy: 'About 10 years',
  },
  {
    stage: '4',
    label: 'Moderate cognitive decline',
    duration: 'About 2 years',
    lifeExpectancy: '3–8 years',
  },
  {
    stage: '5',
    label: 'Moderately severe cognitive decline',
    duration: 'About 1.5 years',
    lifeExpectancy: '1.5–6.5 years',
  },
  {
    stage: '6',
    label: 'Severe cognitive decline',
    duration: 'About 2.5 years',
    lifeExpectancy: '4 years or less',
  },
  {
    stage: '7',
    label: 'Very severe cognitive decline',
    duration: 'About 1.5–2.5 years',
    lifeExpectancy: '2.5 years or less',
  },
] as const;

export function lookupAlzheimersStage(
  stage: AlzheimersStage,
): AlzheimersResult | null {
  const row = ALZHEIMERS_STAGES.find((s) => s.stage === stage);
  if (!row) return null;
  return {
    stage: row.stage,
    stageLabel: row.label,
    duration: row.duration,
    lifeExpectancy: row.lifeExpectancy,
    disclaimer:
      'Educational Global Deterioration Scale (GDS) stage lookup only. Durations and life-expectancy ranges vary substantially between people and depend on age, coexisting illness, and other factors. Not medical advice and not an individualized prognosis or death-date estimate. Not a biomarker staging system.',
  };
}

export function calculateAlzheimersLifeExpectancy(input: {
  stage: AlzheimersStage;
}): AlzheimersResult | null {
  return lookupAlzheimersStage(input.stage);
}
