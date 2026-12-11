import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateApri, computeApri, roundApriDisplay } from './calculation';
import { validateApriInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('APRI calculation', () => {
  it('matches Wai-style worked example AST 110 / ULN 40 / platelets 110 → 2.5', () => {
    // ((110/40)/110)*100 = 2.5
    assert.equal(computeApri(110, 40, 110), 2.5);
    const result = calculateApri({
      astLevel: 110,
      astUpperLimit: 40,
      plateletCount: 110,
    });
    assert.ok(result);
    assert.equal(result!.apri, 2.5);
    assert.equal(result!.formattedApri, '2.5');
  });

  it('computes significant-fibrosis boundary fixture independently', () => {
    // Target APRI 0.7 with ULN 40, platelets 100: AST = 0.7 * 100 * 40 / 100 = 28
    assert.ok(Math.abs(computeApri(28, 40, 100) - 0.7) < 1e-12);
  });

  it('rejects nonpositive ULN or platelets at engine boundary', () => {
    assert.equal(
      calculateApri({ astLevel: 40, astUpperLimit: 0, plateletCount: 150 }),
      null,
    );
    assert.equal(
      calculateApri({ astLevel: 40, astUpperLimit: 40, plateletCount: 0 }),
      null,
    );
  });

  it('allows zero AST (APRI 0) when ULN and platelets valid', () => {
    const result = calculateApri({
      astLevel: 0,
      astUpperLimit: 40,
      plateletCount: 200,
    });
    assert.ok(result);
    assert.equal(result!.apri, 0);
  });
});

describe('APRI validation', () => {
  it('keeps result empty when required fields blank (default ULN only)', () => {
    const v = validateApriInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.deepEqual(v.errors, {});
  });

  it('flags negative AST and nonpositive platelets', () => {
    const v = validateApriInput({
      astLevel: '-1',
      astUpperLimit: '40',
      plateletCount: '0',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.astLevel);
    assert.ok(v.errors.plateletCount);
  });

  it('formats display without NaN/Infinity', () => {
    assert.equal(roundApriDisplay(2.5), '2.5');
    assert.ok(!roundApriDisplay(computeApri(50, 40, 200)).includes('NaN'));
  });
});

{
  const example = calculateApri({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.apri, WORKED_EXAMPLE.outputs.apri);
  assert.equal(example.formattedApri, WORKED_EXAMPLE.outputs.formattedApri);
}
