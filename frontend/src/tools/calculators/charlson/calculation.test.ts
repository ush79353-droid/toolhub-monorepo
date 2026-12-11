import assert from 'node:assert/strict';
import {
  calculateCharlson,
  exampleThreePointFixture,
  formatSurvivalPercent,
  tenYearSurvivalFromScore,
  zeroScoreFixture,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const zero = calculateCharlson(zeroScoreFixture());
assert.ok(zero);
assert.equal(zero.score, 0);
assert.ok(Math.abs(zero.tenYearSurvival - 0.983) < 1e-12);
assert.equal(zero.formattedTenYearSurvivalPercent, '98%');

const ex = calculateCharlson(exampleThreePointFixture());
assert.ok(ex);
assert.equal(ex.score, 3);
const s3 = tenYearSurvivalFromScore(3);
assert.ok(Math.abs(s3 - 0.7748) < 0.001, `survival@3 ≈ 0.7748, got ${s3}`);
assert.equal(formatSurvivalPercent(s3), '77%');

const metastatic = calculateCharlson({
  ...zeroScoreFixture(),
  malignancy: 'metastatic',
});
assert.ok(metastatic);
assert.equal(metastatic.score, 6);

const aidsOnly = calculateCharlson({
  ...zeroScoreFixture(),
  aids: 'yes',
});
assert.ok(aidsOnly);
assert.equal(aidsOnly.score, 6);

const age80 = calculateCharlson({
  ...zeroScoreFixture(),
  ageBand: '80_plus',
});
assert.ok(age80);
assert.equal(age80.score, 4);

const severeLiver = calculateCharlson({
  ...zeroScoreFixture(),
  liverDisease: 'moderate_severe',
});
assert.ok(severeLiver);
assert.equal(severeLiver.score, 3);

const diabetesComp = calculateCharlson({
  ...zeroScoreFixture(),
  diabetes: 'with_complications',
});
assert.ok(diabetesComp);
assert.equal(diabetesComp.score, 2);

{
  const r = calculateCharlson(WORKED_EXAMPLE.inputs);
  assert.ok(r);
  assert.equal(r.score, WORKED_EXAMPLE.outputs.score);
  assert.ok(
    Math.abs(r.tenYearSurvival - WORKED_EXAMPLE.outputs.tenYearSurvival) < 1e-6,
  );
  assert.equal(
    r.formattedTenYearSurvivalPercent,
    WORKED_EXAMPLE.outputs.formattedTenYearSurvivalPercent,
  );
}

console.log('charlson calculation.test.ts: ok');