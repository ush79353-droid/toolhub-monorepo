import assert from 'node:assert/strict';
import { buildBidensVaccinePlanNoticeSummary } from './calculation';
import { ARCHIVE_NOTICE, createDefaultInput } from './types';
import { validateBidensVaccinePlanInput } from './validation';

{
  assert.match(
    ARCHIVE_NOTICE,
    /All the necessary COVID vaccines have been manufactured/i,
  );
  assert.match(ARCHIVE_NOTICE, /calculations are no longer valid/i);
}

{
  const summary = buildBidensVaccinePlanNoticeSummary(
    "Biden's Vaccine Plan Calculator",
  );
  assert.match(summary, /manufactured for the initial vaccination phase/i);
  assert.match(summary, /70%/);
  assert.match(summary, /100 million/i);
  assert.doesNotMatch(summary, /remaining doses to manufacture/i);
}

{
  const v = validateBidensVaccinePlanInput(createDefaultInput());
  assert.equal(v.result.archiveNotice, ARCHIVE_NOTICE);
  assert.ok(v.result.summaryText.includes(ARCHIVE_NOTICE));
}

console.log('bidens-vaccine-plan calculation.test.ts: ok');
