import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFrailtyIndex,
  computeFrailtyIndex,
  countFromQuestionnaire,
  exampleFiveOfForty,
  formatFrailtyIndex,
  formatFrailtyPercent,
  mergeInputCounts,
  SAMPLE_QUESTIONNAIRE_SIZE,
} from './calculation';
import {
  createDefaultInput,
  createEmptyQuestionnaire,
  FRAILTY_DEFICIT_ITEMS,
} from './types';
import { validateFrailtyIndexInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Frailty index formula', () => {
  it('5/40 fixture → 0.125 and 12.5%', () => {
    const fx = exampleFiveOfForty();
    assert.equal(fx.fi, 0.125);
    const result = calculateFrailtyIndex(fx.present, fx.measured);
    assert.ok(result);
    assert.equal(result!.frailtyIndex, 0.125);
    assert.equal(result!.formattedFrailtyIndex, '0.125');
    assert.equal(result!.formattedPercent, '12.5%');
  });

  it('boundaries: 0/n and n/n', () => {
    assert.equal(computeFrailtyIndex(0, 40), 0);
    assert.equal(computeFrailtyIndex(40, 40), 1);
    assert.equal(formatFrailtyPercent(1), '100%');
    assert.equal(formatFrailtyIndex(0), '0');
  });

  it('rejects invalid ratios', () => {
    assert.equal(computeFrailtyIndex(5, 0), null);
    assert.equal(computeFrailtyIndex(41, 40), null);
    assert.equal(computeFrailtyIndex(-1, 40), null);
  });

  it('sample questionnaire has 40 deficits', () => {
    assert.equal(SAMPLE_QUESTIONNAIRE_SIZE, 40);
  });
});

describe('Questionnaire counting', () => {
  it('counts present yes answers among answered items', () => {
    const q = createEmptyQuestionnaire();
    q.eyesight = 'yes';
    q.hearing = 'no';
    q.helpToEat = 'yes';
    const { present, measured } = countFromQuestionnaire(q);
    assert.equal(present, 2);
    assert.equal(measured, 3);
    assert.equal(computeFrailtyIndex(present, measured), 2 / 3);
  });
});

describe('Frailty validation', () => {
  it('blank manual input → no result', () => {
    const v = validateFrailtyIndexInput(createDefaultInput());
    assert.equal(v.result, null);
    assert.equal(v.errors.form, undefined);
  });

  it('manual 15/40 → 0.375', () => {
    const v = validateFrailtyIndexInput({
      ...createDefaultInput(),
      deficitsPresent: '15',
      deficitsMeasured: '40',
    });
    assert.ok(v.result);
    assert.equal(v.result!.frailtyIndex, 0.375);
    assert.equal(v.result!.formattedFrailtyIndex, '0.375');
  });

  it('present greater than measured → error', () => {
    const v = validateFrailtyIndexInput({
      ...createDefaultInput(),
      deficitsPresent: '10',
      deficitsMeasured: '8',
    });
    assert.equal(v.result, null);
    assert.ok(v.errors.deficitsPresent);
  });

  it('questionnaire mode syncs counts', () => {
    const q = createEmptyQuestionnaire();
    FRAILTY_DEFICIT_ITEMS.forEach((item, i) => {
      q[item.key] = i < 5 ? 'yes' : 'no';
    });
    const v = validateFrailtyIndexInput({
      ...createDefaultInput(),
      showSampleQuestionnaire: true,
      questionnaire: q,
    });
    assert.ok(v.result);
    assert.equal(v.result!.deficitsPresent, 5);
    assert.equal(v.result!.deficitsMeasured, 40);
    assert.equal(v.result!.frailtyIndex, 0.125);
    assert.equal(v.input.deficitsPresent, '5');
    assert.equal(v.input.deficitsMeasured, '40');
  });

  it('mergeInputCounts uses questionnaire when enabled', () => {
    const input = {
      ...createDefaultInput(),
      showSampleQuestionnaire: true,
      deficitsPresent: '99',
      deficitsMeasured: '99',
      questionnaire: {
        ...createEmptyQuestionnaire(),
        cough: 'yes' as const,
        tired: 'no' as const,
      },
    };
    const merged = mergeInputCounts(input);
    assert.equal(merged.present, 1);
    assert.equal(merged.measured, 2);
  });
});

describe('worked example', () => {
  it('locks WORKED_EXAMPLE to the engine', () => {
    const example = calculateFrailtyIndex(
      WORKED_EXAMPLE.inputs.present,
      WORKED_EXAMPLE.inputs.measured,
    );
    assert.ok(example);
    assert.ok(
      Math.abs(example!.frailtyIndex - WORKED_EXAMPLE.outputs.frailtyIndex) <
        1e-6,
    );
    assert.equal(
      example!.formattedFrailtyIndex,
      WORKED_EXAMPLE.outputs.formattedFrailtyIndex,
    );
    assert.equal(
      example!.formattedPercent,
      WORKED_EXAMPLE.outputs.formattedPercent,
    );
    assert.equal(
      example!.deficitsPresent,
      WORKED_EXAMPLE.outputs.deficitsPresent,
    );
    assert.equal(
      example!.deficitsMeasured,
      WORKED_EXAMPLE.outputs.deficitsMeasured,
    );
  });
});
