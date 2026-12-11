/**
 * GWA Calculator fixtures.
 * Run: npx tsx src/tools/calculators/gwa/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildGwaResult,
  calculateGWA,
  calculateTotalUnits,
  calculateTotalWeighted,
  convertGradeToNumeric,
  formatGWAResult,
  SIMPLE_LETTER_MAP,
} from './calculation';
import {
  createBlankInput,
  createCourseRow,
  createDefaultInput,
} from './types';
import {
  addCourse,
  applyGwaEdit,
  evaluateGwa,
  removeCourse,
  resetGWACalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — basic weighted average → 1.75
{
  const result = buildGwaResult({
    system: 'gradePoint5',
    courses: [
      createCourseRow('Mathematics', '1.50', '3'),
      createCourseRow('Physics', '2.00', '3'),
      createCourseRow('Biology', '1.75', '2'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.totalWeighted, 14);
  assert.equal(result!.totalUnits, 8);
  assert.equal(result!.gwa, 1.75);
  assert.equal(formatGWAResult(result!.gwa), '1.75');
}

// TEST 2 — equal units → 2.00
{
  const result = buildGwaResult({
    system: 'gradePoint5',
    courses: [
      createCourseRow('A', '1.00', '3'),
      createCourseRow('B', '2.00', '3'),
      createCourseRow('C', '3.00', '3'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.gwa, 2);
}

// TEST 3 — different units → 1.333...
{
  const result = buildGwaResult({
    system: 'gradePoint5',
    courses: [
      createCourseRow('A', '1.00', '4'),
      createCourseRow('B', '2.00', '2'),
    ],
  });
  assert.ok(result);
  assert.ok(Math.abs(result!.gwa - 8 / 6) < 1e-9);
  assert.equal(formatGWAResult(result!.gwa), '1.33');
}

// TEST 4 — decimal units
{
  const result = buildGwaResult({
    system: 'gradePoint5',
    courses: [
      createCourseRow('A', '1.00', '1.5'),
      createCourseRow('B', '2.00', '2.5'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.totalUnits, 4);
  assert.ok(Math.abs(result!.gwa - (1.5 + 5) / 4) < 1e-9);
}

// TEST 5 — letter grades
{
  assert.equal(convertGradeToNumeric('A', 'letterSimple'), 1);
  assert.equal(convertGradeToNumeric('B', 'letterSimple'), 2);
  assert.equal(convertGradeToNumeric('F', 'letterSimple'), 5);
  assert.equal(convertGradeToNumeric('A+', 'letterPlusMinus'), 1);
  assert.equal(convertGradeToNumeric('B-', 'letterPlusMinus'), 2.25);
  assert.equal(SIMPLE_LETTER_MAP.C, 3);

  const result = buildGwaResult({
    system: 'letterSimple',
    courses: [
      createCourseRow('Math', 'A', '3'),
      createCourseRow('Eng', 'B', '3'),
    ],
  });
  assert.ok(result);
  assert.equal(result!.gwa, 1.5);
}

// TEST 6 — grading system switch clears grades, keeps units
{
  const prev = createDefaultInput();
  const next = applyGwaEdit(prev, { system: 'percentage' });
  assert.equal(next.system, 'percentage');
  assert.ok(next.courses.every((c) => c.grade === ''));
  assert.equal(next.courses[0]?.units, prev.courses[0]?.units);
}

// TEST 7 — add course
{
  const courses = createDefaultInput().courses;
  const added = addCourse(courses);
  assert.equal(added.length, courses.length + 1);
}

// TEST 8 — remove course recalculates
{
  const input = createDefaultInput();
  const before = evaluateGwa(input);
  assert.ok(before.result);
  const trimmed = {
    ...input,
    courses: removeCourse(input.courses, input.courses[3]!.id),
  };
  const after = evaluateGwa(trimmed);
  assert.ok(after.result);
  assert.equal(after.result!.coursesUsed, 3);
  assert.equal(after.result!.gwa, 1.75);
}

// TEST 9 — invalid grades
{
  assert.equal(convertGradeToNumeric('Z', 'letterSimple'), null);
  assert.equal(convertGradeToNumeric('6', 'gradePoint5'), null);
  assert.equal(convertGradeToNumeric('101', 'percentage'), null);
  const bad = evaluateGwa({
    system: 'gradePoint5',
    courses: [createCourseRow('X', '9.00', '3'), createCourseRow('', '', '')],
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.courses);
}

// TEST 10 — invalid units
{
  const bad = evaluateGwa({
    system: 'gradePoint5',
    courses: [
      createCourseRow('A', '1.50', '-1'),
      createCourseRow('B', '2.00', '0'),
    ],
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.courses);
}

// TEST 11 — zero division / empty
{
  assert.equal(calculateGWA(10, 0), null);
  assert.equal(calculateTotalUnits([]), 0);
  assert.equal(calculateTotalWeighted([]), 0);
  const empty = evaluateGwa(createBlankInput());
  assert.equal(empty.result, null);
  assert.equal(empty.incomplete, true);
}

// TEST 12 — reset
{
  const reset = resetGWACalculator('percentage');
  assert.equal(reset.system, 'percentage');
  assert.equal(reset.courses.length, 2);
  assert.ok(reset.courses.every((c) => !c.grade && !c.units));
}

// TEST 13 — share summary fields present
{
  const result = buildGwaResult({
    system: 'gradePoint5',
    courses: [
      createCourseRow('Mathematics', '1.50', '3'),
      createCourseRow('Physics', '2.00', '3'),
      createCourseRow('Biology', '1.75', '2'),
    ],
  });
  assert.ok(result);
  assert.match(result!.summaryText, /1\.75/);
  assert.match(result!.explanation, /8 academic units/);
}

// Default sample (4 courses) still finite
{
  const evalDefault = evaluateGwa(createDefaultInput());
  assert.ok(evalDefault.result);
  assert.ok(Number.isFinite(evalDefault.result!.gwa));
}

{
  const example = buildGwaResult({
    system: WORKED_EXAMPLE.inputs.system,
    courses: WORKED_EXAMPLE.inputs.courses.map((c) => ({ ...c })),
  });
  assert.ok(example);
  assert.equal(example.system, WORKED_EXAMPLE.outputs.system);
  assert.equal(example.systemLabel, WORKED_EXAMPLE.outputs.systemLabel);
  assert.equal(example.coursesUsed, WORKED_EXAMPLE.outputs.coursesUsed);
  assert.equal(example.totalUnits, WORKED_EXAMPLE.outputs.totalUnits);
  assert.equal(example.totalWeighted, WORKED_EXAMPLE.outputs.totalWeighted);
  assert.ok(Math.abs(example.gwa - WORKED_EXAMPLE.outputs.gwa) < 1e-6);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
  assert.equal(
    formatGWAResult(example.gwa),
    WORKED_EXAMPLE.outputs.formattedGwa,
  );
}

console.log('gwa calculation.test.ts: all fixtures passed');
