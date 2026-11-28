/** Archived COVID reopening calculator — notice only, no live math. */

export interface ReopeningCoronavirusInput {
  noticeVersion: number;
}

export interface ReopeningCoronavirusResult {
  summaryText: string;
  archiveNotice: string;
  relatedSirHref: string;
  relatedSirLabel: string;
}

export type ReopeningCoronavirusFieldErrors = {
  form?: string;
};

export const ARCHIVE_NOTICE =
  'This calculator is no longer available as the world has now fully reopened after the COVID-19 pandemic.';

export const RELATED_SIR_HREF =
  '/tools/infectious-disease-and-epidemic-calculator-sir-model';

export const RELATED_SIR_LABEL =
  'Infectious Disease and Epidemic Calculator (SIR Model)';

export function createDefaultInput(): ReopeningCoronavirusInput {
  return { noticeVersion: 0 };
}

export function createEmptyInput(): ReopeningCoronavirusInput {
  return createDefaultInput();
}
