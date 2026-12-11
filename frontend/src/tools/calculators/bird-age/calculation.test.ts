import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  DEFAULT_HUMAN_LIFESPAN,
  calculateBirdAge,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('bird-age', () => {
  it('1-year budgie → human ≈ 72.6/7', () => {
    const r = calculateBirdAge({
      species: 'parakeet',
      birdAgeYears: 1,
    });
    assert.ok(Math.abs(r.humanAgeYears - DEFAULT_HUMAN_LIFESPAN / 7) < 1e-5);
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

{
  const example = calculateBirdAge({
    species: WORKED_EXAMPLE.inputs.species,
    birdAgeYears: WORKED_EXAMPLE.inputs.birdAgeYears,
  });
  assert.equal(example.birdAgeYears, WORKED_EXAMPLE.outputs.birdAgeYears);
  assert.ok(Math.abs(example.humanAgeYears - WORKED_EXAMPLE.outputs.humanAgeYears) < 1e-6);
  assert.equal(example.birdLifespanYears, WORKED_EXAMPLE.outputs.birdLifespanYears);
  assert.ok(Math.abs(example.humanLifespanYears - WORKED_EXAMPLE.outputs.humanLifespanYears) < 1e-6);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

