import assert from 'node:assert/strict';
import { calculateIss } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculateIss(createDefaultInput()).iss, 0);

// 4,3,2,1,0,0 → 16+9+4 = 29
{
  const r = calculateIss({
    headNeck: 4,
    face: 3,
    chest: 2,
    abdomen: 1,
    extremities: 0,
    external: 0,
  });
  assert.equal(r.iss, 29);
}

// Isolated AIS 6 → 75
{
  const r = calculateIss({
    ...createDefaultInput(),
    chest: 6,
  });
  assert.equal(r.iss, 75);
}

{
  const example = calculateIss({
    headNeck: WORKED_EXAMPLE.inputs.headNeck,
    face: WORKED_EXAMPLE.inputs.face,
    chest: WORKED_EXAMPLE.inputs.chest,
    abdomen: WORKED_EXAMPLE.inputs.abdomen,
    extremities: WORKED_EXAMPLE.inputs.extremities,
    external: WORKED_EXAMPLE.inputs.external,
  });
  assert.equal(example.iss, WORKED_EXAMPLE.outputs.iss);
  assert.deepEqual(example.topThree, [...WORKED_EXAMPLE.outputs.topThree]);
  assert.equal(example.maxAis, WORKED_EXAMPLE.outputs.maxAis);
}

{
  const example = calculateIss({
    headNeck: WORKED_EXAMPLE.inputs.headNeck,
    face: WORKED_EXAMPLE.inputs.face,
    chest: WORKED_EXAMPLE.inputs.chest,
    abdomen: WORKED_EXAMPLE.inputs.abdomen,
    extremities: WORKED_EXAMPLE.inputs.extremities,
    external: WORKED_EXAMPLE.inputs.external,
  });
  assert.equal(example.iss, WORKED_EXAMPLE.outputs.iss);
  assert.equal(example.maxAis, WORKED_EXAMPLE.outputs.maxAis);
  assert.equal(example.topThree.length, WORKED_EXAMPLE.outputs.topThree.length);
  assert.equal(example.topThree[0], WORKED_EXAMPLE.outputs.topThree[0]);
  assert.equal(example.topThree[1], WORKED_EXAMPLE.outputs.topThree[1]);
  assert.equal(example.topThree[2], WORKED_EXAMPLE.outputs.topThree[2]);
}

console.log('injury-severity-score calculation.test.ts: ok');
