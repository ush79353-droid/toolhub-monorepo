import assert from 'node:assert/strict';
import {
  buildSocialDistancingNoticeSummary,
  formatResultSummary,
} from './calculation';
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
assert.match(summary, /No editable distancing controls/i);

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
  'Social Distancing Calculator - Coronavirus',
  {
    summaryText: '',
    archiveNotice: ARCHIVE_NOTICE,
    relatedSirHref: RELATED_SIR_HREF,
    relatedSirLabel: 'Infectious Disease and Epidemic Calculator (SIR Model)',
  },
  'https://example.com/tools/social-distancing-coronavirus',
);
assert.match(withUrl, /Omega Calculators/);
assert.match(
  withUrl,
  /https:\/\/example\.com\/tools\/social-distancing-coronavirus$/,
);

const v = validateSocialDistancingCoronavirusInput(createDefaultInput());
assert.equal(v.result.archiveNotice, ARCHIVE_NOTICE);
assert.equal(v.result.relatedSirHref, RELATED_SIR_HREF);

console.log('social-distancing-coronavirus calculation.test.ts: ok');