/**
 * Self-check for SAT score calculator.
 * Run: npx tsx --test src/tools/calculators/sat-score/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  computeOfficialTotal,
  computePracticeRaw,
  isValidOfficialSection,
} from './calculation';
import {
  createEmptyInput,
  type AdaptiveRoute,
  type SatScoreInput,
} from './types';
import { evaluateSatScore, validateSatScoreInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const p = computePracticeRaw({
    rwM1: 24,
    rwM2: 22,
    mathM1: 20,
    mathM2: 18,
    rwRoute: 'unknown',
    mathRoute: 'unknown',
  });
  assert.equal(p.readingWritingCorrect, 46);
  assert.equal(p.mathCorrect, 38);
  assert.equal(p.totalCorrect, 84);
  assert.equal(p.overallAccuracy, 85.71);
  assert.equal(p.estimateAvailable, false);
  assert.equal(p.readingWritingEstimate, null);
  assert.equal(p.mathEstimate, null);
  assert.equal(p.totalEstimate, null);
  assert.ok(p.estimationMethod);
  assert.ok(p.disclaimer.includes('College Board'));
}

{
  const p = computePracticeRaw({
    rwM1: 27,
    rwM2: 27,
    mathM1: 22,
    mathM2: 22,
    rwRoute: 'higher',
    mathRoute: 'higher',
  });
  assert.equal(p.totalCorrect, 98);
  assert.equal(p.overallAccuracy, 100);
  assert.equal(p.estimateAvailable, false);
}

assert.deepEqual(computeOfficialTotal(650, 700), {
  readingWriting: 650,
  math: 700,
  total: 1350,
});
assert.deepEqual(computeOfficialTotal(800, 800), {
  readingWriting: 800,
  math: 800,
  total: 1600,
});
assert.deepEqual(computeOfficialTotal(200, 200), {
  readingWriting: 200,
  math: 200,
  total: 400,
});

assert.equal(isValidOfficialSection(850), false);
assert.equal(isValidOfficialSection(655), false);
assert.equal(isValidOfficialSection(650), true);
assert.equal(isValidOfficialSection(-10), false);

{
  const input = {
    ...createEmptyInput(),
    mode: 'official' as const,
    officialRw: '850',
    officialMath: '700',
  };
  assert.equal(validateSatScoreInputs(input).ok, false);
}

{
  const input = {
    ...createEmptyInput(),
    mode: 'practice' as const,
    rwModule1: '24.5',
    rwModule2: '22',
    mathModule1: '20',
    mathModule2: '18',
  };
  assert.equal(validateSatScoreInputs(input).ok, false);
}

{
  const input = {
    ...createEmptyInput(),
    mode: 'practice' as const,
    rwModule1: '-1',
    rwModule2: '22',
    mathModule1: '20',
    mathModule2: '18',
  };
  assert.equal(validateSatScoreInputs(input).ok, false);
}

{
  const input: SatScoreInput = {
    ...createEmptyInput(),
    mode: 'practice',
    rwModule1: '24',
    rwModule2: '22',
    mathModule1: '20',
    mathModule2: '18',
    rwRoute: 'unknown' satisfies AdaptiveRoute,
    mathRoute: 'unknown' satisfies AdaptiveRoute,
  };
  const { result } = evaluateSatScore(input);
  assert.ok(result);
  assert.equal(result!.mode, 'practice');
  assert.equal(result!.practice!.estimateAvailable, false);
  assert.equal(result!.practice!.rwRoute, 'unknown');
}

{
  const input = {
    ...createEmptyInput(),
    mode: 'official' as const,
    officialRw: '650',
    officialMath: '700',
  };
  const { result } = evaluateSatScore(input);
  assert.ok(result);
  assert.equal(result!.official!.total, 1350);
}

{
  const example = computePracticeRaw({
    rwM1: WORKED_EXAMPLE.inputs.rwM1,
    rwM2: WORKED_EXAMPLE.inputs.rwM2,
    mathM1: WORKED_EXAMPLE.inputs.mathM1,
    mathM2: WORKED_EXAMPLE.inputs.mathM2,
    rwRoute: WORKED_EXAMPLE.inputs.rwRoute,
    mathRoute: WORKED_EXAMPLE.inputs.mathRoute,
  });
  assert.equal(
    example.readingWritingCorrect,
    WORKED_EXAMPLE.outputs.readingWritingCorrect,
  );
  assert.equal(example.mathCorrect, WORKED_EXAMPLE.outputs.mathCorrect);
  assert.equal(example.totalCorrect, WORKED_EXAMPLE.outputs.totalCorrect);
  assert.ok(
    Math.abs(
      example.readingWritingAccuracy -
        WORKED_EXAMPLE.outputs.readingWritingAccuracy,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(example.mathAccuracy - WORKED_EXAMPLE.outputs.mathAccuracy) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.overallAccuracy - WORKED_EXAMPLE.outputs.overallAccuracy,
    ) < 1e-6,
  );
  assert.equal(
    example.estimateAvailable,
    WORKED_EXAMPLE.outputs.estimateAvailable,
  );
}

console.log('sat-score calculation.test.ts: ok');
