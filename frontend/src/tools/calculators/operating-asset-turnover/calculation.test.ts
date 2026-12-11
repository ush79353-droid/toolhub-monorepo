import assert from 'node:assert/strict';
import { calculateOperatingAssetTurnover } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const example = calculateOperatingAssetTurnover({ ...WORKED_EXAMPLE.inputs });
assert.ok(example);
assert.equal(example!.operatingAssets, WORKED_EXAMPLE.outputs.operatingAssets);
assert.ok(
  Math.abs(
    (example!.operatingAssetTurnover ?? Number.NaN) -
      WORKED_EXAMPLE.outputs.operatingAssetTurnover,
  ) < 1e-6,
);

console.log('operating-asset-turnover calculation.test.ts: ok');
