import { formatResultSummary } from './calculation';
import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  RELATED_SIR_LABEL,
  type SocialDistancingCoronavirusFieldErrors,
  type SocialDistancingCoronavirusInput,
  type SocialDistancingCoronavirusResult,
} from './types';

export interface SocialDistancingCoronavirusValidation {
  errors: SocialDistancingCoronavirusFieldErrors;
  result: SocialDistancingCoronavirusResult;
}

/** Always valid — archival notice only. */
export function validateSocialDistancingCoronavirusInput(
  _input: SocialDistancingCoronavirusInput,
  title = 'Social Distancing Calculator - Coronavirus',
): SocialDistancingCoronavirusValidation {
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