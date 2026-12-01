/**
 * EtG educational panel — no drinks→urine EtG predictive engine.
 *
 * Blood-alcohol (Widmark) equations do not predict urinary ethyl glucuronide.
 * Peak urine EtG after a given drink count is highly variable; public
 * calculators that invent a C0 from drinks alone are not used here.
 * First-order decay never reaches exact 0 ng/mL in finite time; labs report
 * against an assay limit (commonly 500 ng/mL or lower).
 *
 * This module returns an explicit unavailable state for numeric outputs.
 */

import type { EtgInput, EtgResult } from './types';

export const SOURCE_NOTE =
  'Educational only. Urinary EtG pharmacokinetics vary; BAC formulas do not equal urine EtG. Common immunoassay cutoffs include 500 ng/mL (assay-dependent).';

export const DISCLAIMER =
  'Not a laboratory result, workplace test prediction, or medical/legal advice. Do not use invented drink-to-EtG formulas to “beat” a test.';

export const UNAVAILABLE_REASON =
  'Estimated current urine EtG and clearance clocks are unavailable: no verified public coefficient set maps standard drinks + weight + sex to urinary EtG (ng/mL) with validation limits suitable for prediction. A blood-alcohol equation is not a urine EtG model.';

export const ASSAY_NOTE =
  'First-order decay never reaches exact 0 ng/mL in finite time. Labs report against an assay limit of quantification / cutoff (often 500 ng/mL; sometimes 100 ng/mL). “Time to zero” is not a scientifically defined clearance endpoint.';

export function calculateEtg(_input: EtgInput): EtgResult {
  return {
    currentEtgNgMl: null,
    timeTo500: null,
    timeToZero: null,
    unavailableReason: UNAVAILABLE_REASON,
    assayNote: ASSAY_NOTE,
    disclaimer: DISCLAIMER,
    sourceNote: SOURCE_NOTE,
  };
}
