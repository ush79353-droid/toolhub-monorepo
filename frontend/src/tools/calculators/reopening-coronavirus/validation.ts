import { formatResultSummary } from './calculation';
import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  RELATED_SIR_LABEL,
  type ReopeningCoronavirusFieldErrors,
  type ReopeningCoronavirusInput,
  type ReopeningCoronavirusResult,
} from './types';

export interface ReopeningCoronavirusValidation {
  errors: ReopeningCoronavirusFieldErrors;
  result: ReopeningCoronavirusResult;
}

/** Always valid — archival notice only. */
export function validateReopeningCoronavirusInput(
  _input: ReopeningCoronavirusInput,
  title = 'Reopening Calculator – Coronavirus',
): ReopeningCoronavirusValidation {
  return {
    errors: {},
    result: {
      summaryText: formatResultSummary(title, {
        summaryText: '',
        archiveNotice: ARCHIVE_NOTICE,
        relatedSirHref: RELATED_SIR_HREF,
        relatedSirLabel: RELATED_SIR_LABEL,
      }),
      archiveNotice: ARCHIVE_NOTICE,
      relatedSirHref: RELATED_SIR_HREF,
      relatedSirLabel: RELATED_SIR_LABEL,
    },
  };
}
