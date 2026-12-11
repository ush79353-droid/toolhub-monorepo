import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAbsoluteChangeResult,
  calculateAbsoluteChange,
  calculateAbsoluteMagnitude,
  determineChangeDirection,
  parseNumber,
} from './calculation';
import { evaluateAbsoluteChange } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseNumber', () => {
  it('parses decimals and rejects invalid', () => {
    assert.equal(parseNumber('25.5'), 25.5);
    assert.equal(parseNumber(''), null);
    assert.equal(parseNumber('abc'), null);
  });
});

describe('absolute change — prompt tests 1–9', () => {
  it('Test 1 — positive change', () => {
    assert.equal(calculateAbsoluteChange(100, 150), 50);
  });

  it('Test 2 — negative change', () => {
    assert.equal(calculateAbsoluteChange(150, 100), -50);
  });

  it('Test 3 — no change', () => {
    assert.equal(calculateAbsoluteChange(100, 100), 0);
  });

  it('Test 4 — negative initial', () => {
    assert.equal(calculateAbsoluteChange(-20, 30), 50);
  });

  it('Test 5 — negative final', () => {
    assert.equal(calculateAbsoluteChange(30, -20), -50);
  });

  it('Test 6 — decimals', () => {
    assert.equal(calculateAbsoluteChange(25.5, 30.75), 5.25);
  });

  it('Test 7 — both negative', () => {
    assert.equal(calculateAbsoluteChange(-50, -20), 30);
  });

  it('Test 8 — zero initial', () => {
    assert.equal(calculateAbsoluteChange(0, 100), 100);
  });

  it('Test 9 — zero final', () => {
    assert.equal(calculateAbsoluteChange(100, 0), -100);
  });
});

describe('direction and magnitude', () => {
  it('separates signed change from magnitude', () => {
    assert.equal(determineChangeDirection(50), 'Increase');
    assert.equal(determineChangeDirection(-50), 'Decrease');
    assert.equal(determineChangeDirection(0), 'No change');
    assert.equal(calculateAbsoluteMagnitude(-50), 50);
  });
});

describe('buildAbsoluteChangeResult / validation', () => {
  it('builds default increase result', () => {
    const r = buildAbsoluteChangeResult(100, 150);
    assert.ok(r);
    assert.equal(r!.change, 50);
    assert.equal(r!.signedLabel, '+50');
    assert.equal(r!.direction, 'Increase');
    assert.equal(r!.magnitude, 50);
  });

  it('Test 10 — incomplete when initial empty', () => {
    const e = evaluateAbsoluteChange({ initial: '', final: '100' });
    assert.equal(e.incomplete, true);
    assert.equal(e.result, null);
  });

  it('rejects invalid numbers', () => {
    const e = evaluateAbsoluteChange({ initial: 'foo', final: '100' });
    assert.ok(e.errors.initial);
    assert.equal(e.result, null);
  });
});

{
  const example = buildAbsoluteChangeResult(
    WORKED_EXAMPLE.inputs.initial,
    WORKED_EXAMPLE.inputs.final,
  );
  assert.ok(example);
  assert.equal(example!.change, WORKED_EXAMPLE.outputs.change);
  assert.equal(example!.magnitude, WORKED_EXAMPLE.outputs.magnitude);
  assert.equal(example!.direction, WORKED_EXAMPLE.outputs.direction);
  assert.equal(example!.signedLabel, WORKED_EXAMPLE.outputs.signedLabel);
  assert.equal(example!.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
}
