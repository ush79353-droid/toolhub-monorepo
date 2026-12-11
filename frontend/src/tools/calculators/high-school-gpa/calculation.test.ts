/**
 * High School GPA Calculator fixtures.
 * Run: npx tsx src/tools/calculators/high-school-gpa/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildHsGpaResult,
  calculateUnweightedGPA,
  convertLetterGradeToPoints,
  convertPercentageToGrade,
  convertPercentageToPoints,
  formatGPAResult,
  SCALE_4_MAP,
} from './calculation';
import {
  createBlankInput,
  createCourseRow,
  createDefaultBonuses,
  createDefaultCustomScale,
  createDefaultInput,
} from './types';
import {
  addCourse,
  evaluateHsGpa,
  removeCourse,
  resetCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const emptyCustom = createDefaultCustomScale();
const defaultBonuses = createDefaultBonuses();

// TEST 1 — basic unweighted A,B,C → 3.00
{
  const result = buildHsGpaResult({
    method: 'unweighted',
    scale: 'scale4',
    bonuses: defaultBonuses,
    customScale: emptyCustom,
    courses: [
      createCourseRow('A', 'A', '1', 'regular'),
      createCourseRow('B', 'B', '1', 'regular'),
      createCourseRow('C', 'C', '1', 'regular'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.unweightedGpa, 3);
  assert.equal(formatGPAResult(result!.unweightedGpa), '3.00');
  assert.equal(result!.showsWeighted, false);
}

// TEST 2 — different credits → 3.75
{
  const gpa = calculateUnweightedGPA(4 * 3 + 3 * 1, 4);
  assert.ok(gpa);
  assert.equal(gpa, 3.75);

  const result = buildHsGpaResult({
    method: 'unweighted',
    scale: 'scale4',
    bonuses: defaultBonuses,
    customScale: emptyCustom,
    courses: [
      createCourseRow('X', 'A', '3', 'regular'),
      createCourseRow('Y', 'B', '1', 'regular'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.unweightedGpa, 3.75);
}

// TEST 3 — weighted Honors/AP bonuses
{
  const result = buildHsGpaResult({
    method: 'weighted',
    scale: 'scale4',
    bonuses: defaultBonuses,
    customScale: emptyCustom,
    courses: [
      createCourseRow('AP Bio', 'A', '1', 'ap'),
      createCourseRow('English', 'B', '1', 'regular'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.unweightedGpa, 3.5);
  assert.equal(result!.weightedGpa, 4);
  assert.equal(result!.showsWeighted, true);
}

// TEST 4 — letter-grade conversion
{
  assert.equal(convertLetterGradeToPoints('A+', 'scale4'), 4);
  assert.equal(convertLetterGradeToPoints('A-', 'scale4'), 3.7);
  assert.equal(convertLetterGradeToPoints('B+', 'scale4'), 3.3);
  assert.equal(convertLetterGradeToPoints('F', 'scale4'), 0);
  assert.equal(convertLetterGradeToPoints('A+', 'scale43'), 4.3);
  for (const letter of Object.keys(SCALE_4_MAP)) {
    assert.ok(convertLetterGradeToPoints(letter, 'scale4') != null);
  }
}

// TEST 5 — percentage conversion
{
  assert.equal(convertPercentageToGrade(95), 'A');
  assert.equal(convertPercentageToGrade(85), 'B');
  assert.equal(convertPercentageToGrade(75), 'C');
  assert.equal(convertPercentageToGrade(65), 'D');
  assert.equal(convertPercentageToGrade(50), 'F');
  assert.equal(convertPercentageToPoints(95), 4);
  assert.equal(convertPercentageToPoints(85), 3);
}

// TEST 6 — add course
{
  const courses = createDefaultInput().courses;
  assert.equal(addCourse(courses).length, courses.length + 1);
}

// TEST 7 — remove course recalculates
{
  const input = {
    ...createDefaultInput(),
    method: 'unweighted' as const,
  };
  const before = evaluateHsGpa(input);
  assert.ok(before.result);
  const next = {
    ...input,
    courses: removeCourse(input.courses, input.courses[3]!.id),
  };
  const after = evaluateHsGpa(next);
  assert.ok(after.result);
  assert.equal(after.result!.coursesUsed, 3);
}

// TEST 8 — course weighting types
{
  const result = buildHsGpaResult({
    method: 'weighted',
    scale: 'scale4',
    bonuses: defaultBonuses,
    customScale: emptyCustom,
    courses: [
      createCourseRow('R', 'A', '1', 'regular'),
      createCourseRow('H', 'A', '1', 'honors'),
      createCourseRow('AP', 'A', '1', 'ap'),
      createCourseRow('IB', 'A', '1', 'ib'),
    ],
  });
  assert.ok(result);
  // unweighted all 4.0 → 4.0; weighted (4+4.5+5+5)/4 = 4.625
  assert.equal(result!.unweightedGpa, 4);
  assert.ok(Math.abs(result!.weightedGpa - 4.625) < 1e-9);
}

// TEST 9 — decimal credits
{
  const result = buildHsGpaResult({
    method: 'unweighted',
    scale: 'scale4',
    bonuses: defaultBonuses,
    customScale: emptyCustom,
    courses: [
      createCourseRow('A', 'A', '0.5', 'regular'),
      createCourseRow('B', 'B', '1.5', 'regular'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.totalCredits, 2);
  assert.ok(Math.abs(result!.unweightedGpa - (4 * 0.5 + 3 * 1.5) / 2) < 1e-9);
}

// TEST 10 — invalid inputs
{
  const bad = evaluateHsGpa({
    ...createDefaultInput(),
    courses: [
      createCourseRow('X', 'Z', '1', 'regular'),
      createCourseRow('Y', 'A', '-1', 'regular'),
    ],
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.courses);
}

// TEST 11 — zero division / empty
{
  assert.equal(calculateUnweightedGPA(10, 0), null);
  const empty = evaluateHsGpa(createBlankInput());
  assert.equal(empty.result, null);
  assert.equal(empty.incomplete, true);
}

// TEST 12 — reset
{
  const reset = resetCalculator();
  assert.equal(reset.method, 'unweighted');
  assert.equal(reset.courses.length, 2);
}

// TEST 13 — share summary
{
  const result = buildHsGpaResult({
    method: 'weighted',
    scale: 'scale4',
    bonuses: defaultBonuses,
    customScale: emptyCustom,
    courses: [
      createCourseRow('Math', 'A', '1', 'regular'),
      createCourseRow('Chem', 'A-', '1', 'honors'),
    ],
  });
  assert.ok(result);
  assert.match(result!.summaryText, /Unweighted/);
  assert.match(result!.summaryText, /Weighted/);
}

// Unweighted must ignore bonuses even if courses are AP
{
  const result = buildHsGpaResult({
    method: 'unweighted',
    scale: 'scale4',
    bonuses: defaultBonuses,
    customScale: emptyCustom,
    courses: [createCourseRow('AP', 'A', '1', 'ap')],
  });
  assert.ok(result);
  assert.equal(result!.unweightedGpa, 4);
  assert.equal(result!.primaryGpa, 4);
  assert.equal(result!.breakdown[0]!.bonus, 0);
}

{
  const worked = buildHsGpaResult({
    method: WORKED_EXAMPLE.inputs.method,
    scale: WORKED_EXAMPLE.inputs.scale,
    bonuses: defaultBonuses,
    customScale: emptyCustom,
    courses: WORKED_EXAMPLE.inputs.courses.map((c) =>
      createCourseRow(c.grade, c.grade, c.credits, c.type),
    ),
  });
  assert.ok(worked);
  assert.equal(worked!.unweightedGpa, WORKED_EXAMPLE.outputs.unweightedGpa);
  assert.equal(formatGPAResult(worked!.unweightedGpa), WORKED_EXAMPLE.outputs.display);
  assert.equal(worked!.showsWeighted, WORKED_EXAMPLE.outputs.showsWeighted);
}

console.log('high-school-gpa calculation.test.ts: all fixtures passed');
