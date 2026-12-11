/**
 * Middle School GPA Calculator fixtures.
 * Run: npx tsx src/tools/calculators/middle-school-gpa/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildMsGpaResult,
  calculateCumulativeGPA,
  calculateUnweightedGPA,
  calculateWeightedGPA,
  formatGPAResult,
  getGradePoints,
} from './calculation';
import {
  MAX_COURSES,
  createCourseRow,
  createDefaultCustomScale,
  createDefaultInput,
} from './types';
import {
  evaluateMsGpa,
  maybeAppendCourse,
  removeCourse,
  resetGPACalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const custom = createDefaultCustomScale();

// TEST 1 — unweighted A,B+,B,A-,B → 3.40
{
  const gpa = calculateUnweightedGPA([4.0, 3.3, 3.0, 3.7, 3.0]);
  assert.ok(gpa);
  assert.ok(Math.abs(gpa! - 3.4) < 1e-9);
  assert.equal(formatGPAResult(gpa!), '3.40');

  const result = buildMsGpaResult({
    scale: 'scale4',
    useWeighted: false,
    customScale: custom,
    showCumulative: false,
    previousGpa: null,
    previousCredits: 0,
    courses: [
      createCourseRow('A', '1'),
      createCourseRow('B+', '1'),
      createCourseRow('B', '1'),
      createCourseRow('A-', '1'),
      createCourseRow('B', '1'),
    ],
  });
  assert.ok(result);
  assert.equal(formatGPAResult(result!.unweightedGpa), '3.40');
}

// TEST 2 — perfect GPA
{
  const result = buildMsGpaResult({
    scale: 'scale4',
    useWeighted: false,
    customScale: custom,
    showCumulative: false,
    previousGpa: null,
    previousCredits: 0,
    courses: [
      createCourseRow('A', '1'),
      createCourseRow('A', '1'),
      createCourseRow('A', '1'),
      createCourseRow('A', '1'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.unweightedGpa, 4);
}

// TEST 3 — zero GPA
{
  const result = buildMsGpaResult({
    scale: 'scale4',
    useWeighted: false,
    customScale: custom,
    showCumulative: false,
    previousGpa: null,
    previousCredits: 0,
    courses: [
      createCourseRow('F', '1'),
      createCourseRow('F', '1'),
      createCourseRow('F', '1'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.unweightedGpa, 0);
}

// TEST 4 — weighted 3.40
{
  const gpa = calculateWeightedGPA([
    { gradePoints: 4.0, credits: 1 },
    { gradePoints: 3.3, credits: 1 },
    { gradePoints: 3.0, credits: 2 },
    { gradePoints: 3.7, credits: 1 },
  ]);
  assert.ok(gpa);
  assert.ok(Math.abs(gpa! - 3.4) < 1e-9);

  const result = buildMsGpaResult({
    scale: 'scale4',
    useWeighted: true,
    customScale: custom,
    showCumulative: false,
    previousGpa: null,
    previousCredits: 0,
    courses: [
      createCourseRow('A', '1'),
      createCourseRow('B+', '1'),
      createCourseRow('B', '2'),
      createCourseRow('A-', '1'),
    ],
  });
  assert.ok(result);
  assert.equal(formatGPAResult(result!.weightedGpa!), '3.40');
}

// TEST 5 — cumulative 3.10
{
  const gpa = calculateCumulativeGPA(3.0, 20, 3.5, 5);
  assert.ok(gpa);
  assert.ok(Math.abs(gpa! - 3.1) < 1e-9);
  assert.equal(formatGPAResult(gpa!), '3.10');
}

// TEST 6 — dynamic course addition
{
  const courses = [createCourseRow('A', '1'), createCourseRow('B', '1')];
  const next = maybeAppendCourse(courses, 'scale43', custom);
  assert.equal(next.length, 3);
  assert.equal(next[2]!.grade, '');
  // no duplicate empty
  const again = maybeAppendCourse(next, 'scale43', custom);
  assert.equal(again.length, 3);
}

// TEST 7 — max course limit
{
  let courses = [createCourseRow('A', '1')];
  for (let i = 0; i < MAX_COURSES + 5; i += 1) {
    courses = maybeAppendCourse(
      courses.map((c, idx) =>
        idx === courses.length - 1 ? { ...c, grade: 'A' } : c,
      ),
      'scale4',
      custom,
    );
  }
  assert.ok(courses.length <= MAX_COURSES);
}

// TEST 8 — remove course
{
  const input = createDefaultInput();
  const before = evaluateMsGpa(input);
  assert.ok(before.result);
  const trimmed = {
    ...input,
    courses: removeCourse(input.courses, input.courses[0]!.id),
  };
  const after = evaluateMsGpa(trimmed);
  assert.ok(after.result);
  assert.equal(after.result!.coursesUsed, before.result!.coursesUsed - 1);
}

// TEST 9 — empty
{
  const empty = evaluateMsGpa({
    ...createDefaultInput(),
    courses: [createCourseRow('', '1'), createCourseRow('', '1')],
  });
  assert.equal(empty.result, null);
  assert.equal(empty.incomplete, true);
}

// TEST 10 — invalid grades
{
  assert.equal(getGradePoints('Z', 'scale43'), null);
  const bad = evaluateMsGpa({
    ...createDefaultInput(),
    courses: [createCourseRow('Z', '1'), createCourseRow('A', '1')],
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.courses);
}

// TEST 11 — invalid credits
{
  const bad = evaluateMsGpa({
    ...createDefaultInput(),
    useWeighted: true,
    courses: [createCourseRow('A', '0'), createCourseRow('B', '-1')],
  });
  assert.equal(bad.result, null);
}

// TEST 12 — advanced scale43 A+
{
  assert.equal(getGradePoints('A+', 'scale43'), 4.3);
  assert.equal(getGradePoints('A+', 'scale4'), 4.0);
}

// TEST 13 — reset
{
  const reset = resetGPACalculator();
  assert.equal(reset.scale, 'scale43');
  assert.ok(reset.courses.length >= 2);
}

// TEST 14 — share summary
{
  const result = buildMsGpaResult({
    scale: 'scale4',
    useWeighted: false,
    customScale: custom,
    showCumulative: false,
    previousGpa: null,
    previousCredits: 0,
    courses: [
      createCourseRow('A', '1'),
      createCourseRow('B+', '1'),
      createCourseRow('B', '1'),
      createCourseRow('A-', '1'),
      createCourseRow('B', '1'),
    ],
  });
  assert.ok(result);
  assert.match(result!.summaryText, /3\.40/);
}

{
  const gpa = calculateUnweightedGPA(WORKED_EXAMPLE.inputs.gradePoints);
  assert.ok(gpa);
  assert.ok(Math.abs(gpa! - WORKED_EXAMPLE.outputs.unweightedGpa) < 1e-6);
  assert.equal(formatGPAResult(gpa!), WORKED_EXAMPLE.outputs.display);
}

console.log('middle-school-gpa calculation.test.ts: all fixtures passed');
