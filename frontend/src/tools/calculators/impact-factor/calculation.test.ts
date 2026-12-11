/**
 * Impact Factor Calculator fixtures.
 * Run: npx tsx src/tools/calculators/impact-factor/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildImpactFactorResult,
  calculateImpactFactor,
  calculateTotalCitablePublications,
  formatImpactFactor,
  parseNonNegativeInteger,
} from './calculation';
import { createBlankInput, createDefaultInput } from './types';
import {
  clearImpactFactorCalculator,
  evaluateImpactFactor,
  resetImpactFactorCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — basic 98 / 74 → 1.324
{
  const result = buildImpactFactorResult({
    citations: 98,
    previousYearPubs: 36,
    twoYearsBeforePubs: 38,
  });
  assert.ok(result);
  assert.equal(result!.totalCitable, 74);
  assert.ok(Math.abs(result!.impactFactor - 98 / 74) < 1e-12);
  assert.equal(formatImpactFactor(result!.impactFactor), '1.324');
}

// TEST 2 — integer 100 / 100 → 1.000
{
  const result = buildImpactFactorResult({
    citations: 100,
    previousYearPubs: 50,
    twoYearsBeforePubs: 50,
  });
  assert.ok(result);
  assert.equal(result!.impactFactor, 1);
  assert.equal(result!.impactFactorDisplay, '1.000');
}

// TEST 3 — 75 / 75 → 1.000
{
  const result = buildImpactFactorResult({
    citations: 75,
    previousYearPubs: 40,
    twoYearsBeforePubs: 35,
  });
  assert.ok(result);
  assert.equal(result!.impactFactor, 1);
  assert.equal(formatImpactFactor(result!.impactFactor), '1.000');
}

// TEST 4 — zero citations
{
  const result = buildImpactFactorResult({
    citations: 0,
    previousYearPubs: 20,
    twoYearsBeforePubs: 30,
  });
  assert.ok(result);
  assert.equal(result!.impactFactor, 0);
  assert.equal(result!.impactFactorDisplay, '0.000');
}

// TEST 5 — zero denominator
{
  assert.equal(calculateImpactFactor(98, 0), null);
  const zero = evaluateImpactFactor({
    citations: '98',
    previousYearPubs: '0',
    twoYearsBeforePubs: '0',
  });
  assert.equal(zero.result, null);
  assert.ok(zero.errors.form);
}

// TEST 6 — negative values rejected
{
  assert.equal(parseNonNegativeInteger('-1'), null);
  const neg = evaluateImpactFactor({
    citations: '-5',
    previousYearPubs: '10',
    twoYearsBeforePubs: '10',
  });
  assert.equal(neg.result, null);
  assert.ok(neg.errors.citations);
}

// TEST 7 — decimal publication counts rejected
{
  assert.equal(parseNonNegativeInteger('36.5'), null);
  const dec = evaluateImpactFactor({
    citations: '98',
    previousYearPubs: '36.5',
    twoYearsBeforePubs: '38',
  });
  assert.equal(dec.result, null);
  assert.ok(dec.errors.previousYearPubs);
}

// TEST 8 — empty fields
{
  const empty = evaluateImpactFactor(createBlankInput());
  assert.equal(empty.result, null);
  assert.equal(empty.incomplete, true);
}

// TEST 9 — large values
{
  const result = buildImpactFactorResult({
    citations: 1_000_000,
    previousYearPubs: 40_000,
    twoYearsBeforePubs: 60_000,
  });
  assert.ok(result);
  assert.equal(result!.totalCitable, 100_000);
  assert.equal(result!.impactFactor, 10);
  assert.equal(result!.impactFactorDisplay, '10.000');
}

// TEST 10 — reactive / helpers
{
  assert.equal(calculateTotalCitablePublications(36, 38), 74);
  const a = evaluateImpactFactor(createDefaultInput());
  assert.ok(a.result);
  const b = evaluateImpactFactor({
    ...createDefaultInput(),
    citations: '74',
  });
  assert.ok(b.result);
  assert.equal(b.result!.impactFactorDisplay, '1.000');
}

// TEST 11 — reset / clear
{
  const reset = resetImpactFactorCalculator();
  assert.equal(reset.citations, '98');
  const cleared = clearImpactFactorCalculator();
  assert.equal(cleared.citations, '');
}

// TEST 12 — share summary
{
  const result = buildImpactFactorResult({
    citations: 98,
    previousYearPubs: 36,
    twoYearsBeforePubs: 38,
  });
  assert.ok(result);
  assert.match(result!.summaryText, /1\.324/);
  assert.match(result!.breakdownText, /98 \/ 74/);
}

// FAQ example 67/75
{
  assert.equal(formatImpactFactor(67 / 75), '0.893');
}

{
  const example = buildImpactFactorResult({
    citations: WORKED_EXAMPLE.inputs.citations,
    previousYearPubs: WORKED_EXAMPLE.inputs.previousYearPubs,
    twoYearsBeforePubs: WORKED_EXAMPLE.inputs.twoYearsBeforePubs,
  });
  assert.ok(example);
  assert.equal(example.totalCitable, WORKED_EXAMPLE.outputs.totalCitable);
  assert.ok(
    Math.abs(example.impactFactor - WORKED_EXAMPLE.outputs.impactFactor) < 1e-6,
  );
  assert.equal(
    example.impactFactorDisplay,
    WORKED_EXAMPLE.outputs.impactFactorDisplay,
  );
}

console.log('impact-factor calculation.test.ts: all fixtures passed');
