import assert from 'node:assert/strict';
import { areaFromRegions, calculateScorad, REGION_WEIGHTS } from './calculation';
import { validateScoradInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(
  Object.values(REGION_WEIGHTS).reduce((a, b) => a + b, 0),
  100,
);

// 100% of every region → A = 100, not 600
assert.equal(
  areaFromRegions({
    headNeck: 100,
    upperLimbs: 100,
    anteriorTrunk: 100,
    back: 100,
    lowerLimbs: 100,
    genitals: 100,
  }),
  100,
);

// 50% head only → 4.5% body
assert.equal(
  areaFromRegions({
    headNeck: 50,
    upperLimbs: 0,
    anteriorTrunk: 0,
    back: 0,
    lowerLimbs: 0,
    genitals: 0,
  }),
  4.5,
);

const zero = calculateScorad({
  regions: {
    headNeck: 0,
    upperLimbs: 0,
    anteriorTrunk: 0,
    back: 0,
    lowerLimbs: 0,
    genitals: 0,
  },
  intensities: [0, 0, 0, 0, 0, 0],
  pruritus: 0,
  sleeplessness: 0,
});
assert.equal(zero.scorad, 0);
assert.equal(zero.severity, 'mild');

const max = calculateScorad({
  regions: {
    headNeck: 100,
    upperLimbs: 100,
    anteriorTrunk: 100,
    back: 100,
    lowerLimbs: 100,
    genitals: 100,
  },
  intensities: [3, 3, 3, 3, 3, 3],
  pruritus: 10,
  sleeplessness: 10,
});
assert.equal(max.scorad, 103);
assert.equal(max.severity, 'severe');

assert.equal(validateScoradInput(createDefaultInput()).result?.scorad, 0);

{
  const actual = calculateScorad(WORKED_EXAMPLE.inputs);
  assert.ok(Math.abs(actual.scorad - WORKED_EXAMPLE.outputs.scorad) < 1e-6);
  assert.ok(Math.abs(actual.areaA - WORKED_EXAMPLE.outputs.areaA) < 1e-6);
  assert.equal(actual.intensityB, WORKED_EXAMPLE.outputs.intensityB);
  assert.equal(actual.symptomsC, WORKED_EXAMPLE.outputs.symptomsC);
  assert.equal(actual.severity, WORKED_EXAMPLE.outputs.severity);
  assert.equal(actual.severityLabel, WORKED_EXAMPLE.outputs.severityLabel);
  assert.equal(actual.formulaNote, WORKED_EXAMPLE.outputs.formulaNote);
  assert.equal(actual.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
}

console.log('scorad calculation.test.ts: ok');
