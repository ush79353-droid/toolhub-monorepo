/** Archived COVID social distancing calculator — notice only, no live math. */

export interface SocialDistancingCoronavirusInput {
  noticeVersion: number;
}

export interface SocialDistancingCoronavirusResult {
  summaryText: string;
  archiveNotice: string;
  relatedSirHref: string;
  relatedSirLabel: string;
}

export type SocialDistancingCoronavirusFieldErrors = {
  form?: string;
};

export const ARCHIVE_NOTICE =
  'Sorry, but since the days of the pandemic are over, this calculator is no longer available.';

export const RELATED_SIR_HREF =
  '/tools/infectious-disease-and-epidemic-calculator-sir-model';

export const RELATED_SIR_LABEL =
  'Infectious Disease and Epidemic Calculator (SIR Model)';

export function createDefaultInput(): SocialDistancingCoronavirusInput {
  return { noticeVersion: 0 };
}

export function createEmptyInput(): SocialDistancingCoronavirusInput {
  return createDefaultInput();
}
