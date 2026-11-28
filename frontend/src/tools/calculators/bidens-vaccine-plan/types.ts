/** Archived US COVID vaccination-plan article widget — no live math. */

export interface BidensVaccinePlanInput {
  noticeVersion: number;
}

export interface BidensVaccinePlanResult {
  summaryText: string;
  archiveNotice: string;
}

export type BidensVaccinePlanFieldErrors = {
  form?: string;
};

export const ARCHIVE_NOTICE =
  'All the necessary COVID vaccines have been manufactured for the initial vaccination phase; hence, the calculations are no longer valid or required. Feel free to enjoy the article.';

export function createDefaultInput(): BidensVaccinePlanInput {
  return { noticeVersion: 0 };
}

export function createEmptyInput(): BidensVaccinePlanInput {
  return createDefaultInput();
}
