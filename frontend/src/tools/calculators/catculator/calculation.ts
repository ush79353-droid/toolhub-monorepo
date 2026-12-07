/**
 * Omni Catculator — playful Big-5-inspired cat personality quiz.
 * Each of 5 answers maps to one trait; percentages = count/5×100.
 * Primary type = highest count (tie-break: Dominant → Unpredictable → Shy → Extroverted → Agreeable).
 * Options/blurbs verified against https://www.omnicalculator.com/biology/catculator
 */

import {
  CATCULATOR_QUESTIONS,
  CAT_TRAITS,
  type CatTraitId,
} from './questions';
import type { CatculatorInput, CatculatorResult, CatculatorTraitScore } from './types';

const TRAIT_ORDER: readonly CatTraitId[] = CAT_TRAITS.map((t) => t.id);

export function isCatculatorComplete(input: CatculatorInput): boolean {
  return CATCULATOR_QUESTIONS.every((q) => input.answers[q.id] !== null);
}

export function calculateCatculator(input: CatculatorInput): CatculatorResult {
  if (!isCatculatorComplete(input)) {
    return {
      complete: false,
      primaryTraitId: null,
      headline: null,
      traitBullets: [],
      scores: TRAIT_ORDER.map((id) => {
        const profile = CAT_TRAITS.find((t) => t.id === id)!;
        return {
          traitId: id,
          label: profile.label,
          count: 0,
          percent: 0,
        };
      }),
    };
  }

  const counts: Record<CatTraitId, number> = {
    dominant: 0,
    unpredictable: 0,
    shy: 0,
    extroverted: 0,
    agreeable: 0,
  };

  for (const q of CATCULATOR_QUESTIONS) {
    const optId = input.answers[q.id];
    const opt = q.options.find((o) => o.id === optId);
    if (opt) counts[opt.traitId] += 1;
  }

  const scores: CatculatorTraitScore[] = TRAIT_ORDER.map((id) => {
    const profile = CAT_TRAITS.find((t) => t.id === id)!;
    const count = counts[id];
    return {
      traitId: id,
      label: profile.label,
      count,
      percent: (count / CATCULATOR_QUESTIONS.length) * 100,
    };
  });

  let primary = scores[0]!;
  for (const s of scores) {
    if (s.count > primary.count) primary = s;
  }
  const profile = CAT_TRAITS.find((t) => t.id === primary.traitId)!;

  return {
    complete: true,
    primaryTraitId: primary.traitId,
    headline: profile.headline,
    traitBullets: profile.traits,
    scores,
  };
}
