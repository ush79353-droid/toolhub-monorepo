import assert from 'node:assert/strict';
import {
  calculateDebtToAssetsRatioPercent,
  calculateTotalDebt,
  formatRatioPercent,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const totalDebt = calculateTotalDebt(100, 50);
assert.equal(totalDebt, 150);

const ratio = calculateDebtToAssetsRatioPercent(150, 500);
assert.equal(ratio, 30);
assert.equal(formatRatioPercent(30), '30');

const zeroDebt = calculateDebtToAssetsRatioPercent(0, 1000);
assert.equal(zeroDebt, 0);

assert.equal(calculateDebtToAssetsRatioPercent(100, 0), null);
assert.equal(calculateTotalDebt(Number.NaN, 1), null);

{
  const { inputs, outputs } = WORKED_EXAMPLE;
  const exampleTotalDebt = calculateTotalDebt(
    inputs.longTermDebt,
    inputs.shortTermDebt
  );
  assert.equal(exampleTotalDebt, outputs.totalDebt);
  const exampleRatio = calculateDebtToAssetsRatioPercent(
    exampleTotalDebt!,
    inputs.totalAssets
  );
  assert.equal(exampleRatio, outputs.debtToAssetsRatioPercent);
  assert.equal(
    formatRatioPercent(exampleRatio!),
    outputs.formattedRatioPercent
  );
}

console.log('debt-to-asset-ratio calculation.test.ts: ok');
