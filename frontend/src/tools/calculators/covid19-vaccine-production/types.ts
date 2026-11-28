/** Archived COVID-19 vaccine production article — no live manufacturing math. */

export interface Covid19VaccineProductionInput {
  noticeVersion: number;
}

export interface Covid19VaccineProductionResult {
  summaryText: string;
  archiveNotice: string;
}

export type Covid19VaccineProductionFieldErrors = {
  form?: string;
};

export const ARCHIVE_NOTICE =
  'All the necessary COVID vaccinations have been manufactured for the initial vaccination phase; hence, the calculations are no longer valid or required. Feel free to enjoy the article.';

export function createDefaultInput(): Covid19VaccineProductionInput {
  return { noticeVersion: 0 };
}

export function createEmptyInput(): Covid19VaccineProductionInput {
  return createDefaultInput();
}
