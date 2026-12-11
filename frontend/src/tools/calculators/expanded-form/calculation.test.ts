import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildExpandedFormResult,
  formatExpandedSum,
  parseNumberInput,
  reconstructFromPlaces,
} from './calculation';
import { evaluateExpandedForm } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function expand(raw: string, kind: 'whole' | 'decimal' = 'decimal') {
  const p = parseNumberInput(raw, kind);
  assert.equal(p.ok, true);
  if (!p.ok) throw new Error('parse');
  return buildExpandedFormResult(p, kind);
}

describe('parseNumberInput', () => {
  it('strips commas and rejects bad input', () => {
    const p = parseNumberInput('4,582', 'whole');
    assert.equal(p.ok, true);
    if (p.ok) assert.equal(p.intDigits, '4582');
    assert.equal(parseNumberInput('12.5', 'whole').ok, false);
    assert.equal(parseNumberInput('abc', 'decimal').ok, false);
  });
});

describe('prompt expansions', () => {
  const cases: [string, string, 'whole' | 'decimal'][] = [
    ['47', '40+7', 'whole'],
    ['583', '500+80+3', 'whole'],
    ['4629', '4000+600+20+9', 'whole'],
    ['5030', '5000+30', 'whole'],
    ['50307', '50000+300+7', 'whole'],
    ['125634', '100000+20000+5000+600+30+4', 'whole'],
    ['8.46', '8+0.4+0.06', 'decimal'],
    ['0.75', '0.7+0.05', 'decimal'],
    ['6.205', '6+0.2+0.005', 'decimal'],
    ['0.034', '0.03+0.004', 'decimal'],
    ['1000', '1000', 'whole'],
    ['0', '0', 'whole'],
  ];

  for (const [input, expected, kind] of cases) {
    it(`${input} → ${expected}`, () => {
      const r = expand(input, kind);
      assert.equal(r.expandedSum, expected);
      assert.equal(r.verified, true);
    });
  }

  it('45.672', () => {
    const r = expand('45.672', 'decimal');
    assert.equal(r.expandedSum, '40+5+0.6+0.07+0.002');
    assert.equal(r.verified, true);
  });

  it('negative whole', () => {
    const r = expand('-47', 'whole');
    assert.equal(r.expandedSum, '−(40+7)');
    assert.equal(r.verified, true);
  });
});

describe('reconstruct', () => {
  it('matches 4582 places', () => {
    const r = expand('4582', 'whole');
    assert.equal(reconstructFromPlaces(r.places), '4582');
    assert.equal(formatExpandedSum(r.places, false), '4000+500+80+2');
  });
});

describe('evaluateExpandedForm', () => {
  it('default 4582', () => {
    const e = evaluateExpandedForm({ kind: 'whole', n: '4582' });
    assert.equal(e.result?.expandedSum, '4000+500+80+2');
    assert.equal(e.result?.verified, true);
  });

  it('rejects decimal in whole mode', () => {
    const e = evaluateExpandedForm({ kind: 'whole', n: '1.5' });
    assert.ok(e.errors.n);
  });

  it('incomplete when empty', () => {
    const e = evaluateExpandedForm({ kind: 'whole', n: '' });
    assert.equal(e.incomplete, true);
  });
});

{
  const p = parseNumberInput(WORKED_EXAMPLE.inputs.raw, WORKED_EXAMPLE.inputs.kind);
  assert.equal(p.ok, true);
  if (!p.ok) throw new Error('parse');
  const example = buildExpandedFormResult(p, WORKED_EXAMPLE.inputs.kind);
  assert.equal(example.displayInput, WORKED_EXAMPLE.outputs.displayInput);
  assert.equal(example.expandedSum, WORKED_EXAMPLE.outputs.expandedSum);
  assert.equal(
    example.expandedMultiplication,
    WORKED_EXAMPLE.outputs.expandedMultiplication,
  );
  assert.equal(
    example.expandedExponential,
    WORKED_EXAMPLE.outputs.expandedExponential,
  );
  assert.equal(example.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(example.digitCount, WORKED_EXAMPLE.outputs.digitCount);
  assert.equal(example.nonzeroCount, WORKED_EXAMPLE.outputs.nonzeroCount);
  assert.equal(example.verified, WORKED_EXAMPLE.outputs.verified);
  assert.equal(example.reconstructed, WORKED_EXAMPLE.outputs.reconstructed);
}
