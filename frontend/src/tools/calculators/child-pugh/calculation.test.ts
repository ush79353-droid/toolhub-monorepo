import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateChildPugh,
  classifyChildPugh,
  sumChildPughPoints,
} from './calculation';
import { validateChildPughInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Child-Pugh scoring', () => {
  it('sums minimum 5 → class A and maximum 15 → class C', () => {
    assert.equal(sumChildPughPoints([1, 1, 1, 1, 1]), 5);
    assert.equal(classifyChildPugh(5), 'A');
    assert.equal(sumChildPughPoints([3, 3, 3, 3, 3]), 15);
    assert.equal(classifyChildPugh(15), 'C');
  });

  it('class boundaries 6A / 7B / 9B / 10C', () => {
    assert.equal(classifyChildPugh(6), 'A');
    assert.equal(classifyChildPugh(7), 'B');
    assert.equal(classifyChildPugh(9), 'B');
    assert.equal(classifyChildPugh(10), 'C');
  });

  it('calculates a mixed class B fixture', () => {
    const result = calculateChildPugh({
      bilirubin: 2,
      albumin: 2,
      inr: 1,
      ascites: 2,
      encephalopathy: 1,
    });
    assert.ok(result);
    assert.equal(result!.total, 8);
    assert.equal(result!.childClass, 'B');
  });
});

describe('Child-Pugh validation', () => {
  it('incomplete selections → no result', () => {
    const v = validateChildPughInput({
      ...createDefaultInput(),
      bilirubin: 1,
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.form);
  });

  it('blank form → empty errors', () => {
    const v = validateChildPughInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.deepEqual(v.errors, {});
  });
});

describe('worked example', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const result = calculateChildPugh(WORKED_EXAMPLE.inputs);
    assert.ok(result);
    assert.equal(result!.total, WORKED_EXAMPLE.outputs.total);
    assert.equal(result!.childClass, WORKED_EXAMPLE.outputs.childClass);
    assert.equal(result!.disclaimer, WORKED_EXAMPLE.outputs.disclaimer);
  });
});
