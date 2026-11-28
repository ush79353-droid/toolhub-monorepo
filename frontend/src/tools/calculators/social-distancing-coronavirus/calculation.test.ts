import assert from 'node:assert/strict';
import { buildSocialDistancingNoticeSummary } from './calculation';
import {
  ARCHIVE_NOTICE,
  RELATED_SIR_HREF,
  createDefaultInput,
} from './types';
import { validateSocialDistancingCoronavirusInput } from './validation';

assert.match(ARCHIVE_NOTICE, /no longer available/i);
assert.match(ARCHIVE_NOTICE, /pandemic are over/i);
assert.match(RELATED_SIR_HREF, /sir-model/);

const summary = buildSocialDistancingNoticeSummary(
  'Social Distancing Calculator - Coronavirus',
);
assert.match(summary, /no longer available/i);
assert.match(summary, /SIR Model/i);
assert.doesNotMatch(summary, /live risk/i);
assert.match(summary, /does not estimate distancing risk/i);

const v = validateSocialDistancingCoronavirusInput(createDefaultInput());
assert.equal(v.result.archiveNotice, ARCHIVE_NOTICE);
assert.equal(v.result.relatedSirHref, RELATED_SIR_HREF);

console.log('social-distancing-coronavirus calculation.test.ts: ok');
