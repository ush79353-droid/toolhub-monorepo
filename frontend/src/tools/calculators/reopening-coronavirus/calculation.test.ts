import assert from 'node:assert/strict';
import {
  buildReopeningCoronavirusNoticeSummary,
  formatResultSummary,
} from './calculation';
import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  RELATED_SIR_LABEL,
  createDefaultInput,
} from './types';
import { validateReopeningCoronavirusInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.match(ARCHIVE_NOTICE, /no longer available/i);
assert.match(ARCHIVE_NOTICE, /fully reopened/i);
assert.match(RELATED_SIR_HREF, /sir-model/);

const summary = buildReopeningCoronavirusNoticeSummary(
  'Reopening Calculator – Coronavirus',
);
assert.match(summary, /no longer available/i);
assert.match(summary, /SIR Model/i);
assert.match(summary, /No inputs, projection outputs/i);

assert.equal(formatResultSummary('T', null), '');
assert.equal(formatResultSummary('T', undefined), '');
assert.equal(
  formatResultSummary('T', {
    summaryText: '',
    archiveNotice: '',
    relatedSirHref: RELATED_SIR_HREF,
    relatedSirLabel: 'SIR',
  }),
  '',
);

const withUrl = formatResultSummary(
  'Reopening Calculator – Coronavirus',
  {
    summaryText: '',
    archiveNotice: ARCHIVE_NOTICE,
    relatedSirHref: RELATED_SIR_HREF,
    relatedSirLabel: 'Infectious Disease and Epidemic Calculator (SIR Model)',
  },
  'https://example.com/tools/reopening-coronavirus',
);
assert.match(withUrl, /Omega Calculators/);
assert.match(withUrl, /https:\/\/example\.com\/tools\/reopening-coronavirus$/);

const v = validateReopeningCoronavirusInput(createDefaultInput());
assert.equal(v.result.archiveNotice, ARCHIVE_NOTICE);
assert.equal(v.result.relatedSirHref, RELATED_SIR_HREF);

{
  const summary = buildReopeningCoronavirusNoticeSummary(
    WORKED_EXAMPLE.inputs.toolTitle,
  );
  assert.equal(summary, WORKED_EXAMPLE.outputs.summary);
  assert.equal(ARCHIVE_NOTICE, WORKED_EXAMPLE.outputs.archiveNotice);
  assert.equal(RELATED_SIR_HREF, WORKED_EXAMPLE.outputs.relatedSirHref);
  assert.equal(RELATED_SIR_LABEL, WORKED_EXAMPLE.outputs.relatedSirLabel);
}

console.log('reopening-coronavirus calculation.test.ts: ok');

