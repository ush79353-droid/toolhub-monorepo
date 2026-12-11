import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildDivisorCheck,
  checkRule,
  isDivisible,
  parseDivisor,
  parseInteger,
} from './calculation';
import { evaluateDivisibility } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseInteger / parseDivisor', () => {
  it('accepts integers and rejects decimals', () => {
    const p = parseInteger('1,200');
    assert.equal(p.ok, true);
    if (p.ok) assert.equal(p.value, 1200n);
    const d = parseInteger('12.5');
    assert.equal(d.ok, false);
    if (!d.ok) assert.equal(d.reason, 'decimal');
  });

  it('rejects divisor zero', () => {
    const z = parseDivisor('0');
    assert.equal(z.ok, false);
    if (!z.ok) assert.equal(z.reason, 'zero');
  });
});

describe('prompt table — divisible', () => {
  const cases: [string, number][] = [
    ['120', 2],
    ['123', 3],
    ['1316', 4],
    ['125', 5],
    ['120', 6],
    ['203', 7],
    ['360', 8],
    ['729', 9],
    ['120', 10],
    ['121', 11],
    ['144', 12],
    ['286', 13],
    ['225', 15],
    ['256', 16],
    ['360', 18],
    ['100', 20],
    ['125', 25],
    ['150', 50],
    ['1200', 100],
  ];

  for (const [nStr, d] of cases) {
    it(`${nStr} divisible by ${d}`, () => {
      const p = parseInteger(nStr);
      assert.equal(p.ok, true);
      if (!p.ok) return;
      assert.equal(isDivisible(p.value, BigInt(d)), true);
      const row = buildDivisorCheck(p.value, p.display, p.absoluteDigits, d);
      assert.equal(row.divisible, true);
      const rule = checkRule(p.absoluteDigits, d);
      assert.equal(rule.ok, true);
    });
  }
});

describe('prompt table — not divisible / invalid', () => {
  it('125 not divisible by 3', () => {
    const p = parseInteger('125')!;
    assert.equal(p.ok, true);
    if (!p.ok) return;
    assert.equal(isDivisible(p.value, 3n), false);
    assert.equal(checkRule(p.absoluteDigits, 3).ok, false);
  });

  it('1234 not divisible by 5', () => {
    const p = parseInteger('1234')!;
    assert.equal(p.ok, true);
    if (!p.ok) return;
    assert.equal(isDivisible(p.value, 5n), false);
  });

  it('divisor 0 is invalid', () => {
    const e = evaluateDivisibility({
      ...createDefaultInput(),
      mode: 'custom',
      n: '100',
      customDivisor: '0',
    });
    assert.ok(e.errors.customDivisor || e.errors.form);
    assert.equal(e.result, null);
  });
});

describe('negatives, zero, large, multiple', () => {
  it('negative dividend', () => {
    const p = parseInteger('-120');
    assert.equal(p.ok, true);
    if (!p.ok) return;
    assert.equal(isDivisible(p.value, 3n), true);
    const row = buildDivisorCheck(p.value, p.display, p.absoluteDigits, 3);
    assert.equal(row.divisible, true);
  });

  it('zero dividend', () => {
    const p = parseInteger('0');
    assert.equal(p.ok, true);
    if (!p.ok) return;
    assert.equal(isDivisible(p.value, 17n), true);
  });

  it('large integer', () => {
    const digits = '9'.repeat(40);
    const p = parseInteger(digits);
    assert.equal(p.ok, true);
    if (!p.ok) return;
    assert.equal(isDivisible(p.value, 9n), true);
  });

  it('multiple mode table', () => {
    const e = evaluateDivisibility({
      mode: 'multiple',
      n: '360',
      divisor: '3',
      customDivisor: '',
      multiDivisors: '2,3,4,5,6,8,9,10,12',
    });
    assert.equal(e.incomplete, false);
    assert.ok(e.result);
    assert.equal(e.result!.rows.length, 9);
    assert.ok(e.result!.rows.every((r) => r.divisible));
  });

  it('default single 120 ÷ 3', () => {
    const e = evaluateDivisibility(createDefaultInput());
    assert.equal(e.result?.primary?.divisible, true);
    assert.equal(e.result?.primary?.divisor, 3);
  });

  it('incomplete when empty', () => {
    const e = evaluateDivisibility({ ...createDefaultInput(), n: '' });
    assert.equal(e.incomplete, true);
  });

  it('rejects decimal input', () => {
    const e = evaluateDivisibility({ ...createDefaultInput(), n: '12.5' });
    assert.ok(e.errors.n);
  });
});

describe('worked example lock', () => {
  it('matches WORKED_EXAMPLE literals', () => {
    const p = parseInteger(WORKED_EXAMPLE.inputs.n);
    assert.equal(p.ok, true);
    if (!p.ok) return;
    const row = buildDivisorCheck(
      p.value,
      p.display,
      p.absoluteDigits,
      WORKED_EXAMPLE.inputs.divisor,
    );
    assert.equal(row.divisible, WORKED_EXAMPLE.outputs.divisible);
    assert.equal(row.remainder, WORKED_EXAMPLE.outputs.remainder);
    assert.equal(row.quotient, WORKED_EXAMPLE.outputs.quotient);
    assert.equal(row.ruleLabel, WORKED_EXAMPLE.outputs.ruleLabel);
  });
});
