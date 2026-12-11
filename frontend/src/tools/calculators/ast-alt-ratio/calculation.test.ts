import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAstAltRatio,
  computeAstAltRatio,
  formatRatio,
} from './calculation';
import { validateAstAltInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('AST/ALT ratio calculation', () => {
  it('computes AST=ALT → 1', () => {
    assert.equal(computeAstAltRatio(40, 40), 1);
    assert.equal(calculateAstAltRatio({ ast: 40, alt: 40 })!.formattedRatio, '1');
  });

  it('computes AST>ALT and AST<ALT', () => {
    assert.equal(computeAstAltRatio(120, 40), 3);
    assert.equal(computeAstAltRatio(20, 40), 0.5);
  });

  it('rejects ALT=0 at engine', () => {
    assert.equal(calculateAstAltRatio({ ast: 40, alt: 0 }), null);
  });

  it('formats decimals without inventing precision', () => {
    assert.equal(formatRatio(2 / 3), '0.67');
  });
});

describe('AST/ALT validation', () => {
  it('blank inputs → empty result', () => {
    const v = validateAstAltInput(createDefaultInput());
    assert.equal(v.result, null);
  });

  it('ALT=0 → inline error, no Infinity', () => {
    const v = validateAstAltInput({ ast: '50', alt: '0', unit: 'U/L' });
    assert.equal(v.result, null);
    assert.ok(v.errors.alt);
  });

  it('negative values rejected', () => {
    const v = validateAstAltInput({ ast: '-1', alt: '-2', unit: 'U/L' });
    assert.ok(v.errors.ast);
    assert.ok(v.errors.alt);
  });

  it('locks WORKED_EXAMPLE', () => {
    const example = calculateAstAltRatio({
      ast: WORKED_EXAMPLE.inputs.ast,
      alt: WORKED_EXAMPLE.inputs.alt,
    });
    assert.ok(example);
    assert.ok(
      Math.abs(example!.ratio - WORKED_EXAMPLE.outputs.ratio) < 1e-6,
    );
    assert.equal(
      example!.formattedRatio,
      WORKED_EXAMPLE.outputs.formattedRatio,
    );
  });
});
