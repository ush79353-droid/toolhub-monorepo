import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAbsoluteValueResult,
  calculateAbsoluteValue,
  classifySign,
  parseNumber,
} from './calculation';
import { evaluateAbsoluteValue } from './validation';
import { WORKED_EXAMPLE } from './worked-example';


describe('parseNumber', () => {
  it('parses and rejects invalid', () => {
    assert.equal(parseNumber('-12.75'), -12.75);
    assert.equal(parseNumber(''), null);
    assert.equal(parseNumber('abc'), null);
    assert.equal(parseNumber('Infinity'), null);
  });
});

describe('calculateAbsoluteValue — table tests', () => {
  const cases: [number, number][] = [
    [5, 5],
    [-5, 5],
    [0, 0],
    [10, 10],
    [-10, 10],
    [12.75, 12.75],
    [-12.75, 12.75],
    [100, 100],
    [-100, 100],
    [-0.5, 0.5],
  ];

  for (const [input, expected] of cases) {
    it(`|${input}| = ${expected}`, () => {
      assert.equal(calculateAbsoluteValue(input), expected);
    });
  }
});

describe('buildAbsoluteValueResult', () => {
  it('explains negative input', () => {
    const r = buildAbsoluteValueResult(-25);
    assert.ok(r);
    assert.equal(r!.abs, 25);
    assert.equal(r!.signKind, 'negative');
    assert.equal(r!.formattedAbs, '25');
    assert.equal(classifySign(-25), 'negative');
  });

  it('explains positive and zero', () => {
    assert.equal(buildAbsoluteValueResult(15)!.abs, 15);
    assert.equal(buildAbsoluteValueResult(0)!.abs, 0);
    assert.equal(classifySign(0), 'zero');
  });
});

describe('validation', () => {
  it('incomplete when empty', () => {
    const e = evaluateAbsoluteValue({ x: '' });
    assert.equal(e.incomplete, true);
    assert.equal(e.result, null);
  });

  it('errors on invalid', () => {
    const e = evaluateAbsoluteValue({ x: 'nope' });
    assert.ok(e.errors.x);
    assert.equal(e.result, null);
  });

  it('evaluates default-like input', () => {
    const e = evaluateAbsoluteValue({ x: '-25' });
    assert.equal(e.incomplete, false);
    assert.equal(e.result?.abs, 25);
  });
});

{
  const r = buildAbsoluteValueResult(WORKED_EXAMPLE.inputs.x);
  assert.ok(r);
  assert.equal(r!.abs, WORKED_EXAMPLE.outputs.abs);
  assert.equal(r!.signKind, WORKED_EXAMPLE.outputs.signKind);
  assert.equal(r!.formattedX, WORKED_EXAMPLE.outputs.formattedX);
  assert.equal(r!.formattedAbs, WORKED_EXAMPLE.outputs.formattedAbs);
}
