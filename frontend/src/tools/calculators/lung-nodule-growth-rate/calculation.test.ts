import assert from 'node:assert/strict';
import {
  brockLogOdds,
  calculateLungNoduleGrowthRate,
  probabilityFromLogOdds,
  sizeTransformMm,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';


// 4 mm size → transform 0
assert.ok(Math.abs(sizeTransformMm(4) - 0) < 1e-9);

// Male, 62y, no risk factors, solid 4 mm, count 4 → near intercept
const baseLog = brockLogOdds({
  age: 62,
  female: false,
  familyHistory: false,
  emphysema: false,
  spiculation: false,
  upperLobe: false,
  count: 4,
  sizeMm: 4,
  noduleType: 'solid',
});
assert.ok(Math.abs(baseLog - -6.7892) < 1e-9);
assert.ok(Math.abs(probabilityFromLogOdds(baseLog) - 0.112) < 0.01);

const filled = createDefaultInput();
filled.ageText = '62';
filled.countText = '4';
filled.sizeText = '4';
const r = calculateLungNoduleGrowthRate(filled);
assert.equal(r.formattedProbability !== '', true);
assert.ok(r.probabilityPercent !== null && r.probabilityPercent < 1);

const worked = calculateLungNoduleGrowthRate(WORKED_EXAMPLE.inputs);
assert.ok(
  Math.abs((worked.logOdds as number) - WORKED_EXAMPLE.outputs.logOdds) < 1e-6,
);
assert.ok(
  Math.abs(
    (worked.probabilityPercent as number) -
      WORKED_EXAMPLE.outputs.probabilityPercent,
  ) < 1e-6,
);
assert.equal(worked.formattedLogOdds, WORKED_EXAMPLE.outputs.formattedLogOdds);
assert.equal(
  worked.formattedProbability,
  WORKED_EXAMPLE.outputs.formattedProbability,
);

console.log('lung-nodule-growth-rate calculation.test.ts: ok');
