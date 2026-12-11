import assert from 'node:assert/strict';
import { calculateMirr } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculateMirr({ financingRatePercent: 10, reinvestmentRatePercent: 8, initialInvestment: 0, cashFlows: [100] }), null);
assert.equal(calculateMirr({ financingRatePercent: 10, reinvestmentRatePercent: 8, initialInvestment: 1000, cashFlows: [] }), null);

const example = calculateMirr({ ...WORKED_EXAMPLE.inputs, cashFlows: [...WORKED_EXAMPLE.inputs.cashFlows] });
assert.ok(example);
assert.ok(Math.abs(example.mirrPercent - WORKED_EXAMPLE.outputs.mirrPercent) < 1e-6);
assert.equal(example.formattedMirr, WORKED_EXAMPLE.outputs.formattedMirr);
assert.equal(example.yearsUsed, WORKED_EXAMPLE.outputs.yearsUsed);

console.log('mirr/calculation.test.ts: ok');
