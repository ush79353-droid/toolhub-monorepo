import { calculateEncounter } from './calculation';
import {
  CHALLENGE_RATINGS,
  CHARACTER_LEVELS,
  type ChallengeRating,
  type CharacterLevel,
  type EncounterFieldErrors,
  type EncounterInput,
  type EncounterResult,
} from './types';

function parseLevel(raw: string): CharacterLevel | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!(CHARACTER_LEVELS as readonly number[]).includes(n)) return null;
  return n as CharacterLevel;
}

function parseCr(raw: string): ChallengeRating | null {
  const t = raw.trim();
  if (!t) return null;
  if (!(CHALLENGE_RATINGS as readonly string[]).includes(t)) return null;
  return t as ChallengeRating;
}

function parseQty(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isInteger(n) || n < 1 || n > 100) return null;
  return n;
}

export function evaluateEncounter(input: EncounterInput): {
  errors: EncounterFieldErrors;
  result: EncounterResult | null;
} {
  const errors: EncounterFieldErrors = {};

  if (input.players.length < 1) {
    return {
      errors: { form: 'Add at least one player character.' },
      result: null,
    };
  }
  if (input.monsters.length < 1) {
    return {
      errors: { form: 'Add at least one monster group.' },
      result: null,
    };
  }

  const levels: CharacterLevel[] = [];
  input.players.forEach((p, i) => {
    const level = parseLevel(p.level);
    if (level == null) {
      errors[`player${i}`] = 'Select a character level (1–20).';
    } else {
      levels.push(level);
    }
  });

  const monsters: { cr: ChallengeRating; quantity: number }[] = [];
  input.monsters.forEach((m, i) => {
    const cr = parseCr(m.cr);
    const qty = parseQty(m.quantity);
    if (cr == null) errors[`monster${i}Cr`] = 'Select a challenge rating.';
    if (qty == null) {
      errors[`monster${i}Qty`] = 'Enter a whole number of monsters ≥ 1.';
    }
    if (cr != null && qty != null) monsters.push({ cr, quantity: qty });
  });

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return { errors, result: calculateEncounter({ levels, monsters }) };
  } catch {
    return {
      errors: { form: 'Unable to calculate encounter difficulty.' },
      result: null,
    };
  }
}
