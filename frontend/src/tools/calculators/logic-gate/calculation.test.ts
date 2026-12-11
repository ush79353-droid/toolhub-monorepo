import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateGateOutput,
  convertLogicGate,
  generateTruthTable,
  getBooleanExpression,
  getGateInputCount,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateLogicGate } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('logic gate', () => {
  it('TEST 1 — AND 1,1 → 1', () => {
    assert.equal(calculateGateOutput('AND', 1, 1), 1);
  });
  it('TEST 2 — OR 0,1 → 1', () => {
    assert.equal(calculateGateOutput('OR', 0, 1), 1);
  });
  it('TEST 3 — NOT 0 → 1', () => {
    assert.equal(calculateGateOutput('NOT', 0, 0), 1);
  });
  it('TEST 4 — NAND 1,1 → 0', () => {
    assert.equal(calculateGateOutput('NAND', 1, 1), 0);
  });
  it('TEST 5 — NOR 0,0 → 1', () => {
    assert.equal(calculateGateOutput('NOR', 0, 0), 1);
  });
  it('TEST 6 — XOR 1,0 → 1', () => {
    assert.equal(calculateGateOutput('XOR', 1, 0), 1);
  });
  it('TEST 7 — XNOR 1,1 → 1', () => {
    assert.equal(calculateGateOutput('XNOR', 1, 1), 1);
  });
  it('TEST 8 — BUFFER 1 → 1', () => {
    assert.equal(calculateGateOutput('BUFFER', 1, 0), 1);
  });

  it('TEST 10 — AND truth table 4 rows', () => {
    const t = generateTruthTable('AND');
    assert.equal(t.length, 4);
    assert.deepEqual(
      t.map((r) => [r.a, r.b, r.y]),
      [
        [0, 0, 0],
        [0, 1, 0],
        [1, 0, 0],
        [1, 1, 1],
      ]
    );
  });

  it('NOT truth table', () => {
    const t = generateTruthTable('NOT');
    assert.equal(t.length, 2);
    assert.equal(t[0]!.y, 1);
    assert.equal(t[1]!.y, 0);
  });

  it('TEST 12 — input counts', () => {
    assert.equal(getGateInputCount('NOT'), 1);
    assert.equal(getGateInputCount('BUFFER'), 1);
    assert.equal(getGateInputCount('AND'), 2);
  });

  it('expressions', () => {
    assert.equal(getBooleanExpression('AND'), 'Y = A · B');
    assert.equal(getBooleanExpression('XOR'), 'Y = A ⊕ B');
  });

  it('defaults evaluate', () => {
    const { result } = evaluateLogicGate(createEmptyInput());
    assert.ok(result);
    assert.equal(result.gate, 'AND');
    assert.equal(result.y, 0);
  });

  it('XOR full table', () => {
    assert.deepEqual(
      generateTruthTable('XOR').map((r) => r.y),
      [0, 1, 1, 0]
    );
  });
});

{
  const r = convertLogicGate(
    WORKED_EXAMPLE.inputs.gate,
    WORKED_EXAMPLE.inputs.a,
    WORKED_EXAMPLE.inputs.b,
  );
  assert.equal(r.gate, WORKED_EXAMPLE.outputs.gate);
  assert.equal(r.a, WORKED_EXAMPLE.outputs.a);
  assert.equal(r.b, WORKED_EXAMPLE.outputs.b);
  assert.equal(r.y, WORKED_EXAMPLE.outputs.y);
  assert.equal(r.expression, WORKED_EXAMPLE.outputs.expression);
  assert.equal(r.inputCount, WORKED_EXAMPLE.outputs.inputCount);
  assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('logic-gate/calculation.test.ts: ok');
