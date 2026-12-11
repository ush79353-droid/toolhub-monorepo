/**
 * Grade Calculator fixtures.
 * Run: npx tsx src/tools/calculators/grade/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateGradePoints,
  calculateLetterGrade,
  calculatePercentage,
  calculateTargetGrade,
  calculateWeightedGrade,
  formatGradeResult,
  resolveTargetStatus,
  validateAssessmentWeights,
} from './calculation';
import {
  createAssessmentRow,
  createDefaultGradePoints,
  createDefaultInput,
  createDefaultLetterBands,
} from './types';
import { evaluateGrade } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const bands = createDefaultLetterBands();
const gps = createDefaultGradePoints();

// TEST 1 — 85/100 = 85%
assert.equal(calculatePercentage(85, 100), 85);

// TEST 2 — 72/80 = 90%
assert.equal(calculatePercentage(72, 80), 90);

// TEST 3 — weighted 18+8+21.25+31.5+9.5 = 88.25% (brief listed 88.75 incorrectly)
{
  const w = calculateWeightedGrade([
    { obtained: 90, possible: 100, weight: 20 },
    { obtained: 80, possible: 100, weight: 10 },
    { obtained: 85, possible: 100, weight: 25 },
    { obtained: 90, possible: 100, weight: 35 },
    { obtained: 95, possible: 100, weight: 10 },
  ]);
  assert.ok(w != null);
  assert.ok(Math.abs(w! - 88.25) < 1e-9);
  assert.equal(formatGradeResult(w!), '88.25');

  const evalW = evaluateGrade(createDefaultInput());
  assert.ok(evalW.result);
  assert.equal(formatGradeResult(evalW.result!.percentage!), '88.25');
  assert.equal(evalW.result!.weightStatus, 'complete');
}

// TEST 4 — letter grade
{
  assert.equal(calculateLetterGrade(97, bands), 'A+');
  assert.equal(calculateLetterGrade(93, bands), 'A');
  assert.equal(calculateLetterGrade(87.5, bands), 'B+');
  assert.equal(calculateLetterGrade(59, bands), 'F');
}

// TEST 5 — grade points
{
  assert.equal(calculateGradePoints('A', gps), 4);
  assert.equal(calculateGradePoints('B+', gps), 3.3);
  assert.equal(calculateGradePoints('F', gps), 0);
}

// TEST 6 — target 105% unachievable
{
  const req = calculateTargetGrade(80, 60, 90, 40);
  assert.ok(req != null);
  assert.ok(Math.abs(req! - 105) < 1e-9);
  assert.equal(resolveTargetStatus(req!), 'unachievable');

  const evalT = evaluateGrade({
    ...createDefaultInput(),
    mode: 'target',
  });
  assert.ok(evalT.result);
  assert.equal(formatGradeResult(evalT.result!.requiredScore!), '105.00');
  assert.equal(evalT.result!.targetStatus, 'unachievable');
}

// TEST 7 — incomplete weights provisional
{
  const partial = evaluateGrade({
    ...createDefaultInput(),
    assessments: [
      createAssessmentRow('HW', '100', '100', '40'),
      createAssessmentRow('Quiz', '80', '100', '20'),
    ],
  });
  assert.ok(partial.result);
  assert.equal(partial.result!.weightStatus, 'provisional');
  assert.ok(partial.result!.weightNote);
  assert.equal(validateAssessmentWeights(60), 'provisional');
  assert.equal(validateAssessmentWeights(100), 'complete');
}

// TEST 8 — invalid inputs
{
  assert.equal(calculatePercentage(10, 0), null);
  const bad = evaluateGrade({
    ...createDefaultInput(),
    mode: 'percentage',
    obtained: '-1',
    possible: '100',
  });
  assert.ok(bad.errors.obtained);
  assert.equal(bad.result, null);
}

// Percentage mode happy path
{
  const pct = evaluateGrade({
    ...createDefaultInput(),
    mode: 'percentage',
    obtained: '85',
    possible: '100',
  });
  assert.ok(pct.result);
  assert.equal(formatGradeResult(pct.result!.percentage!), '85.00');
  assert.equal(pct.result!.letterGrade, 'B');
}

{
  const example = calculatePercentage(
    WORKED_EXAMPLE.inputs.obtained,
    WORKED_EXAMPLE.inputs.possible,
  );
  assert.ok(example != null);
  assert.equal(example, WORKED_EXAMPLE.outputs.percentage);
}

console.log('grade calculation.test.ts: ok');
