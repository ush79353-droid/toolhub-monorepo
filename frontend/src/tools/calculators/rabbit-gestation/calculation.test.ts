import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateRabbitGestation } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rabbit gestation', () => {
  it('Tapeti conception 2024-01-01 → birth +42, palpate +12, nest birth-2', () => {
    const r = calculateRabbitGestation({
      rabbitTypeId: 'tapeti',
      conceptionDate: '2024-01-01',
      palpateDate: '',
      nestBoxDate: '',
      birthDate: '',
      lastEdited: 'conceptionDate',
    });
    assert.equal(r.gestationDays, 42);
    assert.equal(r.birthDateIso, '2024-02-12');
    assert.equal(r.palpateDateIso, '2024-01-13');
    assert.equal(r.nestBoxDateIso, '2024-02-10');
  });

  it('birth date reverses to conception', () => {
    const r = calculateRabbitGestation({
      rabbitTypeId: 'harlequin',
      conceptionDate: '',
      palpateDate: '',
      nestBoxDate: '',
      birthDate: '2024-02-01',
      lastEdited: 'birthDate',
    });
    assert.equal(r.gestationDays, 29);
    assert.equal(r.conceptionDateIso, '2024-01-03');
  });
});

const worked = calculateRabbitGestation({
  rabbitTypeId: WORKED_EXAMPLE.inputs.rabbitTypeId,
  conceptionDate: WORKED_EXAMPLE.inputs.conceptionDate,
  palpateDate: WORKED_EXAMPLE.inputs.palpateDate,
  nestBoxDate: WORKED_EXAMPLE.inputs.nestBoxDate,
  birthDate: WORKED_EXAMPLE.inputs.birthDate,
  lastEdited: WORKED_EXAMPLE.inputs.lastEdited,
});
assert.equal(worked.conceptionDateIso, WORKED_EXAMPLE.outputs.conceptionDateIso);
assert.equal(worked.palpateDateIso, WORKED_EXAMPLE.outputs.palpateDateIso);
assert.equal(worked.nestBoxDateIso, WORKED_EXAMPLE.outputs.nestBoxDateIso);
assert.equal(worked.birthDateIso, WORKED_EXAMPLE.outputs.birthDateIso);
assert.equal(worked.gestationDays, WORKED_EXAMPLE.outputs.gestationDays);
