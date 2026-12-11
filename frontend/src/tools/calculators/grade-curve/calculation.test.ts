/**
 * Grade Curve Calculator fixtures.
 * Run: npx tsx src/tools/calculators/grade-curve/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildGradeCurveResult,
  calculateClassMean,
  calculateFixedPointAdjustment,
  calculateLinearRescaling,
  calculatePopulationStandardDeviation,
  calculateRatioScaling,
  calculateSampleStandardDeviation,
  calculateSquareRootCurve,
  formatCurveResults,
} from './calculation';
import {
  MAX_STUDENTS,
  createDefaultInput,
  createStudentRow,
} from './types';
import {
  addStudent,
  evaluateGradeCurve,
  removeStudent,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — linear 50,60,70,80 → 0–100
{
  assert.equal(calculateLinearRescaling(50, 50, 80, 0, 100), 0);
  assert.ok(
    Math.abs((calculateLinearRescaling(60, 50, 80, 0, 100) ?? 0) - 100 / 3) <
      1e-9,
  );
  assert.ok(
    Math.abs((calculateLinearRescaling(70, 50, 80, 0, 100) ?? 0) - 200 / 3) <
      1e-9,
  );
  assert.equal(calculateLinearRescaling(80, 50, 80, 0, 100), 100);
  assert.equal(formatCurveResults(100 / 3), '33.33');
  assert.equal(formatCurveResults(200 / 3), '66.67');

  const linear = buildGradeCurveResult({
    method: 'linear',
    rescale: 'highest',
    highestPossible: 100,
    newMin: 0,
    bonusPoints: 0,
    targetMean: 0,
    targetSd: 1,
    students: [
      createStudentRow('50'),
      createStudentRow('60'),
      createStudentRow('70'),
      createStudentRow('80'),
    ],
  });
  assert.ok(linear);
  assert.equal(formatCurveResults(linear!.students[0]!.curved), '0.00');
  assert.equal(formatCurveResults(linear!.students[1]!.curved), '33.33');
  assert.equal(formatCurveResults(linear!.students[2]!.curved), '66.67');
  assert.equal(formatCurveResults(linear!.students[3]!.curved), '100.00');
}

// TEST 2 — proportional 64/80*100 = 80
{
  assert.equal(calculateRatioScaling(64, 80, 100), 80);
  const ratio = buildGradeCurveResult({
    method: 'ratios',
    rescale: 'highest',
    highestPossible: 100,
    newMin: 0,
    bonusPoints: 0,
    targetMean: 0,
    targetSd: 1,
    students: [
      createStudentRow('64'),
      createStudentRow('80'),
    ],
  });
  assert.ok(ratio);
  assert.equal(formatCurveResults(ratio!.students[0]!.curved), '80.00');
  assert.equal(formatCurveResults(ratio!.students[1]!.curved), '100.00');
}

// TEST 3 — square root 64 → 80
{
  assert.equal(calculateSquareRootCurve(64, 100), 80);
}

// TEST 4 — mean 75
{
  assert.equal(calculateClassMean([60, 70, 80, 90]), 75);
}

// TEST 5 — population vs sample SD
{
  const grades = [60, 70, 80, 90];
  const pop = calculatePopulationStandardDeviation(grades);
  const sample = calculateSampleStandardDeviation(grades);
  assert.ok(pop != null && sample != null);
  assert.ok(Math.abs(pop! - Math.sqrt(125)) < 1e-9);
  assert.ok(Math.abs(sample! - Math.sqrt(500 / 3)) < 1e-9);
  assert.ok(sample! > pop!);
}

// TEST 6 — fixed points
{
  assert.equal(calculateFixedPointAdjustment(70, 10), 80);
  const fixed = evaluateGradeCurve({
    ...createDefaultInput(),
    method: 'linear',
    rescale: 'fixed',
    bonusPoints: '10',
    students: [createStudentRow('70')],
  });
  assert.ok(fixed.result);
  assert.equal(formatCurveResults(fixed.result!.students[0]!.curved), '80.00');
}

// TEST 7 — target mean
{
  const tm = evaluateGradeCurve({
    ...createDefaultInput(),
    method: 'ratios',
    rescale: 'target-mean',
    targetMean: '80',
    students: [
      createStudentRow('60'),
      createStudentRow('70'),
      createStudentRow('80'),
      createStudentRow('90'),
    ],
  });
  assert.ok(tm.result);
  assert.ok(Math.abs(tm.result!.stats.curvedMean - 80) < 1e-9);
}

// TEST 8 — max grade validation
{
  const bad = evaluateGradeCurve({
    ...createDefaultInput(),
    highestPossible: '0',
    students: [createStudentRow('50')],
  });
  assert.ok(bad.errors.highestPossible);
}

// TEST 9 — identical grades / zero SD
{
  const identical = evaluateGradeCurve({
    ...createDefaultInput(),
    method: 'bell',
    rescale: 'target-mean',
    targetMean: '75',
    targetSd: '10',
    students: [
      createStudentRow('70'),
      createStudentRow('70'),
      createStudentRow('70'),
    ],
  });
  assert.ok(identical.result);
  assert.ok(identical.result!.warnings.length > 0);
  assert.ok(Math.abs(identical.result!.stats.curvedMean - 75) < 1e-9);
}

// TEST 10 — add/remove students
{
  const base = createDefaultInput().students;
  const added = addStudent(base);
  assert.equal(added.length, base.length + 1);
  const removed = removeStudent(added, added[added.length - 1]!.id);
  assert.equal(removed.length, base.length);
}

// TEST 11 — max 30 students
{
  let rows = createDefaultInput().students;
  while (rows.length < MAX_STUDENTS) rows = addStudent(rows);
  assert.equal(rows.length, MAX_STUDENTS);
  assert.equal(addStudent(rows).length, MAX_STUDENTS);
}

{
  const example = calculateLinearRescaling(
    WORKED_EXAMPLE.inputs.oldGrade,
    WORKED_EXAMPLE.inputs.oldMin,
    WORKED_EXAMPLE.inputs.oldMax,
    WORKED_EXAMPLE.inputs.newMin,
    WORKED_EXAMPLE.inputs.newMax,
  );
  assert.ok(example != null);
  assert.equal(example, WORKED_EXAMPLE.outputs.curved);
}

console.log('grade-curve calculation.test.ts: ok');
