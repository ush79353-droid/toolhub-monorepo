import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGuineaPigAge, guineaPigYearsToHuman } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('guinea-pig-age', () => {
  it('Omni get_age piecewise', () => {
    assert.equal(guineaPigYearsToHuman(0), 0);
    assert.equal(guineaPigYearsToHuman(1), 14); // 1*6+8
    assert.equal(guineaPigYearsToHuman(2), 20); // 2*6+8
    assert.equal(guineaPigYearsToHuman(5), 29); // 5*3+14
    assert.equal(guineaPigYearsToHuman(20), 60); // 20*2+20
  });
});

{
  const example = calculateGuineaPigAge(WORKED_EXAMPLE.inputs);
  assert.equal(example.pigAgeYears, WORKED_EXAMPLE.outputs.pigAgeYears);
  assert.equal(example.humanAgeYears, WORKED_EXAMPLE.outputs.humanAgeYears);
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}
