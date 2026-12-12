import assert from 'node:assert/strict';
import {
  calculateRcri,
  classFromPoints,
  totalRcriPoints,
} from './calculation';
import { createDefaultInput, type RcriInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assertOk(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

const allNo = createDefaultInput();
assertOk(totalRcriPoints(allNo) === 0, 'defaults 0');
const r0 = calculateRcri(allNo);
assertOk(r0.rcriClass === 'I' && r0.riskPercent === 3.9, 'class I 3.9%');

const one: RcriInput = { ...allNo, ischemicHeartDisease: 'yes' };
assertOk(totalRcriPoints(one) === 1, 'one factor');
assertOk(calculateRcri(one).riskPercent === 6.0, 'class II 6.0%');

const two: RcriInput = {
  ...one,
  congestiveHeartFailure: 'yes',
};
assertOk(calculateRcri(two).rcriClass === 'III', 'class III');
assertOk(calculateRcri(two).riskPercent === 10.1, '10.1%');

const three: RcriInput = { ...two, highRiskSurgery: 'yes' };
assertOk(calculateRcri(three).rcriClass === 'IV', 'class IV');
assertOk(calculateRcri(three).riskPercent === 15.0, '15%');

assertOk(classFromPoints(6) === 'IV', 'max still IV');
assertOk(classFromPoints(0) === 'I', '0 → I');

{
  const example = calculateRcri(WORKED_EXAMPLE.inputs);
  assert.equal(example.totalPoints, WORKED_EXAMPLE.outputs.totalPoints);
  assert.equal(example.rcriClass, WORKED_EXAMPLE.outputs.rcriClass);
  assert.ok(Math.abs(example.riskPercent - WORKED_EXAMPLE.outputs.riskPercent) < 1e-6);
  assert.equal(example.formattedPoints, WORKED_EXAMPLE.outputs.formattedPoints);
  assert.equal(example.formattedRisk, WORKED_EXAMPLE.outputs.formattedRisk);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('rcri calculation.test.ts: ok');
