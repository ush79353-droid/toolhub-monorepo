import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bandLabel,
  calculateBarthel,
  classifyBarthel,
  maximumIndependenceInput,
  sumBarthelPoints,
} from './calculation';
import { validateBarthelInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Barthel Index scoring', () => {
  it('maximum independence fixture sums to 100 (screenshot)', () => {
    const input = maximumIndependenceInput();
    assert.equal(sumBarthelPoints(input), 100);
    const result = calculateBarthel(input);
    assert.ok(result);
    assert.equal(result!.total, 100);
    assert.equal(result!.band, 'independent');
    assert.equal(result!.bandLabel, 'Independent');
  });

  it('all zeros → 0 totally dependent', () => {
    const input = {
      feeding: 0,
      bathing: 0,
      grooming: 0,
      dressing: 0,
      bowelControl: 0,
      bladderControl: 0,
      toiletUse: 0,
      transfers: 0,
      mobility: 0,
      stairs: 0,
    } as const;
    assert.equal(sumBarthelPoints(input), 0);
    assert.equal(classifyBarthel(0), 'totallyDependent');
    assert.equal(bandLabel('totallyDependent'), 'Totally dependent');
  });

  it('interpretation band boundaries', () => {
    assert.equal(classifyBarthel(100), 'independent');
    assert.equal(classifyBarthel(99), 'slightlyDependent');
    assert.equal(classifyBarthel(91), 'slightlyDependent');
    assert.equal(classifyBarthel(90), 'moderatelyDependent');
    assert.equal(classifyBarthel(61), 'moderatelyDependent');
    assert.equal(classifyBarthel(60), 'severelyDependent');
    assert.equal(classifyBarthel(21), 'severelyDependent');
    assert.equal(classifyBarthel(20), 'totallyDependent');
  });

  it('mixed partial dependence fixture → 55 severely dependent', () => {
    const result = calculateBarthel({
      feeding: 5,
      bathing: 5,
      grooming: 5,
      dressing: 5,
      bowelControl: 10,
      bladderControl: 5,
      toiletUse: 5,
      transfers: 5,
      mobility: 10,
      stairs: 0,
    });
    assert.ok(result);
    assert.equal(result!.total, 55);
    assert.equal(result!.band, 'severelyDependent');
    assert.equal(result!.itemScores.length, 10);
  });
});

describe('Barthel validation', () => {
  it('incomplete → no result', () => {
    const v = validateBarthelInput({
      ...createDefaultInput(),
      feeding: 10,
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.form);
    assert.equal(v.answeredCount, 1);
  });

  it('blank form → empty errors', () => {
    const v = validateBarthelInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.deepEqual(v.errors, {});
    assert.equal(v.answeredCount, 0);
  });
});

{
  const example = calculateBarthel({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(example.band, WORKED_EXAMPLE.outputs.band);
  assert.equal(example.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);
}
