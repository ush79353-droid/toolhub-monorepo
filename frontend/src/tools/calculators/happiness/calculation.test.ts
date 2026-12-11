import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateHappiness,
  formatShsMean,
  meanShsScore,
  reverseShsItem4,
  shsContributingScores,
} from './calculation';
import { validateHappinessInput } from './validation';
import { createDefaultInput, type ShsInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const allSevens: ShsInput = {
  generalHappy: 7,
  comparedToPeers: 7,
  happyCharacterization: 7,
  unhappyCharacterization: 7,
};

const maxHappiness: ShsInput = {
  generalHappy: 7,
  comparedToPeers: 7,
  happyCharacterization: 7,
  unhappyCharacterization: 1,
};

describe('Subjective Happiness Scale (SHS) scoring', () => {
  it('reverse item 4: 1↔7, 2↔6, 3↔5, 4 unchanged', () => {
    assert.equal(reverseShsItem4(1), 7);
    assert.equal(reverseShsItem4(7), 1);
    assert.equal(reverseShsItem4(2), 6);
    assert.equal(reverseShsItem4(6), 2);
    assert.equal(reverseShsItem4(3), 5);
    assert.equal(reverseShsItem4(5), 3);
    assert.equal(reverseShsItem4(4), 4);
  });

  it('mean is average of items 1–3 plus reverse-scored item 4', () => {
    const input: ShsInput = {
      generalHappy: 5,
      comparedToPeers: 4,
      happyCharacterization: 6,
      unhappyCharacterization: 2,
    };
    const contrib = shsContributingScores(input);
    assert.ok(contrib);
    assert.equal(contrib!.item4Adjusted, 6);
    assert.equal(meanShsScore(input), (5 + 4 + 6 + 6) / 4);
    assert.equal(meanShsScore(input), 5.25);
  });

  it('all 7s: item 4 reverses to 1 → mean 5.50', () => {
    assert.equal(meanShsScore(allSevens), 5.5);
    const result = calculateHappiness(allSevens);
    assert.ok(result);
    assert.equal(result!.mean, 5.5);
    assert.equal(result!.formattedMean, '5.50');
    assert.equal(result!.item4Adjusted, 1);
  });

  it('7,7,7,1 raw → item 4 reverses to 7 → maximum mean 7.0', () => {
    assert.equal(meanShsScore(maxHappiness), 7);
    const result = calculateHappiness(maxHappiness);
    assert.ok(result);
    assert.equal(result!.mean, 7);
    assert.equal(result!.formattedMean, '7.00');
    assert.equal(result!.item4Adjusted, 7);
  });

  it('minimum mean 1.0 when items 1–3 are 1 and item 4 is 7', () => {
    const input: ShsInput = {
      generalHappy: 1,
      comparedToPeers: 1,
      happyCharacterization: 1,
      unhappyCharacterization: 7,
    };
    assert.equal(meanShsScore(input), 1);
    assert.equal(calculateHappiness(input)!.formattedMean, '1.00');
  });

  it('worked example: 6,6,6,3 raw → mean 5.75', () => {
    const input: ShsInput = {
      generalHappy: 6,
      comparedToPeers: 6,
      happyCharacterization: 6,
      unhappyCharacterization: 3,
    };
    assert.equal(reverseShsItem4(3), 5);
    assert.equal(meanShsScore(input), 5.75);
    assert.equal(formatShsMean(5.75), '5.75');
  });

  it('incomplete input returns null result', () => {
    assert.equal(meanShsScore(createDefaultInput()), null);
    assert.equal(calculateHappiness(createDefaultInput()), null);
    const partial: ShsInput = {
      ...createDefaultInput(),
      generalHappy: 4,
    };
    assert.equal(calculateHappiness(partial), null);
  });

  it('validation requires all four items; default is empty', () => {
    const empty = validateHappinessInput(createDefaultInput());
    assert.equal(empty.result, null);
    assert.equal(empty.answeredCount, 0);
    assert.equal(empty.errors.form, undefined);

    const partial = validateHappinessInput({
      ...createDefaultInput(),
      generalHappy: 5,
      comparedToPeers: 5,
    });
    assert.equal(partial.result, null);
    assert.equal(partial.answeredCount, 2);
    assert.match(partial.errors.form ?? '', /all four/i);
  });

  it('validation succeeds when complete', () => {
    const ok = validateHappinessInput(maxHappiness);
    assert.equal(ok.isValid, true);
    assert.ok(ok.result);
    assert.equal(ok.result!.formattedMean, '7.00');
  });
});

{
  const example = calculateHappiness({
    generalHappy: WORKED_EXAMPLE.inputs.generalHappy,
    comparedToPeers: WORKED_EXAMPLE.inputs.comparedToPeers,
    happyCharacterization: WORKED_EXAMPLE.inputs.happyCharacterization,
    unhappyCharacterization: WORKED_EXAMPLE.inputs.unhappyCharacterization,
  });
  assert.ok(example);
  assert.equal(example.item4Adjusted, WORKED_EXAMPLE.outputs.item4Adjusted);
  assert.ok(Math.abs(example.mean - WORKED_EXAMPLE.outputs.mean) < 1e-6);
  assert.equal(example.formattedMean, WORKED_EXAMPLE.outputs.formattedMean);
}
