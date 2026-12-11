import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  AST_ULN_DEFAULT,
  calculateFib4,
  computeApri,
  computeFib4,
  plateletsToX10e9PerL,
} from './calculation';
import { validateFib4Input } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('FIB-4 / APRI math', () => {
  it('computes FIB-4 independently (age 50, AST 100, ALT 100, plt 200)', () => {
    // (50*100)/(200*sqrt(100)) = 5000/2000 = 2.5
    assert.equal(computeFib4(50, 100, 100, 200), 2.5);
  });

  it('APRI includes ×100 with ULN 40', () => {
    // ((80/40)/200)*100 = 1
    assert.equal(computeApri(80, 200, AST_ULN_DEFAULT), 1);
  });

  it('platelet unit labels are numerically equivalent', () => {
    assert.equal(plateletsToX10e9PerL(150, '10^3/µL'), 150);
    assert.equal(plateletsToX10e9PerL(150, '/mm³'), 150);
    assert.equal(plateletsToX10e9PerL(150, '×10^9/L'), 150);
  });

  it('flags age outside 35–65 window', () => {
    const young = calculateFib4({
      ageYears: 20,
      ast: 40,
      alt: 40,
      plateletsX10e9: 200,
    });
    assert.ok(young?.ageOutsidePeakWindow);
  });
});

describe('FIB-4 validation', () => {
  it('blank → empty', () => {
    assert.equal(validateFib4Input(createDefaultInput()).result, null);
  });

  it('rejects ALT 0 and negative age', () => {
    const v = validateFib4Input({
      ageYears: '-1',
      ast: '40',
      alt: '0',
      enzymeUnit: 'U/L',
      platelets: '200',
      plateletUnit: '10^3/µL',
    });
    assert.ok(v.errors.ageYears);
    assert.ok(v.errors.alt);
  });
});

{
  const example = calculateFib4({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.fib4, WORKED_EXAMPLE.outputs.fib4);
  assert.equal(example.apri, WORKED_EXAMPLE.outputs.apri);
  assert.equal(example.formattedFib4, WORKED_EXAMPLE.outputs.formattedFib4);
  assert.equal(example.formattedApri, WORKED_EXAMPLE.outputs.formattedApri);
  assert.equal(
    example.ageOutsidePeakWindow,
    WORKED_EXAMPLE.outputs.ageOutsidePeakWindow,
  );
}
