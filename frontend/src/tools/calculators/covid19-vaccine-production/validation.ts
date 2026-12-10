import { formatResultSummary } from './calculation';
import {
  ARCHIVE_NOTICE,
  type Covid19VaccineProductionFieldErrors,
  type Covid19VaccineProductionInput,
  type Covid19VaccineProductionResult,
} from './types';

export interface Covid19VaccineProductionValidation {
  errors: Covid19VaccineProductionFieldErrors;
  result: Covid19VaccineProductionResult;
}

export function validateCovid19VaccineProductionInput(
  _input: Covid19VaccineProductionInput,
  title = 'COVID-19 Vaccine Production Calculator',
): Covid19VaccineProductionValidation {
  return {
    errors: {},
    result: {
      summaryText: formatResultSummary(title, {
        summaryText: '',
        archiveNotice: ARCHIVE_NOTICE,
      }),
      archiveNotice: ARCHIVE_NOTICE,
    },
  };
}
