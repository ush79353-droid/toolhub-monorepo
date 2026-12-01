import assert from 'node:assert/strict';
import { areaFromRegions, calculateScorad, REGION_WEIGHTS } from './calculation';
import { validateScoradInput } from './validation';
import { createDefaultInput } from './types';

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

console.log('scorad calculation.test.ts: ok');
