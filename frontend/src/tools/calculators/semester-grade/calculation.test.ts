/**
 * Semester Grade Calculator fixtures.
 * Run: npx tsx src/tools/calculators/semester-grade/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateRequiredFinalExamGrade,
  calculateWeightedSemesterGrade,
  formatResultSummary,
  formatSemesterGrade,
  resolveTargetStatus,
} from './calculation';
import { createBlankInput, createDefaultInput } from './types';
import {
  clearSemesterCalculator,
  evaluateSemesterGrade,
  resetSemesterCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — empty input
{
  const empty = evaluateSemesterGrade(createBlankInput());
  assert.equal(empty.result, null);
  assert.equal(empty.incomplete, true);
}

// TEST 2 — standard weighted 85/90/80 @ 40/40/20 → 86
{
  const semester = calculateWeightedSemesterGrade(85, 40, 90, 40, 80, 20);
  assert.ok(semester != null);
  assert.ok(Math.abs(semester! - 86) < 1e-9);
  const evaled = evaluateSemesterGrade({
    mode: 'semester',
    q1Grade: '85',
    q1Weight: '40',
    q2Grade: '90',
    q2Weight: '40',
    finalGrade: '80',
    finalWeight: '20',
    desiredSemester: '',
  });
  assert.ok(evaled.result);
  assert.equal(formatSemesterGrade(evaled.result!.semesterGrade!), '86.00');
}

// TEST 3 — second example 80/85/90 → 84
{
  const semester = calculateWeightedSemesterGrade(80, 40, 85, 40, 90, 20);
  assert.ok(semester != null);
  assert.ok(Math.abs(semester! - 84) < 1e-9);
}

// TEST 4 — invalid weights 40+40+30 = 110
{
  assert.equal(
    calculateWeightedSemesterGrade(85, 40, 90, 40, 80, 30),
    null,
  );
  const bad = evaluateSemesterGrade({
    mode: 'semester',
    q1Grade: '85',
    q1Weight: '40',
    q2Grade: '90',
    q2Weight: '40',
    finalGrade: '80',
    finalWeight: '30',
    desiredSemester: '',
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.form);
  assert.match(bad.errors.form!, /110/);
}

// TEST 5 — final exam estimation
// Q1=85@40, Q2=90@40, W3=20, desire 86 → need 80
{
  const required = calculateRequiredFinalExamGrade(85, 40, 90, 40, 20, 86);
  assert.ok(required != null);
  assert.ok(Math.abs(required! - 80) < 1e-9);
  const evaled = evaluateSemesterGrade({
    mode: 'required-final',
    q1Grade: '85',
    q1Weight: '40',
    q2Grade: '90',
    q2Weight: '40',
    finalGrade: '',
    finalWeight: '20',
    desiredSemester: '86',
  });
  assert.ok(evaled.result);
  assert.equal(formatSemesterGrade(evaled.result!.requiredFinal!), '80.00');
  assert.equal(evaled.result!.targetStatus, 'achievable');
}

// TEST 6 — unachievable target
{
  const required = calculateRequiredFinalExamGrade(70, 40, 70, 40, 20, 95);
  assert.ok(required != null);
  assert.ok(required! > 100);
  assert.equal(resolveTargetStatus(required!), 'unachievable');
  const evaled = evaluateSemesterGrade({
    mode: 'required-final',
    q1Grade: '70',
    q1Weight: '40',
    q2Grade: '70',
    q2Weight: '40',
    finalGrade: '',
    finalWeight: '20',
    desiredSemester: '95',
  });
  assert.ok(evaled.result);
  assert.equal(evaled.result!.targetStatus, 'unachievable');
}

// TEST 7 — already achieved (required < 0)
{
  const required = calculateRequiredFinalExamGrade(95, 40, 95, 40, 20, 70);
  assert.ok(required != null);
  assert.ok(required! < 0);
  assert.equal(resolveTargetStatus(required!), 'already-secured');
  const evaled = evaluateSemesterGrade({
    mode: 'required-final',
    q1Grade: '95',
    q1Weight: '40',
    q2Grade: '95',
    q2Weight: '40',
    finalGrade: '',
    finalWeight: '20',
    desiredSemester: '70',
  });
  assert.ok(evaled.result);
  assert.equal(evaled.result!.targetStatus, 'already-secured');
}

// TEST 8 — decimal grades
{
  const semester = calculateWeightedSemesterGrade(85.5, 40, 90.25, 40, 80.5, 20);
  assert.ok(semester != null);
  // 85.5*0.4 + 90.25*0.4 + 80.5*0.2 = 34.2 + 36.1 + 16.1 = 86.4
  assert.ok(Math.abs(semester! - 86.4) < 1e-9);
  assert.equal(formatSemesterGrade(semester!), '86.40');
}

// TEST 9 — reset / clear
{
  assert.deepEqual(resetSemesterCalculator(), createDefaultInput());
  const cleared = clearSemesterCalculator('semester');
  assert.deepEqual(cleared, createBlankInput('semester'));
  assert.equal(evaluateSemesterGrade(cleared).result, null);
}

// TEST 10 — share result
{
  const evaled = evaluateSemesterGrade(createDefaultInput());
  assert.ok(evaled.result);
  const summary = formatResultSummary(
    evaled.result!,
    'https://example.com/tools/semester-grade-calculator',
  );
  assert.ok(summary.includes('86.00'));
  assert.ok(summary.includes('Semester'));
  assert.ok(summary.includes('https://example.com/tools/semester-grade-calculator'));
}

{
  const example = calculateWeightedSemesterGrade(
    WORKED_EXAMPLE.inputs.q1,
    WORKED_EXAMPLE.inputs.w1,
    WORKED_EXAMPLE.inputs.q2,
    WORKED_EXAMPLE.inputs.w2,
    WORKED_EXAMPLE.inputs.finalExam,
    WORKED_EXAMPLE.inputs.w3,
  );
  assert.ok(example != null);
  assert.ok(Math.abs(example! - WORKED_EXAMPLE.outputs.semesterGrade) < 1e-6);
}

console.log('semester-grade calculation.test.ts: all tests passed');
