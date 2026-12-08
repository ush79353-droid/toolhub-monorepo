import { buildCovid19WasteNoticeSummary } from './calculation';
import {
  PLASTIC_FOOTPRINT_HREF,
  type Covid19WasteFieldErrors,
  type Covid19WasteInput,
  type Covid19WasteResult,
} from './types';

export function validateCovid19WasteInput(
  _input: Covid19WasteInput,
  title = 'COVID-19 Waste Calculator',
): {
  isValid: boolean;
  errors: Covid19WasteFieldErrors;
  result: Covid19WasteResult;
} {
  return {
    isValid: true,
    errors: {},
    result: {
      summaryText: buildCovid19WasteNoticeSummary(title),
      plasticFootprintHref: PLASTIC_FOOTPRINT_HREF,
    },
  };
}
