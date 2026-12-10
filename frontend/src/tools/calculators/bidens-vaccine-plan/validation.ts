import { formatResultSummary } from './calculation';
import {
  ARCHIVE_NOTICE,
  type BidensVaccinePlanFieldErrors,
  type BidensVaccinePlanInput,
  type BidensVaccinePlanResult,
} from './types';

export interface BidensVaccinePlanValidation {
  errors: BidensVaccinePlanFieldErrors;
  result: BidensVaccinePlanResult;
}

/** Always valid — archival notice only. */
export function validateBidensVaccinePlanInput(
  _input: BidensVaccinePlanInput,
  title = "Biden's Vaccine Plan Calculator",
): BidensVaccinePlanValidation {
  return {
    errors: {},
    result: {
      summaryText: formatResultSummary(title, { summaryText: '', archiveNotice: ARCHIVE_NOTICE }),
      archiveNotice: ARCHIVE_NOTICE,
    },
  };
}
