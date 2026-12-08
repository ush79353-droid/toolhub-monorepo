import assert from 'node:assert/strict';
import {
  buildCovid19WasteNoticeSummary,
  getPlasticFootprintHref,
} from './calculation';
import { createDefaultInput, PLASTIC_FOOTPRINT_HREF } from './types';
import { validateCovid19WasteInput } from './validation';

{
  const href = getPlasticFootprintHref();
  assert.equal(href, '/tools/plastic-footprint-calculator');
  assert.equal(href, PLASTIC_FOOTPRINT_HREF);
}

{
  const summary = buildCovid19WasteNoticeSummary('COVID-19 Waste Calculator');
  assert.match(summary, /unavailable at this time/i);
  assert.match(summary, /does not invent/i);
  assert.match(summary, /plastic-footprint-calculator/);
  assert.doesNotMatch(summary, /kg CO2|N95|surgical mask footprint of/i);
}

{
  const validation = validateCovid19WasteInput(createDefaultInput());
  assert.equal(validation.isValid, true);
  assert.ok(validation.result);
  assert.equal(
    validation.result.plasticFootprintHref,
    '/tools/plastic-footprint-calculator',
  );
}

console.log('covid-19-waste calculation.test.ts: all assertions passed');
