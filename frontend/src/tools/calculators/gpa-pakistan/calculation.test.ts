/**
 * GPA Calculator Pakistan fixtures.
 * Run: npx tsx src/tools/calculators/gpa-pakistan/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildPkGpaResult,
  calculateCumulativeGPA,
  calculatePercentageFromGPA,
  calculateSemesterGPA,
  convertLetterGradeToPoints,
  formatGPAResult,
} from './calculation';
import {
  createCourseRow,
  createDefaultInput,
  createDefaultUniversityScale,
} from './types';
import { addCourse, evaluatePkGpa, removeCourse } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — four-point: 4×3 + 3.3×3 + 3.7×4 + 3×2 = 42.7/12 ≈ 3.5583 → 3.56
{
  const result = buildPkGpaResult({
    mode: 'semester',
    scale: 'scale4',
    universityScale: createDefaultUniversityScale(),
    courses: [
      createCourseRow('A', '3'),
      createCourseRow('B+', '3'),
      createCourseRow('A-', '4'),
      createCourseRow('B', '2'),
    ],
    previousCgpa: null,
    previousCredits: 0,
    semesterGpa: null,
    semesterCredits: 0,
  });
  assert.ok(result);
  assert.ok(Math.abs(result!.totalQualityPoints - 42.7) < 1e-9);
  assert.equal(result!.totalCredits, 12);
  assert.ok(Math.abs(result!.gpa - 42.7 / 12) < 1e-9);
  assert.equal(formatGPAResult(result!.gpa), '3.56');
}

// TEST 2 — five-point conversion + weighted
{
  assert.equal(convertLetterGradeToPoints('A+', 'scale5'), 5);
  assert.equal(convertLetterGradeToPoints('A', 'scale5'), 4.7);
  assert.equal(convertLetterGradeToPoints('B+', 'scale5'), 4);
  const five = evaluatePkGpa({
    ...createDefaultInput(),
    scale: 'scale5',
    courses: [
      createCourseRow('A+', '3'),
      createCourseRow('B', '3'),
    ],
  });
  assert.ok(five.result);
  // (5×3 + 3.7×3) / 6 = 26.1/6 = 4.35
  assert.equal(formatGPAResult(five.result!.gpa), '4.35');
  assert.equal(five.result!.scaleMax, 5);
}

// TEST 3 — CGPA 3.32
{
  const gpa = calculateCumulativeGPA(3.2, 60, 3.8, 15);
  assert.ok(gpa);
  assert.ok(Math.abs(gpa! - 3.32) < 1e-9);
  assert.equal(formatGPAResult(gpa!), '3.32');

  const evalCum = evaluatePkGpa({
    ...createDefaultInput(),
    mode: 'cumulative',
    previousCgpa: '3.20',
    previousCredits: '60',
    semesterGpa: '3.80',
    semesterCredits: '15',
  });
  assert.ok(evalCum.result);
  assert.equal(formatGPAResult(evalCum.result!.gpa), '3.32');
}

// TEST 4 — credit weighting
{
  const a = calculateSemesterGPA(4 * 1 + 2 * 5, 6);
  const b = calculateSemesterGPA(4 * 5 + 2 * 1, 6);
  assert.ok(a != null && b != null);
  assert.ok(b! > a!);
}

// TEST 5 — scale switching changes points
{
  assert.equal(convertLetterGradeToPoints('A+', 'scale4'), 4);
  assert.equal(convertLetterGradeToPoints('A+', 'scale5'), 5);
  assert.notEqual(
    convertLetterGradeToPoints('A', 'scale4'),
    convertLetterGradeToPoints('A', 'scale5'),
  );
}

// TEST 6 — empty rows excluded
{
  const result = buildPkGpaResult({
    mode: 'semester',
    scale: 'scale4',
    universityScale: createDefaultUniversityScale(),
    courses: [
      createCourseRow('A', '3'),
      createCourseRow('', ''),
      createCourseRow('B', '3'),
    ],
    previousCgpa: null,
    previousCredits: 0,
    semesterGpa: null,
    semesterCredits: 0,
  });
  assert.ok(result);
  assert.equal(result!.coursesUsed, 2);
}

// TEST 7 — invalid credits
{
  assert.equal(calculateSemesterGPA(10, 0), null);
  const bad = evaluatePkGpa({
    ...createDefaultInput(),
    courses: [createCourseRow('A', '0')],
  });
  assert.ok(bad.errors.courses);
  assert.equal(bad.result, null);
}

// TEST 8 — percentage conversion (proportional)
{
  assert.equal(calculatePercentageFromGPA(3.5, 4), 87.5);
  assert.equal(calculatePercentageFromGPA(4, 5), 80);
  assert.equal(calculatePercentageFromGPA(3, 0), null);
}

// Dynamic add/remove
{
  const base = createDefaultInput().courses;
  const added = addCourse(base);
  assert.equal(added.length, base.length + 1);
  const removed = removeCourse(added, added[added.length - 1]!.id);
  assert.equal(removed.length, base.length);
}

// Default semester fixture
{
  const def = evaluatePkGpa(createDefaultInput());
  assert.ok(def.result);
  assert.equal(formatGPAResult(def.result!.gpa), '3.56');
}

{
  const example = buildPkGpaResult({
    mode: WORKED_EXAMPLE.inputs.mode,
    scale: WORKED_EXAMPLE.inputs.scale,
    universityScale: createDefaultUniversityScale(),
    courses: WORKED_EXAMPLE.inputs.courses.map((c) =>
      createCourseRow(c.grade, c.credits),
    ),
    previousCgpa: null,
    previousCredits: 0,
    semesterGpa: null,
    semesterCredits: 0,
  });
  assert.ok(example);
  assert.ok(Math.abs(example.gpa - WORKED_EXAMPLE.outputs.gpa) < 1e-6);
  assert.ok(
    Math.abs(
      example.totalQualityPoints - WORKED_EXAMPLE.outputs.totalQualityPoints,
    ) < 1e-6,
  );
  assert.equal(example.totalCredits, WORKED_EXAMPLE.outputs.totalCredits);
  assert.equal(formatGPAResult(example.gpa), WORKED_EXAMPLE.outputs.display);
}

console.log('gpa-pakistan calculation.test.ts: ok');
