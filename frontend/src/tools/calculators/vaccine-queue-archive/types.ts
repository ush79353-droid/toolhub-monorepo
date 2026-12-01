import type { VaccineQueueRegionId } from './regions';

export interface VaccineQueueArchiveInput {
  noticeVersion: number;
  regionId: VaccineQueueRegionId;
}

export interface VaccineQueueArchiveResult {
  summaryText: string;
  headline: string;
  regionDisplayName: string;
}

export type VaccineQueueArchiveFieldErrors = {
  form?: string;
};

export function createDefaultInput(
  regionId: VaccineQueueRegionId,
): VaccineQueueArchiveInput {
  return { noticeVersion: 0, regionId };
}

export function createEmptyInput(
  regionId: VaccineQueueRegionId,
): VaccineQueueArchiveInput {
  return createDefaultInput(regionId);
}
