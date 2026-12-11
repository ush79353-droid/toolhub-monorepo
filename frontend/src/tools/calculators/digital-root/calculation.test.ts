import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildDigitalRootResult,
  calculateDigitSum,
  calculateDigitalRootByDigitSum,
  calculateDigitalRootByModulo,
  checkDigitalRootOfSquare,
  parseInteger,
} from './calculation';
import { evaluateDigitalRoot } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseInteger', () => {
  it('accepts integers and strips commas', () => {
    const p = parseInteger('5,684');
    assert.equal(p.ok, true);
    if (p.ok) {
      assert.equal(p.value, 5684n);
      assert.equal(p.display, '5684');
    }
  });

  it('rejects decimals without truncating', () => {
    const parsed = parseInteger('12.5');
    assert.equal(parsed.ok, false);
    if (!parsed.ok) {
      assert.equal(parsed.reason, 'decimal');
    }
  });

  it('rejects non-numeric and scientific notation', () => {
    assert.equal(parseInteger('abc').ok, false);
    assert.equal(parseInteger('1e3').ok, false);
  });

  it('handles zero and negatives', () => {
    const z = parseInteger('0');
    assert.equal(z.ok, true);
    if (z.ok) assert.equal(z.value, 0n);

    const n = parseInteger('-5684');
    assert.equal(n.ok, true);
    if (n.ok) {
      assert.equal(n.value, -5684n);
      assert.equal(n.wasNegative, true);
      assert.equal(n.absoluteDigits, '5684');
    }
  });
});

describe('digital root — prompt table', () => {
  const cases: [string, number][] = [
    ['0', 0],
    ['1', 1],
    ['9', 9],
    ['10', 1],
    ['18', 9],
    ['19', 1],
    ['27', 9],
    ['99', 9],
    ['12345', 6],
    ['5684', 5],
    ['9876', 3],
    ['99999', 9],
    ['987654321', 9],
    ['123456789', 9],
    ['-5684', 5],
  ];

  for (const [input, expected] of cases) {
    it(`dr(${input}) = ${expected}`, () => {
      const p = parseInteger(input);
      assert.equal(p.ok, true);
      if (!p.ok) return;
      const byMod = calculateDigitalRootByModulo(p.value);
      const byDigits = calculateDigitalRootByDigitSum(p.absoluteDigits).root;
      assert.equal(byMod, expected);
      assert.equal(byDigits, expected);
      const r = buildDigitalRootResult(p);
      assert.equal(r.digitalRoot, expected);
      assert.equal(r.methodsAgree, true);
    });
  }
});

describe('digit sum and steps', () => {
  it('builds steps for 5684', () => {
    const { root, steps } = calculateDigitalRootByDigitSum('5684');
    assert.equal(root, 5);
    assert.equal(steps.length, 2);
    assert.equal(steps[0]?.expression, '5+6+8+4=23');
    assert.equal(steps[1]?.expression, '2+3=5');
  });

  it('digit sum of 9876', () => {
    const { sum, expression } = calculateDigitSum('9876');
    assert.equal(sum, 30n);
    assert.equal(expression, '9+8+7+6=30');
  });
});

describe('large integers', () => {
  it('handles a long digit string', () => {
    const digits = '9'.repeat(100);
    const p = parseInteger(digits);
    assert.equal(p.ok, true);
    if (!p.ok) return;
    const r = buildDigitalRootResult(p);
    assert.equal(r.digitalRoot, 9);
    assert.equal(r.methodsAgree, true);
  });
});

describe('perfect square filter', () => {
  it('allows 1,4,7,9 only', () => {
    assert.equal(checkDigitalRootOfSquare(1), true);
    assert.equal(checkDigitalRootOfSquare(4), true);
    assert.equal(checkDigitalRootOfSquare(7), true);
    assert.equal(checkDigitalRootOfSquare(9), true);
    assert.equal(checkDigitalRootOfSquare(2), false);
    assert.equal(checkDigitalRootOfSquare(5), false);
  });
});

describe('evaluateDigitalRoot', () => {
  it('incomplete when empty', () => {
    const e = evaluateDigitalRoot({ n: '' });
    assert.equal(e.incomplete, true);
    assert.equal(e.result, null);
  });

  it('errors on decimal', () => {
    const e = evaluateDigitalRoot({ n: '3.14' });
    assert.ok(e.errors.n);
    assert.equal(e.result, null);
  });

  it('computes default example', () => {
    const e = evaluateDigitalRoot({ n: '5684' });
    assert.equal(e.incomplete, false);
    assert.equal(e.result?.digitalRoot, 5);
  });
});

{
  const parsed = parseInteger(WORKED_EXAMPLE.inputs.n);
  assert.equal(parsed.ok, true);
  if (parsed.ok) {
    const actual = buildDigitalRootResult(parsed);
    assert.equal(actual.formattedInput, WORKED_EXAMPLE.outputs.formattedInput);
    assert.equal(actual.digitalRoot, WORKED_EXAMPLE.outputs.digitalRoot);
    assert.equal(actual.moduloRoot, WORKED_EXAMPLE.outputs.moduloRoot);
    assert.equal(actual.methodsAgree, WORKED_EXAMPLE.outputs.methodsAgree);
    assert.equal(actual.stepCount, WORKED_EXAMPLE.outputs.stepCount);
    assert.equal(actual.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  }
}
