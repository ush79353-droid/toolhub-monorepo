/**
 * Golf Handicap Calculator fixtures.
 * Run: npx tsx src/tools/calculators/golf-handicap/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildCourseHandicapResult,
  calculateCourseHandicap,
  calculateHandicapIndex,
  calculateHandicapIndexFromDifferentials,
  calculateScoreDifferential,
  processRoundsToDifferentials,
  whsSelection,
} from './calculation';
import { createEmptyRound, type GolfRoundInput } from './types';
import { evaluateCourseHandicap } from './validation';

// Course handicap: HI 10, slope 121, CR 70, par 72
// 10*(121/113)+(70-72) = 10.708… − 2 = 8.708 → 9
{
  const ch = calculateCourseHandicap(10, 121, 70, 72);
  assert.equal(ch, 9);
  const r = buildCourseHandicapResult({
    handicapIndex: 10,
    courseRating: 70,
    slopeRating: 121,
    par: 72,
  });
  assert.equal(r.courseHandicap, 9);
}

// Score differential example
{
  const d = calculateScoreDifferential(85, 70.3, 126, 0);
  // (113/126)*(85-70.3) = 0.8968*14.7 ≈ 13.181 → 13.2
  assert.equal(d, 13.2);
}

assert.deepEqual(whsSelection(2), null);
assert.deepEqual(whsSelection(3), { useCount: 1, adjustment: -2.0 });
assert.deepEqual(whsSelection(20), { useCount: 8, adjustment: 0 });

{
  const hi = calculateHandicapIndexFromDifferentials([
    10, 12, 14, 11, 13,
  ]);
  assert.ok(hi);
  // 5 scores → lowest 1, adj 0 → 10.0
  assert.equal(hi!.handicapIndex, 10);
  assert.deepEqual(hi!.used, [10]);
}

{
  const hi = calculateHandicapIndexFromDifferentials([10, 12, 14, 11, 13, 9]);
  // 6 scores → lowest 2 avg −1 → (9+10)/2 − 1 = 8.5
  assert.ok(hi);
  assert.equal(hi!.handicapIndex, 8.5);
}

{
  const rounds: GolfRoundInput[] = [
    {
      ...createEmptyRound('a'),
      courseRating: '70.3',
      slopeRating: '126',
      score18: '85',
      pcc: '0',
    },
    {
      ...createEmptyRound('b'),
      courseRating: '66.8',
      slopeRating: '120',
      score18: '82',
      pcc: '0',
    },
    {
      ...createEmptyRound('c'),
      courseRating: '65.9',
      slopeRating: '118',
      score18: '85',
      pcc: '0',
    },
  ];
  const { eligible } = processRoundsToDifferentials(rounds);
  assert.equal(eligible.length, 3);
  const result = calculateHandicapIndex(rounds);
  assert.ok(result);
  assert.ok(Number.isFinite(result!.handicapIndex));
  assert.equal(result!.eligibleCount, 3);
  assert.equal(result!.usedCount, 1);
  assert.equal(result!.adjustment, -2);
}

// Pair two 9-hole rounds
{
  const rounds: GolfRoundInput[] = [
    {
      ...createEmptyRound('n1'),
      courseRating: '35.3',
      slopeRating: '122',
      score9: '41',
      pcc: '0',
    },
    {
      ...createEmptyRound('n2'),
      courseRating: '35.0',
      slopeRating: '120',
      score9: '42',
      pcc: '0',
    },
    {
      ...createEmptyRound('e1'),
      courseRating: '70',
      slopeRating: '113',
      score18: '90',
      pcc: '0',
    },
    {
      ...createEmptyRound('e2'),
      courseRating: '71',
      slopeRating: '115',
      score18: '88',
      pcc: '0',
    },
  ];
  const { eligible, rows } = processRoundsToDifferentials(rounds);
  assert.ok(rows.some((r) => r.detail.includes('Paired 9-hole')));
  assert.equal(eligible.length, 3);
}

{
  const bad = evaluateCourseHandicap({
    handicapIndex: '',
    courseRating: '70',
    slopeRating: '121',
    par: '72',
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.handicapIndex);
}

import { WORKED_EXAMPLE } from './worked-example';

{
  const worked = buildCourseHandicapResult({
    handicapIndex: WORKED_EXAMPLE.inputs.handicapIndex,
    courseRating: WORKED_EXAMPLE.inputs.courseRating,
    slopeRating: WORKED_EXAMPLE.inputs.slopeRating,
    par: WORKED_EXAMPLE.inputs.par,
  });
  assert.equal(worked.courseHandicap, WORKED_EXAMPLE.outputs.courseHandicap);
  assert.equal(worked.formula, WORKED_EXAMPLE.outputs.formula);
  assert.equal(worked.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('golf-handicap calculation.test.ts: ok');
