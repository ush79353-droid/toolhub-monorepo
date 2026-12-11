import assert from 'node:assert/strict';
import { calculateEasi, regionContribution } from './calculation';
import { validateEasiInput } from './validation';
import { createDefaultInput, emptyRegion } from './types';

assert.equal(regionContribution(6, 12, 0.4), 28.8);

const zero = calculateEasi({
  ageGroup: 'over8',
  regions: {
    headNeck: { area: 0, redness: 0, thickness: 0, scratching: 0, lichenification: 0 },
    trunk: { area: 0, redness: 0, thickness: 0, scratching: 0, lichenification: 0 },
    upperLimbs: { area: 0, redness: 0, thickness: 0, scratching: 0, lichenification: 0 },
    lowerLimbs: { area: 0, redness: 0, thickness: 0, scratching: 0, lichenification: 0 },
  },
});
assert.equal(zero.total, 0);

const maxOver8 = calculateEasi({
  ageGroup: 'over8',
  regions: {
    headNeck: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
    trunk: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
    upperLimbs: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
    lowerLimbs: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
  },
});
// 6*12*(0.1+0.3+0.2+0.4)=72
assert.equal(maxOver8.total, 72);

const maxUnder8 = calculateEasi({
  ageGroup: 'under8',
  regions: {
    headNeck: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
    trunk: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
    upperLimbs: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
    lowerLimbs: { area: 6, redness: 3, thickness: 3, scratching: 3, lichenification: 3 },
  },
});
assert.equal(maxUnder8.total, 72);

const partial = validateEasiInput({
  ...createDefaultInput(),
  ageGroup: 'over8',
  headNeck: { ...emptyRegion(), area: '1', redness: '1', thickness: '0', scratching: '0', lichenification: '0' },
});
assert.equal(partial.result, null);

import { WORKED_EXAMPLE } from './worked-example';

const worked = calculateEasi(WORKED_EXAMPLE.inputs);
assert.equal(worked.total, WORKED_EXAMPLE.outputs.total);
assert.equal(worked.formattedTotal, WORKED_EXAMPLE.outputs.formattedTotal);
assert.ok(
  Math.abs(
    worked.regionContributions.headNeck -
      WORKED_EXAMPLE.outputs.regionContributions.headNeck
  ) < 1e-6
);
assert.ok(
  Math.abs(
    worked.regionContributions.trunk -
      WORKED_EXAMPLE.outputs.regionContributions.trunk
  ) < 1e-6
);
assert.ok(
  Math.abs(
    worked.regionContributions.upperLimbs -
      WORKED_EXAMPLE.outputs.regionContributions.upperLimbs
  ) < 1e-6
);
assert.ok(
  Math.abs(
    worked.regionContributions.lowerLimbs -
      WORKED_EXAMPLE.outputs.regionContributions.lowerLimbs
  ) < 1e-6
);

console.log('easi-score calculation.test.ts: ok');
