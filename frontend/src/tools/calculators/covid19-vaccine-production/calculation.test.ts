import assert from 'node:assert/strict';
import {
  buildCovid19VaccineProductionNoticeSummary,
  formatResultSummary,
} from './calculation';
import { ARCHIVE_NOTICE, createDefaultInput } from './types';
import { validateCovid19VaccineProductionInput } from './validation';

assert.match(ARCHIVE_NOTICE, /vaccinations have been manufactured/i);
assert.match(
  buildCovid19VaccineProductionNoticeSummary('COVID-19 Vaccine Production Calculator'),
  /no longer valid/i,
);
assert.match(
  formatResultSummary(
    'COVID-19 Vaccine Production Calculator',
    validateCovid19VaccineProductionInput(createDefaultInput()).result,
    'https://example.com/tools/covid19-vaccine-production',
  ),
  /Archived calculator/,
);
assert.equal(formatResultSummary('T', null, ''), '');
assert.equal(
  validateCovid19VaccineProductionInput(createDefaultInput()).result.archiveNotice,
  ARCHIVE_NOTICE,
);
console.log('covid19-vaccine-production calculation.test.ts: ok');
