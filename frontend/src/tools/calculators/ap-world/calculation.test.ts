/**
 * AP® World Calculator fixtures.
 * Run: npx tsx src/tools/calculators/ap-world/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildApWorldResult,
  calculateCompositeScore,
  calculateDBQContribution,
  calculateLEQContribution,
  calculateMCQContribution,
  calculateSAQContribution,
  calculateSaqTotal,
  determineAPScore,
  formatCompositeScore,
  getAPScoreClassification,
  validateDbqScore,
  validateLeqScore,
  validateMcqScore,
  validateSaqScore,
} from './calculation';
import {
  AP_SCORE_BOUNDARIES,
  COMPOSITE_MAX,
  DBQ_MAX,
  LEQ_MAX,
  MCQ_MAX,
  SAQ_MAX,
  SAQ_TOTAL_MAX,
} from './types';
import { evaluateApWorld, resetApWorldCalculator } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(validateMcqScore(0), true);
assert.equal(validateMcqScore(55), true);
assert.equal(validateMcqScore(-1), false);
assert.equal(validateMcqScore(56), false);
assert.equal(validateMcqScore(1.5), false);

assert.equal(validateSaqScore(0), true);
assert.equal(validateSaqScore(3), true);
assert.equal(validateSaqScore(-1), false);
assert.equal(validateSaqScore(4), false);
assert.equal(validateSaqScore(2.5), false);

assert.equal(validateDbqScore(0), true);
assert.equal(validateDbqScore(7), true);
assert.equal(validateDbqScore(-1), false);
assert.equal(validateDbqScore(8), false);
assert.equal(validateDbqScore(3.2), false);

assert.equal(validateLeqScore(0), true);
assert.equal(validateLeqScore(6), true);
assert.equal(validateLeqScore(-1), false);
assert.equal(validateLeqScore(7), false);
assert.equal(validateLeqScore(1.1), false);

assert.equal(MCQ_MAX, 55);
assert.equal(SAQ_MAX, 3);
assert.equal(SAQ_TOTAL_MAX, 9);
assert.equal(DBQ_MAX, 7);
assert.equal(LEQ_MAX, 6);
assert.equal(COMPOSITE_MAX, 100);

assert.equal(calculateSaqTotal(0, 0, 0), 0);
assert.equal(calculateSaqTotal(3, 3, 3), 9);
assert.equal(calculateSaqTotal(2, 3, 2), 7);

// All zero
{
  const w = calculateCompositeScore({
    mcq: 0,
    saqTotal: 0,
    dbq: 0,
    leq: 0,
  });
  assert.equal(w.composite, 0);
  assert.equal(determineAPScore(0), 1);
}

// Maximum scores
{
  const w = calculateCompositeScore({
    mcq: 55,
    saqTotal: 9,
    dbq: 7,
    leq: 6,
  });
  assert.equal(w.mcqContribution, 40);
  assert.equal(w.saqContribution, 20);
  assert.equal(w.dbqContribution, 25);
  assert.equal(w.leqContribution, 15);
  assert.equal(w.composite, 100);
  assert.equal(determineAPScore(100), 5);
}

// Partial: 42 MCQ, SAQ 7, DBQ 5, LEQ 4 → ~73.9582 → AP 3
{
  const mcq = calculateMCQContribution(42);
  const saq = calculateSAQContribution(7);
  const dbq = calculateDBQContribution(5);
  const leq = calculateLEQContribution(4);
  assert.ok(Math.abs(mcq - 30.545454545454547) < 1e-10);
  assert.ok(Math.abs(saq - 15.555555555555555) < 1e-10);
  assert.ok(Math.abs(dbq - 17.857142857142858) < 1e-10);
  assert.equal(leq, 10);

  const w = calculateCompositeScore({
    mcq: 42,
    saqTotal: 7,
    dbq: 5,
    leq: 4,
  });
  assert.ok(Math.abs(w.composite - 73.958153) < 1e-4);
  assert.equal(formatCompositeScore(w.composite), '73.96');
  assert.equal(determineAPScore(w.composite), 3);

  const r = buildApWorldResult({
    mcq: 42,
    saq1: 2,
    saq2: 3,
    saq3: 2,
    dbq: 5,
    leq: 4,
  });
  assert.ok(r);
  assert.equal(r!.saqTotal, 7);
  assert.equal(r!.compositeDisplay, '73.96');
  assert.equal(r!.apScore, 3);
  assert.equal(r!.qualification, 'Qualified');
}

// Boundary mapping — no gaps/overlaps via minComposite ladder
{
  assert.equal(determineAPScore(92), 5);
  assert.equal(determineAPScore(91.99), 4);
  assert.equal(determineAPScore(80), 4);
  assert.equal(determineAPScore(79.99), 3);
  assert.equal(determineAPScore(67), 3);
  assert.equal(determineAPScore(66.99), 2);
  assert.equal(determineAPScore(44), 2);
  assert.equal(determineAPScore(43.99), 1);
  assert.equal(determineAPScore(0), 1);
  assert.equal(determineAPScore(-1), null);
  assert.equal(determineAPScore(101), null);

  for (let i = 0; i < AP_SCORE_BOUNDARIES.length - 1; i++) {
    const higher = AP_SCORE_BOUNDARIES[i];
    const lower = AP_SCORE_BOUNDARIES[i + 1];
    assert.ok(higher.minComposite > lower.minComposite);
    assert.ok(
      Math.abs(higher.minComposite - (lower.maxComposite + 0.01)) < 1e-9,
    );
  }
}

assert.equal(getAPScoreClassification(5), 'Extremely well qualified');
assert.equal(getAPScoreClassification(1), 'No recommendation');

{
  const r = buildApWorldResult({
    mcq: 55,
    saq1: 3,
    saq2: 3,
    saq3: 3,
    dbq: 7,
    leq: 6,
  });
  assert.ok(r);
  assert.equal(r!.composite, 100);
  assert.equal(r!.apScore, 5);
}

{
  const r = buildApWorldResult({
    mcq: 0,
    saq1: 0,
    saq2: 0,
    saq3: 0,
    dbq: 0,
    leq: 0,
  });
  assert.ok(r);
  assert.equal(r!.composite, 0);
  assert.equal(r!.apScore, 1);
}

// Weighted contributions sum to composite
{
  const r = buildApWorldResult({
    mcq: 42,
    saq1: 2,
    saq2: 3,
    saq3: 2,
    dbq: 5,
    leq: 4,
  })!;
  const sum =
    r.mcqContribution +
    r.saqContribution +
    r.dbqContribution +
    r.leqContribution;
  assert.ok(Math.abs(sum - r.composite) < 1e-12);
}

{
  const incomplete = evaluateApWorld({
    mcq: '42',
    saq1: '2',
    saq2: '',
    saq3: '2',
    dbq: '5',
    leq: '4',
  });
  assert.equal(incomplete.result, null);
  assert.equal(incomplete.incomplete, true);
}

{
  const bad = evaluateApWorld({
    mcq: '56',
    saq1: '0',
    saq2: '0',
    saq3: '0',
    dbq: '0',
    leq: '0',
  });
  assert.ok(bad.errors.mcq);
  assert.equal(bad.result, null);
}

{
  const badSaq = evaluateApWorld({
    mcq: '10',
    saq1: '4',
    saq2: '0',
    saq3: '0',
    dbq: '0',
    leq: '0',
  });
  assert.ok(badSaq.errors.saq1);
}

{
  const badDbq = evaluateApWorld({
    mcq: '10',
    saq1: '0',
    saq2: '0',
    saq3: '0',
    dbq: '8',
    leq: '0',
  });
  assert.ok(badDbq.errors.dbq);
}

{
  const badLeq = evaluateApWorld({
    mcq: '10',
    saq1: '0',
    saq2: '0',
    saq3: '0',
    dbq: '0',
    leq: '7',
  });
  assert.ok(badLeq.errors.leq);
}

{
  const decimal = evaluateApWorld({
    mcq: '10.5',
    saq1: '1',
    saq2: '1',
    saq3: '1',
    dbq: '1',
    leq: '1',
  });
  assert.ok(decimal.errors.mcq);
}

{
  const cleared = resetApWorldCalculator();
  assert.deepEqual(cleared, {
    mcq: '',
    saq1: '',
    saq2: '',
    saq3: '',
    dbq: '',
    leq: '',
  });
  const evalClear = evaluateApWorld(cleared);
  assert.equal(evalClear.result, null);
  assert.equal(evalClear.incomplete, true);
}

{
  const example = buildApWorldResult(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.saqTotal, WORKED_EXAMPLE.outputs.saqTotal);
  assert.ok(
    Math.abs(example.mcqContribution - WORKED_EXAMPLE.outputs.mcqContribution) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.saqContribution - WORKED_EXAMPLE.outputs.saqContribution) <
      1e-6,
  );
  assert.ok(
    Math.abs(example.dbqContribution - WORKED_EXAMPLE.outputs.dbqContribution) <
      1e-6,
  );
  assert.equal(example.leqContribution, WORKED_EXAMPLE.outputs.leqContribution);
  assert.ok(
    Math.abs(example.composite - WORKED_EXAMPLE.outputs.composite) < 1e-6,
  );
  assert.equal(
    example.compositeDisplay,
    WORKED_EXAMPLE.outputs.compositeDisplay,
  );
  assert.equal(example.apScore, WORKED_EXAMPLE.outputs.apScore);
  assert.equal(example.qualification, WORKED_EXAMPLE.outputs.qualification);
}

console.log('ap-world calculation.test.ts: ok');
