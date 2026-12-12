import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTirads,
  classifyTirads,
  fociPoints,
} from './calculation';
import { createDefaultInput, type TiradsInput } from './types';
import { validateTiradsInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function filled(partial: Partial<TiradsInput> = {}): TiradsInput {
  return {
    composition: 'solid',
    echogenicity: 'hypoechoic',
    shape: 'wider',
    margin: 'smooth',
    foci: {
      noneOrCometTail: true,
      macrocalcifications: false,
      rimCalcifications: false,
      punctate: false,
    },
    ...partial,
  };
}

describe('ACR TI-RADS points', () => {
  it('solid + hypo + wider + smooth + none = 4 → TR4', () => {
    const r = calculateTirads(filled());
    assert.ok(r);
    assert.equal(r!.totalPoints, 4);
    assert.equal(r!.level, 'TR4');
  });

  it('cystic/spongiform all low = 0 → TR1', () => {
    const r = calculateTirads(
      filled({
        composition: 'cystic_spongiform',
        echogenicity: 'anechoic',
      }),
    );
    assert.ok(r);
    assert.equal(r!.totalPoints, 0);
    assert.equal(r!.level, 'TR1');
  });

  it('taller + punctate pushes highly suspicious', () => {
    const r = calculateTirads(
      filled({
        shape: 'taller',
        foci: {
          noneOrCometTail: false,
          macrocalcifications: false,
          rimCalcifications: false,
          punctate: true,
        },
      }),
    );
    assert.ok(r);
    // solid 2 + hypo 2 + taller 3 + punctate 3 = 10
    assert.equal(r!.totalPoints, 10);
    assert.equal(r!.level, 'TR5');
  });

  it('foci accumulate (macro + rim + punctate = 6)', () => {
    assert.equal(
      fociPoints({
        noneOrCometTail: false,
        macrocalcifications: true,
        rimCalcifications: true,
        punctate: true,
      }),
      6,
    );
  });

  it('score 1 maps to TR2', () => {
    assert.equal(classifyTirads(1), 'TR2');
    assert.equal(classifyTirads(2), 'TR2');
    assert.equal(classifyTirads(3), 'TR3');
    assert.equal(classifyTirads(7), 'TR5');
  });
});

describe('TI-RADS validation', () => {
  it('blank → no result', () => {
    assert.equal(validateTiradsInput(createDefaultInput()).result, null);
  });

  it('complete input yields result', () => {
    const v = validateTiradsInput(filled());
    assert.ok(v.result);
    assert.equal(v.result!.level, 'TR4');
  });
});

{
  const example = calculateTirads(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.totalPoints, WORKED_EXAMPLE.outputs.totalPoints);
  assert.equal(example.level, WORKED_EXAMPLE.outputs.level);
  assert.equal(example.levelLabel, WORKED_EXAMPLE.outputs.levelLabel);
  assert.equal(example.malignancyRisk, WORKED_EXAMPLE.outputs.malignancyRisk);
  assert.equal(example.recommendation, WORKED_EXAMPLE.outputs.recommendation);
}
