import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCatculator } from './calculation';
import { CATCULATOR_QUESTIONS } from './questions';
import { createDefaultInput } from './types';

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
