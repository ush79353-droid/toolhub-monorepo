import assert from 'node:assert/strict';
import {
  eroaCm2,
  formatFixed,
  pisaFlowMlPerS,
  regurgitantVolumeMl,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function approx(a: number, b: number, eps = 0.02): boolean {
  return Math.abs(a - b) <= eps;
}

const flow = pisaFlowMlPerS(1, 40)!;
assert.ok(approx(flow, 251.33, 0.01), `flow ${flow}`);
const eroa = eroaCm2(flow, 500)!;
assert.ok(approx(eroa, 0.503, 0.001), `eroa ${eroa}`);
const rvol = regurgitantVolumeMl(eroa, 100)!;
assert.ok(approx(rvol, 50.27, 0.02), `rvol ${rvol}`);

assert.equal(pisaFlowMlPerS(0, 40), null);
assert.equal(eroaCm2(251, 0), null);

const weFlow = pisaFlowMlPerS(
  WORKED_EXAMPLE.inputs.radiusCm,
  WORKED_EXAMPLE.inputs.aliasingVelocityCmPerS
)!;
const weEroa = eroaCm2(weFlow, WORKED_EXAMPLE.inputs.vmaxCmPerS)!;
const weRvol = regurgitantVolumeMl(weEroa, WORKED_EXAMPLE.inputs.vtiCm)!;
assert.ok(Math.abs(weFlow - WORKED_EXAMPLE.outputs.flowMlPerS) < 1e-6);
assert.ok(Math.abs(weEroa - WORKED_EXAMPLE.outputs.eroaCm2) < 1e-6);
assert.ok(Math.abs(weRvol - WORKED_EXAMPLE.outputs.regurgitantVolumeMl) < 1e-6);
assert.equal(formatFixed(weFlow, 2), WORKED_EXAMPLE.outputs.flowDisplay);
assert.equal(formatFixed(weEroa, 3), WORKED_EXAMPLE.outputs.eroaDisplay);
assert.equal(formatFixed(weRvol, 2), WORKED_EXAMPLE.outputs.rvolDisplay);

console.log('eroa-mitral-regurgitation calculation.test.ts: ok');
