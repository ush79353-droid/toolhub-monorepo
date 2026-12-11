import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAddSubFractionsResult,
  formatFraction,
  gcd,
  lcm,
  partsToImproper,
  simplifyFraction,
} from './calculation';
import { evaluateAddSubFractions } from './validation';
import type { FractionParts } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function simple(n: string, d: string): FractionParts {
  return { whole: '', numerator: n, denominator: d };
}

function mixed(w: string, n: string, d: string): FractionParts {
  return { whole: w, numerator: n, denominator: d };
}

describe('gcd / lcm / simplify', () => {
  it('computes gcd and lcm', () => {
    assert.equal(gcd(8, 12), 4);
    assert.equal(lcm(2, 3), 6);
    assert.equal(lcm(6, 4), 12);
    assert.equal(lcm(4, 6), 12);
  });

  it('simplifies fractions', () => {
    assert.deepEqual(simplifyFraction(8, 12), {
      numerator: 2,
      denominator: 3,
    });
    assert.deepEqual(simplifyFraction(2, -4), {
      numerator: -1,
      denominator: 2,
    });
    assert.deepEqual(simplifyFraction(0, 5), {
      numerator: 0,
      denominator: 1,
    });
  });
});

describe('prompt table — add / subtract', () => {
  const cases: {
    op: 'add' | 'subtract';
    a: [string, string];
    b: [string, string];
    expect: string;
  }[] = [
    { op: 'add', a: ['1', '2'], b: ['1', '3'], expect: '5/6' },
    { op: 'add', a: ['1', '4'], b: ['1', '4'], expect: '1/2' },
    { op: 'add', a: ['2', '5'], b: ['1', '10'], expect: '1/2' },
    { op: 'add', a: ['3', '7'], b: ['2', '7'], expect: '5/7' },
    { op: 'subtract', a: ['5', '6'], b: ['1', '4'], expect: '7/12' },
    { op: 'subtract', a: ['3', '4'], b: ['1', '4'], expect: '1/2' },
    { op: 'subtract', a: ['2', '3'], b: ['1', '3'], expect: '1/3' },
    { op: 'subtract', a: ['3', '5'], b: ['4', '5'], expect: '-1/5' },
    { op: 'add', a: ['1', '2'], b: ['1', '2'], expect: '1' },
    { op: 'subtract', a: ['3', '4'], b: ['3', '4'], expect: '0' },
  ];

  for (const c of cases) {
    it(`${c.a[0]}/${c.a[1]} ${c.op} ${c.b[0]}/${c.b[1]} → ${c.expect}`, () => {
      const r = buildAddSubFractionsResult(
        c.op,
        'simple',
        simple(c.a[0], c.a[1]),
        simple(c.b[0], c.b[1]),
      );
      assert.ok(!('error' in r));
      if ('error' in r) return;
      assert.equal(r.simplifiedLabel, c.expect);
    });
  }
});

describe('mixed numbers', () => {
  it('adds 1 1/2 + 2 1/3 → 3 5/6', () => {
    const r = buildAddSubFractionsResult(
      'add',
      'mixed',
      mixed('1', '1', '2'),
      mixed('2', '1', '3'),
    );
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.simplifiedLabel, '23/6');
    assert.equal(r.mixedLabel, '3 5/6');
  });

  it('converts mixed to improper', () => {
    const p = partsToImproper(mixed('2', '1', '3'), 'mixed');
    assert.ok(!('error' in p));
    if ('error' in p) return;
    assert.deepEqual(p.value, { numerator: 7, denominator: 3 });
  });
});

describe('validation', () => {
  it('rejects zero denominator', () => {
    const e = evaluateAddSubFractions({
      operation: 'add',
      format: 'simple',
      first: simple('1', '0'),
      second: simple('1', '2'),
    });
    assert.ok(e.errors.firstDen);
    assert.equal(e.result, null);
  });

  it('incomplete when empty', () => {
    const e = evaluateAddSubFractions({
      operation: 'add',
      format: 'simple',
      first: simple('', ''),
      second: simple('1', '2'),
    });
    assert.equal(e.incomplete, true);
  });

  it('formatFraction whole integers', () => {
    assert.equal(formatFraction(1, 1), '1');
    assert.equal(formatFraction(0, 1), '0');
  });
});

{
  const example = buildAddSubFractionsResult(
    WORKED_EXAMPLE.inputs.operation,
    WORKED_EXAMPLE.inputs.format,
    WORKED_EXAMPLE.inputs.first,
    WORKED_EXAMPLE.inputs.second,
  );
  assert.ok(!('error' in example));
  if (!('error' in example)) {
    assert.equal(example.simplifiedLabel, WORKED_EXAMPLE.outputs.simplifiedLabel);
    assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
    assert.equal(example.expression, WORKED_EXAMPLE.outputs.expression);
    assert.equal(example.lcd, WORKED_EXAMPLE.outputs.lcd);
  }
}
