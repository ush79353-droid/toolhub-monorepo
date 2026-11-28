import assert from 'node:assert/strict';
import { buildVaccineQueueArchiveSummary } from './calculation';
import { VACCINE_QUEUE_REGIONS } from './regions';
import { createDefaultInput } from './types';
import { validateVaccineQueueArchiveInput } from './validation';

assert.ok(VACCINE_QUEUE_REGIONS.length === 12);

for (const region of VACCINE_QUEUE_REGIONS) {
  const summary = buildVaccineQueueArchiveSummary(region.id);
  assert.match(summary, /No more vaccine queues/i);
  assert.match(summary, new RegExp(region.displayName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'));
  assert.match(summary, /no eligibility questions/i);
  assert.ok(region.officialAuthorityUrl.startsWith('https://'));
  const v = validateVaccineQueueArchiveInput(createDefaultInput(region.id));
  assert.equal(v.result.regionDisplayName, region.displayName);
}

const au = VACCINE_QUEUE_REGIONS.find((r) => r.id === 'australia')!;
assert.match(au.officialAuthorityUrl, /health\.gov\.au/);
assert.match(au.slug, /australia/);

console.log('vaccine-queue-archive calculation.test.ts: ok');
