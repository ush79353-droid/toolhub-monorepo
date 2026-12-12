import assert from 'node:assert/strict';
import {
  calculateAverageTenure,
  calculateSpecificTenure,
  formatResultSummary,
  formatYmdDuration,
} from './calculation';
import type { TenureDraft } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculateAverageTenure(100, 650, 'years')?.display, '6.5');
assert.equal(calculateAverageTenure(0, 650, 'years'), null);
assert.equal(calculateAverageTenure(100, -1, 'years'), null);
assert.equal(calculateAverageTenure(100, 7800, 'months')?.display, '6.5');

const fiveYears = calculateSpecificTenure('2020-01-01', '2025-01-01');
assert.ok(fiveYears);
assert.equal(fiveYears.years, 5);
assert.equal(fiveYears.months, 0);
assert.equal(fiveYears.days, 0);
assert.equal(fiveYears.display, '5 years');

assert.equal(calculateSpecificTenure('2025-01-01', '2020-01-01'), null);

const sameDay = calculateSpecificTenure('2024-06-15', '2024-06-15');
assert.ok(sameDay);
assert.equal(sameDay.display, '0 days');

assert.equal(formatYmdDuration(1, 2, 3), '1 year, 2 months, 3 days');

const avgDraft: TenureDraft = {
  employeeCount: '100',
  combinedDuration: '650',
  combinedUnit: 'years',
  startDate: '',
  endDate: '',
};
const avgResult = calculateAverageTenure(100, 650, 'years');
assert.ok(avgResult);
const avgSummary = formatResultSummary('Tenure Calculator', avgDraft, {
  average: avgResult,
  specific: null,
});
assert.ok(avgSummary.startsWith('Tenure Calculator | Omega Calculators'));
assert.match(avgSummary, /Average tenure: 6\.5 yrs/);

assert.equal(
  formatResultSummary('Tenure Calculator', avgDraft, { average: null, specific: null }),
  '',
);

{
  const example = calculateAverageTenure(
    WORKED_EXAMPLE.inputs.employeeCount,
    WORKED_EXAMPLE.inputs.combinedDuration,
    WORKED_EXAMPLE.inputs.unit,
  );
  assert.ok(example);
  assert.ok(Math.abs(example.averageYears - WORKED_EXAMPLE.outputs.averageYears) < 1e-6);
  assert.equal(example.display, WORKED_EXAMPLE.outputs.display);
}

console.log('tenure/calculation.test.ts: ok');
