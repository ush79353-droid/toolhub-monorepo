/**
 * Duke Treadmill Score — assert-based engine check.
 * Run: npx tsx src/tools/calculators/duke-treadmill-score/calculation.test.ts
 */
import {
  anginaIndexPoints,
  dukeTreadmillScore,
  calculateDukeTreadmillScore,
} from './calculation';
import { createDefaultInput } from './types';
import { validateDukeTreadmillScoreInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

assert(anginaIndexPoints('none') === 0, 'angina 0');
assert(anginaIndexPoints('nonLimiting') === 1, 'angina 1');
assert(anginaIndexPoints('limiting') === 2, 'angina 2');

// Prompt: 10 min, 1 mm → 5 / 1 / −3
assert(dukeTreadmillScore(10, 1, 'none') === 5, '10-5-0=5');
assert(dukeTreadmillScore(10, 1, 'nonLimiting') === 1, '10-5-4=1');
assert(dukeTreadmillScore(10, 1, 'limiting') === -3, '10-5-8=-3');

// Fractional minutes preserved
assert(dukeTreadmillScore(10.5, 1, 'none') === 5.5, 'fractional minutes');

// Blank until both numerics
{
  const v = validateDukeTreadmillScoreInput(createDefaultInput());
  assert(v.result != null && v.result.score == null, 'blank score');
}
{
  const v = validateDukeTreadmillScoreInput({
    ...createDefaultInput(),
    durationMinutesText: '10',
  });
  assert(v.result!.score == null, 'needs ST');
}
{
  const r = calculateDukeTreadmillScore({
    durationMinutesText: '10',
    stDeviationMmText: '1',
    angina: 'none',
  });
  assert(r.score === 5, 'complete yes path');
}

{
  const score = dukeTreadmillScore(
    WORKED_EXAMPLE.inputs.durationMinutes,
    WORKED_EXAMPLE.inputs.stDeviationMm,
    WORKED_EXAMPLE.inputs.angina,
  );
  assert(score === WORKED_EXAMPLE.outputs.score, 'worked example score');
  const r = calculateDukeTreadmillScore({
    durationMinutesText: String(WORKED_EXAMPLE.inputs.durationMinutes),
    stDeviationMmText: String(WORKED_EXAMPLE.inputs.stDeviationMm),
    angina: WORKED_EXAMPLE.inputs.angina,
  });
  assert(r.score === WORKED_EXAMPLE.outputs.score, 'worked example full score');
  assert(
    r.anginaIndexNumeric === WORKED_EXAMPLE.outputs.anginaIndexNumeric,
    'worked example angina index',
  );
  assert(
    r.statusDetail === WORKED_EXAMPLE.outputs.statusDetail,
    'worked example status detail',
  );
}

console.log('duke-treadmill-score calculation.test.ts: ok');
