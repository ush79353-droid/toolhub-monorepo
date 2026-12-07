import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_HUMAN_LIFESPAN,
  calculateBirdAge,
} from './calculation';

describe('bird-age', () => {
  it('1-year budgie → human ≈ 72.6/7', () => {
    const r = calculateBirdAge({
      species: 'parakeet',
      birdAgeYears: 1,
    });
    assert.ok(Math.abs(r.humanAgeYears - DEFAULT_HUMAN_LIFESPAN / 7) < 1e-9);
  });

  it('human → bird bidirectional for cockatiel', () => {
    const forward = calculateBirdAge({
      species: 'cockatiel',
      birdAgeYears: 5,
    });
    const back = calculateBirdAge({
      species: 'cockatiel',
      humanAgeYears: forward.humanAgeYears,
    });
    assert.ok(Math.abs(back.birdAgeYears - 5) < 1e-6);
  });
});
