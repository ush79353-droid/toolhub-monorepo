/**
 * Final Grade Calculator fixtures.
 * Run: npx tsx src/tools/calculators/final-grade/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateFinalCourseGrade,
  calculateMaximumPossibleGrade,
  calculatePointsBasedGrade,
  calculateRequiredExamScore,
  calculateWeightedAssignmentGrade,
  convertPercentageToLetterGrade,
  formatFinalGradeResult,
  resolveTargetStatus,
} from './calculation';
import { createAssignmentRow, createDefaultInput } from './types';
import { evaluateFinalGrade } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — final grade 85 / 30 / 90 → 86.50
{
  const f = calculateFinalCourseGrade(85, 30, 90);
  assert.ok(f != null);
  assert.ok(Math.abs(f! - 86.5) < 1e-9);
  assert.equal(formatFinalGradeResult(f!), '86.50');
}

// TEST 2 — required exam 85 / 30 / target 90 → 101.666… unachievable
{
  const e = calculateRequiredExamScore(85, 30, 90);
  assert.ok(e != null);
  assert.ok(Math.abs(e! - 101.66666666666667) < 1e-9);
  assert.equal(formatFinalGradeResult(e!), '101.67');
  assert.equal(resolveTargetStatus(e!), 'unachievable');
}

// TEST 3 — target already secured (required < 0)
{
  // Current 95, weight 20%, target 70 → E = (70 - 95*0.8)/0.2 = (70-76)/0.2 = -30
  const e = calculateRequiredExamScore(95, 20, 70);
  assert.ok(e != null);
  assert.ok(e! < 0);
  assert.equal(resolveTargetStatus(e!), 'already-secured');
}

// TEST 4 — maximum possible grade (exam = 100%)
{
  const max = calculateMaximumPossibleGrade(85, 30);
  assert.ok(max != null);
  assert.ok(Math.abs(max! - (85 * 0.7 + 100 * 0.3)) < 1e-9);
  assert.equal(formatFinalGradeResult(max!), '89.50');
}

// TEST 5 — zero exam weight blocks required-score path
{
  assert.equal(calculateRequiredExamScore(85, 0, 90), null);
  const evalZero = evaluateFinalGrade({
    ...createDefaultInput(),
    mode: 'required-exam',
    currentGrade: '85',
    examWeight: '0',
    targetGrade: '90',
  });
  assert.ok(evalZero.errors.examWeight);
  assert.equal(evalZero.result, null);
}

// TEST 6 — weighted assignments
{
  const weighted = calculateWeightedAssignmentGrade([
    { score: 92, maximum: 100, weight: 20 },
    { score: 88, maximum: 100, weight: 20 },
    { score: 85, maximum: 100, weight: 30 },
    { score: 90, maximum: 100, weight: 30 },
  ]);
  // 18.4 + 17.6 + 25.5 + 27 = 88.5
  assert.ok(weighted != null);
  assert.ok(Math.abs(weighted! - 88.5) < 1e-9);
  assert.equal(formatFinalGradeResult(weighted!), '88.50');
}

// TEST 7 — points-based
{
  const g = calculatePointsBasedGrade(450, 500);
  assert.ok(g != null);
  assert.equal(g, 90);
  assert.equal(calculatePointsBasedGrade(10, 0), null);
}

// TEST 8 — letter grade boundaries
{
  assert.equal(convertPercentageToLetterGrade(97), 'A+');
  assert.equal(convertPercentageToLetterGrade(96.99), 'A');
  assert.equal(convertPercentageToLetterGrade(93), 'A');
  assert.equal(convertPercentageToLetterGrade(92.99), 'A-');
  assert.equal(convertPercentageToLetterGrade(90), 'A-');
  assert.equal(convertPercentageToLetterGrade(87), 'B+');
  assert.equal(convertPercentageToLetterGrade(83), 'B');
  assert.equal(convertPercentageToLetterGrade(80), 'B-');
  assert.equal(convertPercentageToLetterGrade(77), 'C+');
  assert.equal(convertPercentageToLetterGrade(73), 'C');
  assert.equal(convertPercentageToLetterGrade(70), 'C-');
  assert.equal(convertPercentageToLetterGrade(60), 'D');
  assert.equal(convertPercentageToLetterGrade(59.99), 'F');
  assert.equal(convertPercentageToLetterGrade(Number.NaN), null);
}

// TEST 9 — evaluate default final-course & mode switches keep data
{
  const def = evaluateFinalGrade(createDefaultInput());
  assert.ok(def.result);
  assert.equal(formatFinalGradeResult(def.result!.primaryValue), '86.50');

  const required = evaluateFinalGrade({
    ...createDefaultInput(),
    mode: 'required-exam',
  });
  assert.ok(required.result);
  assert.equal(required.result!.targetStatus, 'unachievable');

  const points = evaluateFinalGrade({
    ...createDefaultInput(),
    mode: 'points',
  });
  assert.ok(points.result);
  assert.equal(formatFinalGradeResult(points.result!.primaryValue), '90.00');

  const weighted = evaluateFinalGrade({
    ...createDefaultInput(),
    mode: 'weighted',
  });
  assert.ok(weighted.result);
  assert.equal(formatFinalGradeResult(weighted.result!.primaryValue), '88.50');
  assert.equal(weighted.result!.totalWeight, 100);
}

// Incomplete / blank
{
  const blank = evaluateFinalGrade({
    ...createDefaultInput(),
    currentGrade: '',
    examWeight: '',
    examScore: '',
  });
  assert.equal(blank.result, null);
  assert.equal(blank.incomplete, true);
}

// Partial weight note
{
  const partial = evaluateFinalGrade({
    ...createDefaultInput(),
    mode: 'weighted',
    assignments: [
      createAssignmentRow('HW', '100', '100', '40'),
      createAssignmentRow('Quiz', '80', '100', '20'),
    ],
  });
  assert.ok(partial.result);
  assert.ok(partial.result!.weightNote);
  assert.ok(Math.abs(partial.result!.primaryValue - 56) < 1e-9);
  assert.equal(partial.result!.remainingWeight, 40);
}

{
  const example = calculateFinalCourseGrade(
    WORKED_EXAMPLE.inputs.currentGrade,
    WORKED_EXAMPLE.inputs.examWeightPercent,
    WORKED_EXAMPLE.inputs.examScore,
  );
  assert.ok(example != null);
  assert.ok(Math.abs(example! - WORKED_EXAMPLE.outputs.finalGrade) < 1e-6);
  assert.equal(
    formatFinalGradeResult(example!),
    WORKED_EXAMPLE.outputs.display,
  );
  assert.equal(
    convertPercentageToLetterGrade(example!),
    WORKED_EXAMPLE.outputs.letter,
  );
}

console.log('final-grade calculation.test.ts: ok');
