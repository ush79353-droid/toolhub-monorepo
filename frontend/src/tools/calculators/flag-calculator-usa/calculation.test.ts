import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  STAR_ROW_COUNTS,
  calculateFlagAspectRatio,
  calculateFlagDimensions,
  calculateFlagLength,
  calculateFlagWidth,
  calculateProportionCoefficient,
  calculateStarDiameter,
  calculateStripeWidth,
  calculateUnionLength,
  calculateUnionWidth,
  convertLength,
  ratioMatchesOfficial,
  starCentersNormalized,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateFlag, reexpressInputUnit, syncPairedDraft } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('flag-calculator-usa', () => {
  it('official 10:19 length from width', () => {
    assert.equal(calculateFlagLength(10), 19);
    assert.equal(calculateFlagWidth(19), 10);
  });

  it('stripe and union formulas', () => {
    const W = 13;
    const L = calculateFlagLength(W);
    assert.equal(calculateStripeWidth(W), 1);
    assert.equal(calculateUnionWidth(W), 7);
    assert.equal(calculateUnionLength(L), (2 * L) / 5);
  });

  it('default 10×19 in matches official', () => {
    const r = calculateFlagDimensions(10, 19, 'in');
    assert.equal(r.ratioMatchesOfficial, true);
    assert.equal(r.stripeHeight, 10 / 13);
    assert.equal(r.unionHeight, 70 / 13);
    assert.equal(r.unionLength, (19 * 2) / 5);
    assert.ok(Math.abs(r.aspectRatio - 1.9) < 1e-12);
    assert.equal(r.proportionCoefficient, 1);
  });

  it('star arrangement 9 rows / 50 stars', () => {
    assert.equal(STAR_ROW_COUNTS.length, 9);
    assert.equal(
      STAR_ROW_COUNTS.reduce((a, b) => a + b, 0),
      50
    );
    assert.deepEqual([...STAR_ROW_COUNTS], [6, 5, 6, 5, 6, 5, 6, 5, 6]);
    assert.equal(starCentersNormalized().length, 50);
  });

  it('EO star diameter coefficient', () => {
    assert.ok(Math.abs(calculateStarDiameter(10) - 0.616) < 1e-9);
  });

  it('custom proportions flagged', () => {
    const r = calculateFlagDimensions(10, 20, 'in');
    assert.equal(r.ratioMatchesOfficial, false);
    assert.ok(Math.abs(r.proportionCoefficient - 20 / 19) < 1e-9);
    assert.equal(ratioMatchesOfficial(10, 19), true);
    assert.equal(ratioMatchesOfficial(10, 20), false);
  });

  it('unit conversion preserves physical size', () => {
    assert.equal(convertLength(1, 'in', 'mm'), 25.4);
    assert.ok(Math.abs(convertLength(1, 'ft', 'in') - 12) < 1e-9);
    assert.equal(convertLength(100, 'cm', 'm'), 1);
  });

  it('evaluate default empty input', () => {
    const { errors, result } = evaluateFlag(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.width, 10);
    assert.equal(result!.length, 19);
  });

  it('lock ratio syncs length from width', () => {
    const next = syncPairedDraft({
      ...createEmptyInput(),
      width: '5',
      lastEdited: 'width',
      lockRatio: true,
    });
    assert.equal(next.length, '9.5');
  });

  it('unlocked keeps custom length', () => {
    const { result } = evaluateFlag({
      ...createEmptyInput(),
      width: '10',
      length: '15',
      lockRatio: false,
      lastEdited: 'width',
    });
    assert.ok(result);
    assert.equal(result!.width, 10);
    assert.equal(result!.length, 15);
    assert.equal(result!.ratioMatchesOfficial, false);
  });

  it('rejects zero / negative / blank', () => {
    assert.ok(
      evaluateFlag({ ...createEmptyInput(), width: '0', length: '' }).errors
        .width
    );
    assert.ok(
      evaluateFlag({
        ...createEmptyInput(),
        width: '-1',
        length: '19',
        lockRatio: false,
      }).errors.width
    );
    assert.ok(
      evaluateFlag({
        ...createEmptyInput(),
        width: '',
        length: '',
        lockRatio: false,
      }).errors.width
    );
  });

  it('unit switch reexpresses drafts', () => {
    const next = reexpressInputUnit(
      { ...createEmptyInput(), width: '10', length: '19', unit: 'in' },
      'cm'
    );
    assert.equal(next.unit, 'cm');
    assert.equal(Number(next.width), 25.4);
    assert.ok(Math.abs(Number(next.length) - 48.26) < 1e-9);
  });

  it('aspect helpers', () => {
    assert.equal(calculateFlagAspectRatio(10, 19), 1.9);
    assert.equal(calculateProportionCoefficient(10, 19), 1);
    assert.equal(calculateUnionWidth(13), 7);
    assert.equal(calculateUnionLength(19), 7.6);
  });
});

const worked = calculateFlagDimensions(
  WORKED_EXAMPLE.inputs.width,
  WORKED_EXAMPLE.inputs.length,
  WORKED_EXAMPLE.inputs.unit
);
assert.ok(Math.abs(worked.stripeHeight - WORKED_EXAMPLE.outputs.stripeHeight) < 1e-6);
assert.ok(Math.abs(worked.unionHeight - WORKED_EXAMPLE.outputs.unionHeight) < 1e-6);
assert.ok(Math.abs(worked.unionLength - WORKED_EXAMPLE.outputs.unionLength) < 1e-6);
assert.ok(Math.abs(worked.starDiameter - WORKED_EXAMPLE.outputs.starDiameter) < 1e-6);
assert.ok(Math.abs(worked.starRowGap - WORKED_EXAMPLE.outputs.starRowGap) < 1e-6);
assert.ok(Math.abs(worked.starColGap - WORKED_EXAMPLE.outputs.starColGap) < 1e-6);
assert.ok(Math.abs(worked.aspectRatio - WORKED_EXAMPLE.outputs.aspectRatio) < 1e-6);
assert.equal(worked.officialRatio, WORKED_EXAMPLE.outputs.officialRatio);
assert.equal(worked.ratioMatchesOfficial, WORKED_EXAMPLE.outputs.ratioMatchesOfficial);
assert.equal(worked.proportionCoefficient, WORKED_EXAMPLE.outputs.proportionCoefficient);
