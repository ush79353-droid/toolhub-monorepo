/**
 * Graphing inequalities fixtures.
 * Run: npx tsx src/tools/calculators/graphing-inequalities-number-line/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildInequalityResult,
  calculateIntervalNotation,
  solveLinearInequality,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateGraphingInequalities } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function interval(
  kind: Parameters<typeof buildInequalityResult>[0],
  args: Parameters<typeof buildInequalityResult>[1],
  expected: string,
) {
  const r = buildInequalityResult(kind, args);
  assert.equal(r.intervalNotation, expected, `got ${r.intervalNotation}`);
}

interval('lt', { coeff: 1, bound: 3 }, '(−∞,3)');
interval('lte', { coeff: 1, bound: 3 }, '(−∞,3]');
interval('gt', { coeff: 1, bound: 3 }, '(3,∞)');
interval('gte', { coeff: 1, bound: 3 }, '[3,∞)');
interval(
  'compound-and',
  { low: -2, lowOp: 'lt', highOp: 'lt', high: 5 },
  '(−2,5)',
);
interval(
  'compound-and',
  { low: -2, lowOp: 'lte', highOp: 'lte', high: 5 },
  '[−2,5]',
);
interval(
  'compound-and',
  { low: -2, lowOp: 'lt', highOp: 'lte', high: 5 },
  '(−2,5]',
);
interval(
  'compound-or',
  { leftOp: 'lt', leftBound: -2, rightOp: 'gt', rightBound: 5 },
  '(−∞,−2) ∪ (5,∞)',
);

// Negative coefficient flips
{
  const s = solveLinearInequality(-2, 'lt', 6);
  assert.equal(s.display, 'x > −3');
  assert.equal(calculateIntervalNotation(s.rays), '(−3,∞)');
}
{
  const r = buildInequalityResult('lte', { coeff: -3, bound: 12 });
  assert.equal(r.simplifiedDisplay, 'x ≥ −4');
  assert.equal(r.intervalNotation, '[−4,∞)');
}

{
  const e = evaluateGraphingInequalities(createDefaultInput());
  assert.ok(e.result);
  assert.equal(e.result!.intervalNotation, '(−∞,3]');
}

{
  const example = buildInequalityResult(WORKED_EXAMPLE.inputs.kind, {
    coeff: WORKED_EXAMPLE.inputs.coeff,
    bound: WORKED_EXAMPLE.inputs.bound,
  });
  assert.equal(example.inequalityDisplay, WORKED_EXAMPLE.outputs.inequalityDisplay);
  assert.equal(example.simplifiedDisplay, WORKED_EXAMPLE.outputs.simplifiedDisplay);
  assert.equal(example.intervalNotation, WORKED_EXAMPLE.outputs.intervalNotation);
  assert.equal(example.setBuilder, WORKED_EXAMPLE.outputs.setBuilder);
  assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(example.empty, WORKED_EXAMPLE.outputs.empty);
  assert.equal(example.allReals, WORKED_EXAMPLE.outputs.allReals);
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
  assert.equal(example.viewMin, WORKED_EXAMPLE.outputs.viewMin);
  assert.equal(example.viewMax, WORKED_EXAMPLE.outputs.viewMax);
}

console.log(
  'graphing-inequalities-number-line calculation.test.ts: all assertions passed',
);
