import assert from 'node:assert/strict';
import { buildReopeningCoronavirusNoticeSummary } from './calculation';
import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  createDefaultInput,
} from './types';
import { validateReopeningCoronavirusInput } from './validation';

assert.match(ARCHIVE_NOTICE, /no longer available/i);
assert.match(ARCHIVE_NOTICE, /fully reopened/i);
assert.match(RELATED_SIR_HREF, /sir-model/);

const summary = buildReopeningCoronavirusNoticeSummary(
  'Reopening Calculator – Coronavirus',
);
assert.match(summary, /no longer available/i);
assert.match(summary, /SIR Model/i);
assert.doesNotMatch(summary, /recommend reopening/i);

const v = validateReopeningCoronavirusInput(createDefaultInput());
assert.equal(v.result.archiveNotice, ARCHIVE_NOTICE);
assert.equal(v.result.relatedSirHref, RELATED_SIR_HREF);

console.log('reopening-coronavirus calculation.test.ts: ok');
