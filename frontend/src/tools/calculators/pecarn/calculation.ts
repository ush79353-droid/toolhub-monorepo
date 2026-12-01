/**
 * PECARN rule for ciTBI after pediatric blunt head trauma.
 * Kuppermann N et al. Lancet 2009;374:1160-70.
 *
 * Eligibility (educational): GCS 14–15 after blunt trauma; not for
 * penetrating injury / obvious need for CT.
 *
 * <2 years high-risk predictors: GCS≤14, palpable skull fracture, AMS.
 * <2 years intermediate: occipital/parietal/temporal hematoma, LOC≥5 s,
 *   severe mechanism, not acting normally per parent.
 *
 * ≥2 years high-risk: GCS≤14, signs of basilar skull fracture, AMS.
 * ≥2 years intermediate: history of LOC, history of vomiting, severe
 *   mechanism, severe headache.
 *
 * High-risk → CT recommended.
 * Intermediate → observation vs CT (shared decision; not mandatory CT).
 * All predictors negative → very low risk; CT not recommended.
 * Incomplete answers → no low-risk classification.
 */

import type { AgeGroup, PecarnResult } from './types';

export const SOURCE_NOTE =
  'Kuppermann et al. PECARN ciTBI prediction rules (Lancet 2009). Age-specific trees; observation is an option for intermediate risk.';

export const DISCLAIMER =
  'Educational decision-support for the validated PECARN population. Not a mandatory imaging order. Incomplete answers do not classify as low risk.';

export const HIGH_RISK_ITEMS: Record<AgeGroup, string[]> = {
  under2: [
    'GCS ≤ 14',
    'Any palpable skull fracture',
    'Altered mental status (agitation, somnolence, slow response, repetitive questioning)',
  ],
  age2plus: [
    'GCS ≤ 14',
    'Signs of basilar skull fracture',
    'Altered mental status (agitation, somnolence, slow response, repetitive questioning)',
  ],
};

export const INTERMEDIATE_ITEMS: Record<AgeGroup, string[]> = {
  under2: [
    'Occipital, parietal, or temporal scalp hematoma',
    'History of LOC ≥ 5 seconds',
    'Severe mechanism of injury',
    'Not acting normally per parent',
  ],
  age2plus: [
    'History of LOC',
    'History of vomiting',
    'Severe mechanism of injury',
    'Severe headache',
  ],
};

export function calculatePecarn(params: {
  ageGroup: AgeGroup;
  highRiskPresent: 'yes' | 'no';
  intermediatePresent: 'yes' | 'no' | null;
}): PecarnResult {
  if (params.highRiskPresent === 'yes') {
    return {
      pathway: 'high',
      recommendation: 'CT recommended (high-risk predictor present).',
      riskNote:
        'High-risk PECARN predictors are associated with higher ciTBI risk in the derivation/validation cohorts.',
      disclaimer: DISCLAIMER,
      sourceNote: SOURCE_NOTE,
    };
  }

  if (params.intermediatePresent == null) {
    throw new Error('Intermediate answer required when high-risk is No');
  }

  if (params.intermediatePresent === 'yes') {
    return {
      pathway: 'intermediate',
      recommendation:
        'Observation versus CT — shared decision; CT is not mandatory solely based on intermediate predictors.',
      riskNote:
        'Intermediate predictors confer elevated but lower risk than the high-risk node; observation is a validated option.',
      disclaimer: DISCLAIMER,
      sourceNote: SOURCE_NOTE,
    };
  }

  return {
    pathway: 'low',
    recommendation:
      'Very low risk of ciTBI — CT not recommended for the purpose of detecting ciTBI when the rule applies.',
    riskNote:
      'All age-specific PECARN predictors negative. Applies only when history/exam are complete for the rule.',
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
