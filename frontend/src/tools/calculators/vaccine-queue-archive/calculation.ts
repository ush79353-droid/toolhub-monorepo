import { regionById, type VaccineQueueRegionId } from './regions';

export const SOURCE_NOTE =
  'Archival COVID-19 vaccine-queue pages. Initial-rollout priority queues have ended; consult the local health authority for current vaccine information.';

export function buildVaccineQueueArchiveSummary(
  regionId: VaccineQueueRegionId,
  title?: string,
): string {
  const region = regionById(regionId);
  const toolTitle =
    title?.trim() || `Vaccine Queue Calculator for ${region.displayName}`;
  return [
    `${toolTitle} | Omega Calculators`,
    region.headline,
    `Consult ${region.officialAuthorityLabel} (${region.officialAuthorityUrl}) for current vaccine information.`,
    'This archival page has no eligibility questions, queue ranks, delivery dates, or numeric results.',
    SOURCE_NOTE,
  ].join('\n');
}
