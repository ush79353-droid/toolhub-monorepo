import assert from 'node:assert/strict';
import { buildBidensVaccinePlanNoticeSummary, formatResultSummary } from './calculation';
import { ARCHIVE_NOTICE, createDefaultInput } from './types';
import { validateBidensVaccinePlanInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  assert.equal(formatResultSummary('Test', null), '');
  assert.equal(formatResultSummary('Test', { summaryText: '', archiveNotice: '   ' }), '');
  const withUrl = formatResultSummary(
    "Biden's Vaccine Plan Calculator",
    { summaryText: '', archiveNotice: ARCHIVE_NOTICE },
    'https://example.com/tools/bidens-vaccine-plan',
  );
  assert.ok(withUrl.endsWith('https://example.com/tools/bidens-vaccine-plan'));
  assert.match(withUrl, /Inputs: None/i);
  assert.match(withUrl, /Live outputs: None/i);
}

{
  assert.equal(ARCHIVE_NOTICE, WORKED_EXAMPLE.outputs.archiveNotice);
  const summary = buildBidensVaccinePlanNoticeSummary(
    WORKED_EXAMPLE.inputs.toolTitle,
  );
  assert.match(summary, /70%/);
  assert.match(summary, /100 million/i);
  assert.equal(WORKED_EXAMPLE.outputs.summaryIncludes70Percent, true);
  assert.equal(WORKED_EXAMPLE.outputs.summaryIncludes100Million, true);
  assert.ok(summary.includes(WORKED_EXAMPLE.outputs.archiveNotice));
}

console.log('bidens-vaccine-plan calculation.test.ts: ok');
