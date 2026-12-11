import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCatculator } from './calculation';
import { CATCULATOR_QUESTIONS } from './questions';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('catculator', () => {
  it('incomplete until all five answered', () => {
    const r = calculateCatculator(createDefaultInput());
    assert.equal(r.complete, false);
  });

  it('all dominant options → Dominant cat 100%', () => {
    const answers = Object.fromEntries(
      CATCULATOR_QUESTIONS.map((q) => [q.id, q.options[0]!.id]),
    ) as ReturnType<typeof createDefaultInput>['answers'];
    const r = calculateCatculator({ answers });
    assert.equal(r.primaryTraitId, 'dominant');
    assert.equal(
      r.scores.find((s) => s.traitId === 'dominant')?.percent,
      100,
    );
  });

  it('all shy options → Shy cat', () => {
    const answers = Object.fromEntries(
      CATCULATOR_QUESTIONS.map((q) => [q.id, q.options[2]!.id]),
    ) as ReturnType<typeof createDefaultInput>['answers'];
    const r = calculateCatculator({ answers });
    assert.equal(r.primaryTraitId, 'shy');
    assert.match(r.headline ?? '', /shy cat/i);
  });
});

{
  const r = calculateCatculator(WORKED_EXAMPLE.inputs);
  assert.equal(r.complete, WORKED_EXAMPLE.outputs.complete);
  assert.equal(r.primaryTraitId, WORKED_EXAMPLE.outputs.primaryTraitId);
  assert.equal(r.headline, WORKED_EXAMPLE.outputs.headline);
  assert.equal(r.traitBullets.length, WORKED_EXAMPLE.outputs.traitBullets.length);
  for (let i = 0; i < WORKED_EXAMPLE.outputs.traitBullets.length; i++) {
    assert.equal(r.traitBullets[i], WORKED_EXAMPLE.outputs.traitBullets[i]);
  }
  assert.equal(r.scores.length, WORKED_EXAMPLE.outputs.scores.length);
  for (let i = 0; i < WORKED_EXAMPLE.outputs.scores.length; i++) {
    const actual = r.scores[i]!;
    const expected = WORKED_EXAMPLE.outputs.scores[i]!;
    assert.equal(actual.traitId, expected.traitId);
    assert.equal(actual.label, expected.label);
    assert.equal(actual.count, expected.count);
    assert.ok(Math.abs(actual.percent - expected.percent) < 1e-6);
  }
}
