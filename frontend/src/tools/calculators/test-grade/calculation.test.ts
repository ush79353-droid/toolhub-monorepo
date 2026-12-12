/**
 * Test Grade Calculator fixtures.
 * Run: npx tsx src/tools/calculators/test-grade/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildTestGradeResult,
  calculateCorrectAnswers,
  calculateLetterGrade,
  calculateTestPercentage,
  formatResultSummary,
  updateGradeScale,
  validateGradeScale,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  createDefaultLetterBands,
} from './types';
import {
  clearTestGradeCalculator,
  evaluateTestGrade,
  resetTestGradeCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const bands = createDefaultLetterBands();

// TEST 1 — standard 40 / 7 wrong → 33 correct, 82.5%, B-
{
  const result = buildTestGradeResult({ total: 40, wrong: 7, letterBands: bands });
  assert.ok(result);
  assert.equal(result!.correct, 33);
  assert.ok(Math.abs(result!.percentage - 82.5) < 1e-9);
  assert.equal(result!.percentageDisplay, '82.50');
  assert.equal(result!.letterGrade, 'B-');
}

// TEST 2 — all correct
{
  const result = buildTestGradeResult({ total: 40, wrong: 0, letterBands: bands });
  assert.ok(result);
  assert.equal(result!.correct, 40);
  assert.equal(result!.percentage, 100);
  assert.equal(result!.letterGrade, 'A+');
}

// TEST 3 — all wrong
{
  const result = buildTestGradeResult({
    total: 40,
    wrong: 40,
    letterBands: bands,
  });
  assert.ok(result);
  assert.equal(result!.correct, 0);
  assert.equal(result!.percentage, 0);
  assert.equal(result!.letterGrade, 'F');
}

// TEST 4 — zero total
{
  assert.equal(calculateCorrectAnswers(0, 0), null);
  assert.equal(calculateTestPercentage(0, 0), null);
  const evaled = evaluateTestGrade({
    total: '0',
    wrong: '0',
    letterBands: bands,
  });
  assert.equal(evaled.result, null);
  assert.ok(evaled.errors.total);
}

// TEST 5 — wrong exceeds total
{
  assert.equal(calculateCorrectAnswers(40, 41), null);
  const evaled = evaluateTestGrade({
    total: '40',
    wrong: '41',
    letterBands: bands,
  });
  assert.equal(evaled.result, null);
  assert.ok(evaled.errors.wrong);
}

// TEST 6 — custom grading scale
{
  const custom = updateGradeScale(bands, 'B-', '85');
  // 82.5 now below B- min 85 → should be C+ (77)
  const letter = calculateLetterGrade(82.5, custom);
  assert.equal(letter, 'C+');
  const result = buildTestGradeResult({
    total: 40,
    wrong: 7,
    letterBands: custom,
  });
  assert.ok(result);
  assert.equal(result!.letterGrade, 'C+');
}

// TEST 7 — boundary values (default scale)
{
  assert.equal(calculateLetterGrade(97, bands), 'A+');
  assert.equal(calculateLetterGrade(96.99, bands), 'A');
  assert.equal(calculateLetterGrade(93, bands), 'A');
  assert.equal(calculateLetterGrade(92.99, bands), 'A-');
  assert.equal(calculateLetterGrade(90, bands), 'A-');
  assert.equal(calculateLetterGrade(89.99, bands), 'B+');
  assert.equal(calculateLetterGrade(87, bands), 'B+');
  assert.equal(calculateLetterGrade(83, bands), 'B');
  assert.equal(calculateLetterGrade(80, bands), 'B-');
  assert.equal(calculateLetterGrade(79.99, bands), 'C+');
  assert.equal(calculateLetterGrade(77, bands), 'C+');
  assert.equal(calculateLetterGrade(73, bands), 'C');
  assert.equal(calculateLetterGrade(70, bands), 'C-');
  assert.equal(calculateLetterGrade(67, bands), 'D+');
  assert.equal(calculateLetterGrade(63, bands), 'D');
  assert.equal(calculateLetterGrade(60, bands), 'D-');
  assert.equal(calculateLetterGrade(59.99, bands), 'F');
  assert.equal(validateGradeScale(bands), null);
}

// TEST 8 — decimal scores
{
  const result = buildTestGradeResult({
    total: 40.5,
    wrong: 0.5,
    letterBands: bands,
  });
  assert.ok(result);
  assert.equal(result!.correct, 40);
  assert.ok(Math.abs(result!.percentage - (40 / 40.5) * 100) < 1e-9);
}

// TEST 9 — reset / clear
{
  assert.deepEqual(resetTestGradeCalculator(), createDefaultInput());
  const cleared = clearTestGradeCalculator();
  assert.deepEqual(cleared, createBlankInput());
  assert.equal(evaluateTestGrade(cleared).result, null);
}

// TEST 10 — share result
{
  const result = buildTestGradeResult({ total: 40, wrong: 7, letterBands: bands });
  assert.ok(result);
  const summary = formatResultSummary(
    result!,
    'https://example.com/tools/test-grade-calculator',
  );
  assert.ok(summary.includes('82.50'));
  assert.ok(summary.includes('B-'));
  assert.ok(summary.includes('https://example.com/tools/test-grade-calculator'));
}

// FAQ fixtures: 27/40 = 67.5% D+; 75/80 = 93.75% A
{
  assert.equal(
    buildTestGradeResult({ total: 40, wrong: 13, letterBands: bands })!
      .letterGrade,
    'D+',
  );
  assert.ok(
    Math.abs(
      buildTestGradeResult({ total: 40, wrong: 13, letterBands: bands })!
        .percentage - 67.5,
    ) < 1e-9,
  );
  assert.equal(
    buildTestGradeResult({ total: 80, wrong: 5, letterBands: bands })!
      .letterGrade,
    'A',
  );
}

{
  const example = buildTestGradeResult({
    total: WORKED_EXAMPLE.inputs.total,
    wrong: WORKED_EXAMPLE.inputs.wrong,
    letterBands: WORKED_EXAMPLE.inputs.letterBands,
  });
  assert.ok(example);
  assert.equal(example.correct, WORKED_EXAMPLE.outputs.correct);
  assert.ok(Math.abs(example.percentage - WORKED_EXAMPLE.outputs.percentage) < 1e-6);
  assert.equal(example.percentageDisplay, WORKED_EXAMPLE.outputs.percentageDisplay);
  assert.equal(example.letterGrade, WORKED_EXAMPLE.outputs.letterGrade);
}

console.log('test-grade calculation.test.ts: all tests passed');
