/**
 * Modified Centor / McIsaac score for streptococcal pharyngitis risk.
 *
 * +1 fever ≥38 °C
 * +1 tonsillar exudates or swelling
 * +1 tender anterior cervical lymphadenopathy
 * +1 absence of cough
 * Age: 3–14 +1; 15–44 0; ≥45 −1
 *
 * Total range −1 to 5.
 *
 * Sources: McIsaac WJ et al. CMAJ / related McIsaac modifications of Centor;
 * overview https://pmc.ncbi.nlm.nih.gov/articles/pmid/26755048/
 *
 * Prediction-rule education only — does not prescribe antibiotics or replace testing.
 */

import type { CentorAgeBand, CentorInput, CentorResult, YesNo } from './types';

export function yesNoPoints(value: YesNo): number | null {
  if (value === '') return null;
  if (value === 'yes') return 1;
  if (value === 'no') return 0;
  return null;
}

export function agePoints(band: CentorAgeBand): number | null {
  if (band === '') return null;
  if (band === '3-14') return 1;
  if (band === '15-44') return 0;
  if (band === '45+') return -1;
  return null;
}

export function calculateCentor(input: {
  fever: boolean;
  tonsillarExudate: boolean;
  tenderNodes: boolean;
  coughAbsent: boolean;
  ageBand: Exclude<CentorAgeBand, ''>;
}): CentorResult {
  let total = 0;
  if (input.fever) total += 1;
  if (input.tonsillarExudate) total += 1;
  if (input.tenderNodes) total += 1;
  if (input.coughAbsent) total += 1;
  total += agePoints(input.ageBand) ?? 0;

  let bandLabel: string;
  if (total <= 0) {
    bandLabel =
      '≤0 — commonly associated with low streptococcal probability (educational)';
  } else if (total <= 2) {
    bandLabel =
      '1–2 — intermediate range; testing often considered (educational)';
  } else {
    bandLabel =
      '≥3 — higher probability range in McIsaac literature (educational)';
  }

  return {
    total,
    bandLabel,
    disclaimer:
      'Modified Centor (McIsaac) score is an educational prediction rule for group A strep pharyngitis risk. It does not diagnose infection, prescribe antibiotics, or replace clinical assessment and appropriate testing.',
  };
}

export function calculateCentorFromInput(
  input: CentorInput
): CentorResult | null {
  const fever = yesNoPoints(input.fever);
  const exudate = yesNoPoints(input.tonsillarExudate);
  const nodes = yesNoPoints(input.tenderNodes);
  const noCough = yesNoPoints(input.coughAbsent);
  const age = agePoints(input.ageBand);
  if (
    fever === null ||
    exudate === null ||
    nodes === null ||
    noCough === null ||
    age === null ||
    input.ageBand === ''
  ) {
    return null;
  }
  return calculateCentor({
    fever: fever === 1,
    tonsillarExudate: exudate === 1,
    tenderNodes: nodes === 1,
    coughAbsent: noCough === 1,
    ageBand: input.ageBand,
  });
}
