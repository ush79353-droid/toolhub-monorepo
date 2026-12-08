/**
 * Verified Mongo catalog slug for Plastic Footprint Calculator
 * (`6af46f16a27d8d1d4e9909d0`). Row exists; module may still be undeveloped.
 */
export const PLASTIC_FOOTPRINT_SLUG = 'plastic-footprint-calculator' as const;

export const PLASTIC_FOOTPRINT_HREF =
  `/tools/${PLASTIC_FOOTPRINT_SLUG}` as const;

/** Canonical slug for this unavailable notice tool. */
export const COVID_19_WASTE_SLUG = 'covid-19-waste-calculator' as const;

/** No editable inputs — unavailable notice only (ADR-023 screenshot). */
export interface Covid19WasteInput {
  noticeVersion: number;
}

export interface Covid19WasteResult {
  summaryText: string;
  plasticFootprintHref: typeof PLASTIC_FOOTPRINT_HREF;
}

export type Covid19WasteFieldErrors = {
  form?: string;
};

export function createDefaultInput(): Covid19WasteInput {
  return { noticeVersion: 0 };
}
