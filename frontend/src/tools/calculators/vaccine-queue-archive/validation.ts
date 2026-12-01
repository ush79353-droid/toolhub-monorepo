import { buildVaccineQueueArchiveSummary } from './calculation';
import { regionById } from './regions';
import type {
  VaccineQueueArchiveFieldErrors,
  VaccineQueueArchiveInput,
  VaccineQueueArchiveResult,
} from './types';

export interface VaccineQueueArchiveValidation {
  errors: VaccineQueueArchiveFieldErrors;
  result: VaccineQueueArchiveResult;
}

export function validateVaccineQueueArchiveInput(
  input: VaccineQueueArchiveInput,
  title?: string,
): VaccineQueueArchiveValidation {
  const region = regionById(input.regionId);
  return {
    errors: {},
    result: {
      summaryText: buildVaccineQueueArchiveSummary(input.regionId, title),
      headline: region.headline,
      regionDisplayName: region.displayName,
    },
  };
}
