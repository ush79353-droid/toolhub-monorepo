/**
 * GPA Calculator fixtures.
 * Run: npx tsx src/tools/calculators/gpa/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildGpaResult,
  calculateCumulativeGPA,
  calculateSemesterGPA,
  convertLetterGradeToPoints,
  convertPercentageToGradePoints,
  formatGPAResult,
  validateCustomGradingScale,
} from './calculation';
import {
  createCourseRow,
  createDefaultCustomScale,
  createDefaultInput,
} from './types';
import { addCourse, evaluateGpa, removeCourse } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — weighted semester: ΣQP/ΣCH; 45/12 = 3.75
{
  assert.equal(calculateSemesterGPA(45, 12), 3.75);
  assert.equal(formatGPAResult(3.75), '3.75');

  // Letter example from brief table (correct arithmetic: 12+12+11.1+6.6 = 41.7)
  const result = buildGpaResult({
    mode: 'semester',
    scale: 'scale4',
    entry: 'letter',
    customScale: createDefaultCustomScale(),
    courses: [
      createCourseRow('Mathematics', 'A', '3'),
      createCourseRow('Physics', 'B', '4'),
      createCourseRow('Chemistry', 'A-', '3'),
      createCourseRow('English', 'B+', '2'),
    ],
    previousGpa: null,
    previousCredits: 0,
    semesterGpa: null,
    semesterCredits: 0,
  });
  assert.ok(result);
  assert.ok(Math.abs(result!.totalQualityPoints - 41.7) < 1e-9);
  assert.equal(result!.totalCredits, 12);
  assert.ok(Math.abs(result!.gpa - 41.7 / 12) < 1e-9);
  assert.equal(formatGPAResult(result!.gpa), '3.48');
}

// TEST 2 — cumulative 3.48
{
  const gpa = calculateCumulativeGPA(3.4, 60, 3.8, 15);
  assert.ok(gpa);
  assert.ok(Math.abs(gpa! - 3.48) < 1e-9);
  assert.equal(formatGPAResult(gpa!), '3.48');

  const evalCum = evaluateGpa({
    ...createDefaultInput(),
    mode: 'cumulative',
    previousGpa: '3.40',
    previousCredits: '60',
    semesterGpa: '3.80',
    semesterCredits: '15',
  });
  assert.ok(evalCum.result);
  assert.equal(formatGPAResult(evalCum.result!.gpa), '3.48');
}

// TEST 3 — different credit weighting
{
  const a = calculateSemesterGPA(4 * 1 + 2 * 5, 6);
  const b = calculateSemesterGPA(4 * 5 + 2 * 1, 6);
  assert.ok(a != null && b != null);
  assert.ok(b! > a!);
}

// TEST 4 — letter conversion
{
  assert.equal(convertLetterGradeToPoints('A+', 'scale4'), 4);
  assert.equal(convertLetterGradeToPoints('A+', 'scale43'), 4.3);
  assert.equal(convertLetterGradeToPoints('A', 'scale5'), 5);
  assert.equal(convertLetterGradeToPoints('A-', 'scale4'), 3.7);
  assert.equal(convertLetterGradeToPoints('B+', 'scale4'), 3.3);
  assert.equal(convertLetterGradeToPoints('F', 'scale4'), 0);
  assert.equal(convertLetterGradeToPoints('Z', 'scale4'), null);
}

// TEST 5 — percentage conversion
{
  assert.equal(convertPercentageToGradePoints(98), 4);
  assert.equal(convertPercentageToGradePoints(91), 3.7);
  assert.equal(convertPercentageToGradePoints(55), 0);
  assert.equal(convertPercentageToGradePoints(-1), null);
}

// TEST 6 — zero credits blocked
{
  assert.equal(calculateSemesterGPA(10, 0), null);
  const bad = evaluateGpa({
    ...createDefaultInput(),
    courses: [createCourseRow('X', 'A', '0')],
  });
  assert.ok(bad.errors.courses);
  assert.equal(bad.result, null);
}

// TEST 7 — add/remove courses
{
  const base = createDefaultInput().courses;
  const added = addCourse(base);
  assert.equal(added.length, base.length + 1);
  const removed = removeCourse(added, added[added.length - 1]!.id);
  assert.equal(removed.length, base.length);
}

// TEST 8 — custom scale
{
  assert.equal(validateCustomGradingScale(createDefaultCustomScale()), null);
  const bad = createDefaultCustomScale().map((r) =>
    r.letter === 'A' ? { ...r, points: '-1' } : r,
  );
  assert.ok(validateCustomGradingScale(bad));

  const customEval = evaluateGpa({
    ...createDefaultInput(),
    mode: 'course',
    scale: 'custom',
    customScale: createDefaultCustomScale().map((r) =>
      r.letter === 'A' ? { ...r, points: '3.5' } : r,
    ),
    courses: [createCourseRow('Math', 'A', '3')],
  });
  assert.ok(customEval.result);
  assert.ok(Math.abs(customEval.result!.gpa - 3.5) < 1e-9);
}

// Direct points mode average
{
  const pts = evaluateGpa({
    ...createDefaultInput(),
    mode: 'points',
    courses: [
      createCourseRow('A', '4', '3'),
      createCourseRow('B', '3', '3'),
    ],
  });
  assert.ok(pts.result);
  assert.equal(formatGPAResult(pts.result!.gpa), '3.50');
}

// Default semester fixture → 41.7/12
{
  const def = evaluateGpa(createDefaultInput());
  assert.ok(def.result);
  assert.equal(formatGPAResult(def.result!.gpa), '3.48');
}

{
  const example = calculateSemesterGPA(
    WORKED_EXAMPLE.inputs.qualityPoints,
    WORKED_EXAMPLE.inputs.credits,
  );
  assert.ok(example != null);
  assert.ok(Math.abs(example - WORKED_EXAMPLE.outputs.gpa) < 1e-6);
  assert.equal(formatGPAResult(example), WORKED_EXAMPLE.outputs.display);
}

console.log('gpa calculation.test.ts: ok');
