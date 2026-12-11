/**
 * College GPA Calculator fixtures.
 * Run: npx tsx src/tools/calculators/college-gpa/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildCollegeGpaResult,
  calculateCumulativeGPA,
  calculateSemesterGPA,
  convertLetterGradeToPoints,
  convertPercentToPoints,
  formatGPAResult,
} from './calculation';
import { createCourseRow } from './types';
import { evaluateCollegeGpa } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(convertLetterGradeToPoints('A', 'scale4'), 4);
assert.equal(convertLetterGradeToPoints('A+', 'scale4'), 4);
assert.equal(convertLetterGradeToPoints('A+', 'scale43'), 4.3);
assert.equal(convertLetterGradeToPoints('A-', 'scale4'), 3.7);
assert.equal(convertLetterGradeToPoints('B+', 'scale4'), 3.3);
assert.equal(convertLetterGradeToPoints('F', 'scale4'), 0);
assert.equal(convertLetterGradeToPoints('A', 'scale5'), 5);
assert.equal(convertLetterGradeToPoints('Z', 'scale4'), null);

assert.equal(convertPercentToPoints(98), 4);
assert.equal(convertPercentToPoints(91), 3.7);
assert.equal(convertPercentToPoints(55), 0);
assert.equal(convertPercentToPoints(-1), null);

{
  // Worked example: 42.3 / 12 = 3.525 → 3.53
  const result = buildCollegeGpaResult({
    mode: 'semester',
    scale: 'scale4',
    courses: [
      createCourseRow('Mathematics', 'A', '3'),
      createCourseRow('Physics', 'B+', '4'),
      createCourseRow('Biology', 'A-', '3'),
      createCourseRow('Chemistry', 'B', '2'),
    ],
    previousGpa: null,
    previousCredits: 0,
  });
  assert.ok(result);
  assert.ok(Math.abs(result!.semesterQualityPoints - 42.3) < 1e-9);
  assert.equal(result!.semesterCredits, 12);
  assert.ok(Math.abs(result!.gpa - 42.3 / 12) < 1e-9);
  assert.equal(formatGPAResult(result!.gpa), '3.53');
}

assert.equal(calculateSemesterGPA(42.3, 12), 3.525);
assert.equal(calculateSemesterGPA(10, 0), null);

{
  // Cumulative: 3.25×45 + 42.3 = 188.55 / 57 ≈ 3.30789
  const gpa = calculateCumulativeGPA(3.25, 45, 42.3, 12);
  assert.ok(gpa);
  assert.ok(Math.abs(gpa! - 188.55 / 57) < 1e-9);
  assert.equal(formatGPAResult(gpa!), '3.31');
}

{
  const result = buildCollegeGpaResult({
    mode: 'cumulative',
    scale: 'scale4',
    courses: [
      createCourseRow('Mathematics', 'A', '3'),
      createCourseRow('Physics', 'B+', '4'),
      createCourseRow('Biology', 'A-', '3'),
      createCourseRow('Chemistry', 'B', '2'),
    ],
    previousGpa: 3.25,
    previousCredits: 45,
  });
  assert.ok(result);
  assert.equal(formatGPAResult(result!.gpa), '3.31');
}

{
  const incomplete = evaluateCollegeGpa({
    mode: 'semester',
    scale: 'scale4',
    courses: [createCourseRow('Math', '', '')],
    previousGpa: '',
    previousCredits: '',
  });
  assert.equal(incomplete.result, null);
  assert.equal(incomplete.incomplete, true);
}

{
  const badCredits = evaluateCollegeGpa({
    mode: 'semester',
    scale: 'scale4',
    courses: [createCourseRow('Math', 'A', '0')],
    previousGpa: '',
    previousCredits: '',
  });
  assert.ok(badCredits.errors.courses);
}

{
  const result = buildCollegeGpaResult({
    mode: WORKED_EXAMPLE.inputs.mode,
    scale: WORKED_EXAMPLE.inputs.scale,
    courses: WORKED_EXAMPLE.inputs.courses.map((c) =>
      createCourseRow(c.name, c.grade, c.credits),
    ),
    previousGpa: WORKED_EXAMPLE.inputs.previousGpa,
    previousCredits: WORKED_EXAMPLE.inputs.previousCredits,
  });
  assert.ok(result);
  assert.equal(result!.semesterCredits, WORKED_EXAMPLE.outputs.semesterCredits);
  assert.ok(
    Math.abs(
      result!.semesterQualityPoints - WORKED_EXAMPLE.outputs.semesterQualityPoints,
    ) < 1e-6,
  );
  assert.ok(Math.abs(result!.gpa - WORKED_EXAMPLE.outputs.gpa) < 1e-6);
  assert.equal(result!.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('college-gpa calculation.test.ts: all fixtures passed');
