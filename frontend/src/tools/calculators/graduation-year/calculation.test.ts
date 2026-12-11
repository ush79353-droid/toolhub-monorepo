/**
 * Graduation Year Calculator fixtures.
 * Run: npx tsx src/tools/calculators/graduation-year/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildGraduationYearResult,
  calculateGraduationYear,
  getStartingGradeIndex,
  validateSchoolYear,
} from './calculation';
import { createDefaultInput, createBlankInput } from './types';
import {
  clearGraduationCalculator,
  evaluateGraduationYear,
  resetGraduationCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(getStartingGradeIndex('K'), 0);
assert.equal(getStartingGradeIndex('12'), 12);

// TEST 1 — Kindergarten 2026 → 2039
assert.equal(calculateGraduationYear(2026, 0), 2039);
{
  const r = buildGraduationYearResult({
    startingGrade: 'K',
    schoolYearBegins: 2026,
  });
  assert.ok(r);
  assert.equal(r!.graduationYear, 2039);
  assert.equal(r!.graduatingClass, 'Class of 2039');
}

// TEST 2 — 1st Grade 2026 → 2038
assert.equal(calculateGraduationYear(2026, 1), 2038);

// TEST 3 — 5th Grade 2026 → 2034
assert.equal(calculateGraduationYear(2026, 5), 2034);

// TEST 4 — 9th Grade 2026 → 2030
assert.equal(calculateGraduationYear(2026, 9), 2030);

// TEST 5 — 12th Grade 2026 → 2027
assert.equal(calculateGraduationYear(2026, 12), 2027);

// TEST 6 — Kindergarten 2027 → 2040
assert.equal(calculateGraduationYear(2027, 0), 2040);

// TEST 7/8 — evaluate dynamic inputs
{
  const k = evaluateGraduationYear({
    startingGrade: 'K',
    schoolYearBegins: '2026',
  });
  assert.ok(k.result);
  assert.equal(k.result!.graduationYear, 2039);

  const ninth = evaluateGraduationYear({
    startingGrade: '9',
    schoolYearBegins: '2026',
  });
  assert.ok(ninth.result);
  assert.equal(ninth.result!.graduationYear, 2030);

  const nextYear = evaluateGraduationYear({
    startingGrade: 'K',
    schoolYearBegins: '2027',
  });
  assert.ok(nextYear.result);
  assert.equal(nextYear.result!.graduationYear, 2040);
}

// TEST 9 — invalid inputs
assert.equal(validateSchoolYear(1899), false);
assert.equal(calculateGraduationYear(2026, 13), null);
{
  const bad = evaluateGraduationYear({
    startingGrade: 'K',
    schoolYearBegins: 'abcd',
  });
  assert.ok(bad.errors.schoolYearBegins);
  assert.equal(bad.result, null);
}

// TEST 10 — reset / clear
{
  assert.deepEqual(resetGraduationCalculator(), createDefaultInput());
  assert.deepEqual(clearGraduationCalculator(), createBlankInput());
  const cleared = evaluateGraduationYear(clearGraduationCalculator());
  assert.equal(cleared.result, null);
  assert.equal(cleared.incomplete, true);
}

{
  const example = calculateGraduationYear(
    WORKED_EXAMPLE.inputs.schoolYearBegins,
    WORKED_EXAMPLE.inputs.startingGradeIndex,
  );
  assert.ok(example != null);
  assert.equal(example, WORKED_EXAMPLE.outputs.graduationYear);
}

console.log('graduation-year calculation.test.ts: ok');
