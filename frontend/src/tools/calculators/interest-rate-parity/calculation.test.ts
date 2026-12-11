import assert from 'node:assert/strict';
import {
  annualisedToPeriodicPercent,
  calculateForwardQuote,
  formatIrpQuote,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

const pricePeriodic = annualisedToPeriodicPercent(
  WORKED_EXAMPLE.inputs.annualisedPriceRatePercent,
  WORKED_EXAMPLE.inputs.contractDays,
);
const basePeriodic = annualisedToPeriodicPercent(
  WORKED_EXAMPLE.inputs.annualisedBaseRatePercent,
  WORKED_EXAMPLE.inputs.contractDays,
);
assert.ok(pricePeriodic != null);
assert.ok(basePeriodic != null);
assert.ok(
  Math.abs(pricePeriodic - WORKED_EXAMPLE.inputs.priceRatePercent) < 1e-6,
);
assert.ok(Math.abs(basePeriodic - WORKED_EXAMPLE.inputs.baseRatePercent) < 1e-6);

const forward = calculateForwardQuote({
  spot: WORKED_EXAMPLE.inputs.spot,
  priceRatePercent: WORKED_EXAMPLE.inputs.priceRatePercent,
  baseRatePercent: WORKED_EXAMPLE.inputs.baseRatePercent,
  version: WORKED_EXAMPLE.inputs.version,
});
assert.ok(forward != null);
assert.ok(Math.abs(forward - WORKED_EXAMPLE.outputs.forward) < 1e-6);
assert.equal(
  formatIrpQuote(forward, 'USD'),
  WORKED_EXAMPLE.outputs.formattedForward,
);

console.log('interest-rate-parity/calculation.test.ts: ok');
