/**
 * ACR TI-RADS (2017) — Thyroid Imaging Reporting and Data System.
 *
 * Points (Tessler et al., J Am Coll Radiol 2017;14:587–595):
 *   Composition (choose 1): cystic/spongiform 0, mixed 1, solid 2
 *   Echogenicity (choose 1): anechoic 0, hyper/iso 1, hypo 2, very hypo 3
 *   Shape (choose 1): wider-than-tall 0, taller-than-wide 3
 *   Margin (choose 1): smooth/ill-defined 0, lobulated/irregular 2, ETE 3
 *   Echogenic foci (sum all that apply): none/large comet-tail 0,
 *     macrocalcifications 1, peripheral/rim 2, punctate 3
 *
 * Levels: 0 → TR1; 1–2 → TR2 (isolated 1-point totals are uncommon and are
 * managed like TR2 / no FNA); 3 → TR3; 4–6 → TR4; ≥7 → TR5.
 *
 * FNA / follow-up size thresholds follow the ACR white-paper chart.
 * Educational decision support only — not a diagnosis.
 */

import type {
  CompositionChoice,
  EchogenicityChoice,
  EchogenicFociFlags,
  MarginChoice,
  ShapeChoice,
  TiradsInput,
  TiradsLevel,
  TiradsResult,
} from './types';

export const SOURCE_NOTE =
  'ACR TI-RADS 2017 (Tessler FN et al., J Am Coll Radiol. 2017;14:587-595). Echogenic foci points accumulate when multiple types apply. Size thresholds are ACR chart values.';

export const DISCLAIMER =
  'Educational ultrasound scoring worksheet only. Not a diagnosis, biopsy order, or substitute for radiology/endocrinology judgment. Findings are not stored.';

const COMPOSITION_POINTS: Record<Exclude<CompositionChoice, null>, number> = {
  cystic_spongiform: 0,
  mixed: 1,
  solid: 2,
};

const ECHOGENICITY_POINTS: Record<Exclude<EchogenicityChoice, null>, number> = {
  anechoic: 0,
  hyper_iso: 1,
  hypoechoic: 2,
  very_hypoechoic: 3,
};

const SHAPE_POINTS: Record<Exclude<ShapeChoice, null>, number> = {
  wider: 0,
  taller: 3,
};

const MARGIN_POINTS: Record<Exclude<MarginChoice, null>, number> = {
  smooth: 0,
  lobulated: 2,
  ete: 3,
};

export function compositionPoints(c: Exclude<CompositionChoice, null>): number {
  return COMPOSITION_POINTS[c];
}

export function echogenicityPoints(
  e: Exclude<EchogenicityChoice, null>,
): number {
  return ECHOGENICITY_POINTS[e];
}

export function shapePoints(s: Exclude<ShapeChoice, null>): number {
  return SHAPE_POINTS[s];
}

export function marginPoints(m: Exclude<MarginChoice, null>): number {
  return MARGIN_POINTS[m];
}

/** ACR: sum all applicable foci; none/comet-tail contributes 0. */
export function fociPoints(foci: EchogenicFociFlags): number {
  if (foci.noneOrCometTail) return 0;
  let pts = 0;
  if (foci.macrocalcifications) pts += 1;
  if (foci.rimCalcifications) pts += 2;
  if (foci.punctate) pts += 3;
  return pts;
}

export function classifyTirads(total: number): TiradsLevel {
  if (total <= 0) return 'TR1';
  if (total <= 2) return 'TR2';
  if (total === 3) return 'TR3';
  if (total <= 6) return 'TR4';
  return 'TR5';
}

const LEVEL_META: Record<
  TiradsLevel,
  { label: string; risk: string; recommendation: string }
> = {
  TR1: {
    label: 'TR1: Benign',
    risk: '<2%',
    recommendation: 'No FNA recommended (ACR chart).',
  },
  TR2: {
    label: 'TR2: Not suspicious',
    risk: '<2%',
    recommendation: 'No FNA recommended (ACR chart).',
  },
  TR3: {
    label: 'TR3: Mildly suspicious',
    risk: '~5%',
    recommendation:
      'FNA if ≥ 2.5 cm; follow-up ultrasound if ≥ 1.5 cm (ACR chart).',
  },
  TR4: {
    label: 'TR4: Moderately suspicious',
    risk: '5–20%',
    recommendation:
      'FNA if ≥ 1.5 cm; follow-up ultrasound if ≥ 1.0 cm (ACR chart).',
  },
  TR5: {
    label: 'TR5: Highly suspicious',
    risk: '>20%',
    recommendation:
      'FNA if ≥ 1.0 cm; follow-up ultrasound if ≥ 0.5 cm (ACR chart).',
  },
};

export function calculateTirads(input: TiradsInput): TiradsResult | null {
  if (
    input.composition == null ||
    input.echogenicity == null ||
    input.shape == null ||
    input.margin == null
  ) {
    return null;
  }

  const hasFociSelection =
    input.foci.noneOrCometTail ||
    input.foci.macrocalcifications ||
    input.foci.rimCalcifications ||
    input.foci.punctate;
  if (!hasFociSelection) return null;

  const total =
    compositionPoints(input.composition) +
    echogenicityPoints(input.echogenicity) +
    shapePoints(input.shape) +
    marginPoints(input.margin) +
    fociPoints(input.foci);

  const level = classifyTirads(total);
  const meta = LEVEL_META[level];

  return {
    totalPoints: total,
    level,
    levelLabel: meta.label,
    malignancyRisk: meta.risk,
    recommendation: meta.recommendation,
    interpretation: `${meta.label}. Estimated malignancy risk ${meta.risk} in the ACR TI-RADS teaching bands. ${meta.recommendation} Correlate with nodule size and clinical context.`,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
