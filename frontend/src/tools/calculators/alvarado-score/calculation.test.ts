import assert from 'node:assert/strict';
import { calculateAlvaradoScore } from './calculation';
import { createDefaultInput } from './types';
import { validateAlvaradoScoreInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// All positive → 10
{
  const r = calculateAlvaradoScore({
    rlqTenderness: true,
    reboundTenderness: true,
    fever: 'yes',
    migration: true,
    anorexia: true,
    nausea: true,
    leukocytosis: 'yes',
    leftShift: true,
  });
  assert.equal(r.total, 10);
  assert.equal(r.signs, 4);
  assert.equal(r.symptoms, 3);
  assert.equal(r.labs, 3);
}

// Documented normals (fever no, WBC no) with no other findings → 0
{
  const r = calculateAlvaradoScore({
    ...createDefaultInput(),
    fever: 'no',
    leukocytosis: 'no',
  });
  assert.equal(r.total, 0);
}

// Unanswered radios → no result
{
  const v = validateAlvaradoScoreInput(createDefaultInput());
  assert.equal(v.result, null);
  assert.ok(v.errors.fever);
  assert.ok(v.errors.leukocytosis);
}

// Cut points 4|5 and 6|7 and 8|9
{
  const base = {
    rlqTenderness: true, // 2
    reboundTenderness: true, // 1
    fever: 'yes' as const, // 1
    migration: false,
    anorexia: false,
    nausea: false,
    leukocytosis: 'no' as const,
    leftShift: false,
  };
  assert.equal(calculateAlvaradoScore(base).total, 4);
  assert.match(calculateAlvaradoScore(base).interpretation, /unlikely/i);
  const five = { ...base, migration: true };
  assert.equal(calculateAlvaradoScore(five).total, 5);
  assert.match(calculateAlvaradoScore(five).interpretation, /compatible/i);
  const seven = {
    ...five,
    anorexia: true,
    nausea: true,
  };
  assert.equal(calculateAlvaradoScore(seven).total, 7);
  assert.match(calculateAlvaradoScore(seven).interpretation, /probable/i);
  const nine = { ...seven, leukocytosis: 'yes' as const };
  assert.equal(calculateAlvaradoScore(nine).total, 9);
  assert.match(calculateAlvaradoScore(nine).interpretation, /highly suggestive/i);
}

{
  const example = calculateAlvaradoScore({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.signs, WORKED_EXAMPLE.outputs.signs);
  assert.equal(example.symptoms, WORKED_EXAMPLE.outputs.symptoms);
  assert.equal(example.labs, WORKED_EXAMPLE.outputs.labs);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('alvarado-score calculation.test.ts: ok');
