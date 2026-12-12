/**
 * Quadratic Formula fixtures.
 * Run: npx tsx src/tools/calculators/quadratic-formula/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildQuadraticResult,
  calculateDiscriminant,
  convertFactoredToStandard,
  convertVertexToStandard,
  formatExactRoots,
} from './calculation';
import { createDefaultInput } from './types';
import { evaluateQuadraticFormula } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(calculateDiscriminant(1, -5, 6), 1);
assert.equal(calculateDiscriminant(1, -4, 4), 0);
assert.equal(calculateDiscriminant(1, 2, 5), -16);
assert.equal(calculateDiscriminant(2, 5, -3), 49);

{
  const r = buildQuadraticResult({
    format: 'standard',
    a: 1,
    b: -5,
    c: 6,
    approximate: false,
    precision: 4,
  });
  assert.equal(r.nature, 'two-distinct-real');
  assert.equal(r.root1Exact, '3');
  assert.equal(r.root2Exact, '2');
  assert.ok(r.verified);
}

{
  const r = buildQuadraticResult({
    format: 'standard',
    a: 1,
    b: -4,
    c: 4,
    approximate: false,
    precision: 4,
  });
  assert.equal(r.nature, 'repeated-real');
  assert.equal(r.root1Exact, '2');
  assert.ok(r.repeated);
}

{
  const r = buildQuadraticResult({
    format: 'standard',
    a: 1,
    b: 2,
    c: 5,
    approximate: false,
    precision: 4,
  });
  assert.equal(r.nature, 'complex');
  assert.ok(r.root1Exact.includes('i'));
  assert.equal(r.factoredForm, null);
}

{
  const r = buildQuadraticResult({
    format: 'standard',
    a: 2,
    b: 5,
    c: -3,
    approximate: true,
    precision: 4,
  });
  assert.equal(r.nature, 'two-distinct-real');
  // roots 1/2 and -3
  assert.ok(r.root1Display.includes('0.5') || r.root1Exact === '1/2' || r.root1Display === '0.5');
}

{
  const r = buildQuadraticResult({
    format: 'standard',
    a: 1,
    b: 0,
    c: -9,
    approximate: false,
    precision: 4,
  });
  assert.equal(calculateDiscriminant(1, 0, -9), 36);
  assert.ok(r.verified);
}

{
  const r = buildQuadraticResult({
    format: 'standard',
    a: 3,
    b: 6,
    c: 3,
    approximate: false,
    precision: 4,
  });
  assert.equal(r.nature, 'repeated-real');
  assert.equal(r.root1Exact, '−1');
}

{
  const { A, B, C } = convertVertexToStandard(1, 2, -3);
  // (x-2)² - 3 = x² - 4x + 4 - 3 = x² - 4x + 1
  assert.equal(A, 1);
  assert.equal(B, -4);
  assert.equal(C, 1);
}

{
  const { A, B, C } = convertFactoredToStandard(1, 2, 3);
  assert.equal(A, 1);
  assert.equal(B, -5);
  assert.equal(C, 6);
}

{
  const e = evaluateQuadraticFormula(createDefaultInput());
  assert.equal(e.result, null);
  assert.equal(e.incomplete, true);
}

{
  const e = evaluateQuadraticFormula({
    ...createDefaultInput(),
    a: '0',
    b: '1',
    c: '1',
  });
  assert.equal(e.result, null);
  assert.ok(e.errors.a);
}

{
  const e = evaluateQuadraticFormula({
    ...createDefaultInput(),
    a: '1',
    b: '-5',
    c: '6',
  });
  assert.ok(e.result);
  assert.equal(e.result!.root1Exact, '3');
}

{
  const e = evaluateQuadraticFormula({
    ...createDefaultInput(),
    format: 'factored',
    fa: '1',
    r1: '2',
    r2: '3',
  });
  assert.ok(e.result);
  assert.equal(e.result!.discriminant, 1);
}

{
  const exact = formatExactRoots(1, -1, 5);
  // (1±√5)/2 for φ equation x²-x-1=0 has D=5
  assert.ok(exact.x1.includes('√5') || exact.x1.includes('sqrt'));
}

{
  const example = buildQuadraticResult(WORKED_EXAMPLE.inputs);
  assert.equal(example.nature, WORKED_EXAMPLE.outputs.nature);
  assert.equal(example.root1Exact, WORKED_EXAMPLE.outputs.root1Exact);
  assert.equal(example.root2Exact, WORKED_EXAMPLE.outputs.root2Exact);
  assert.equal(example.discriminant, WORKED_EXAMPLE.outputs.discriminant);
  assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(example.equation, WORKED_EXAMPLE.outputs.equation);
}

console.log('quadratic-formula calculation.test.ts: all assertions passed');
