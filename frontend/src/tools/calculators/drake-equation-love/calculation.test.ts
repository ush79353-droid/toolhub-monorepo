import assert from 'node:assert/strict';
import {
  buildFunnel,
  calculateDrakeLove,
  calculatePotentialPartners,
  encounterProbability,
  pctToFraction,
  roundN,
  scenarioDiff,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateDrakeLove } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Worked example → 600
{
  const n = calculatePotentialPartners({
    population: 1_000_000,
    ageFraction: 0.2,
    genderFraction: 0.5,
    availabilityFraction: 0.3,
    mutualInterestFraction: 0.2,
    lifestyleFraction: 0.5,
    valuesFraction: 0.4,
    additionalFraction: 0.5,
  });
  assert.equal(n, 600);
}

// Zero population / zero factor
assert.equal(
  calculatePotentialPartners({
    population: 0,
    ageFraction: 0.2,
    genderFraction: 0.5,
    availabilityFraction: 0.3,
    mutualInterestFraction: 0.2,
    lifestyleFraction: 0.5,
    valuesFraction: 0.4,
    additionalFraction: 0.5,
  }),
  0
);
assert.equal(
  calculatePotentialPartners({
    population: 1000,
    ageFraction: 0,
    genderFraction: 1,
    availabilityFraction: 1,
    mutualInterestFraction: 1,
    lifestyleFraction: 1,
    valuesFraction: 1,
    additionalFraction: 1,
  }),
  0
);

// All ones preserve population
assert.equal(
  calculatePotentialPartners({
    population: 42_000,
    ageFraction: 1,
    genderFraction: 1,
    availabilityFraction: 1,
    mutualInterestFraction: 1,
    lifestyleFraction: 1,
    valuesFraction: 1,
    additionalFraction: 1,
  }),
  42_000
);

assert.equal(pctToFraction(20), 0.2);

// Funnel stages
{
  const stages = buildFunnel({
    population: 1_000_000,
    age: 0.2,
    gender: 0.5,
    availability: 0.3,
    mutual: 0.2,
    lifestyle: 0.5,
    values: 0.4,
    additional: 0.5,
  });
  assert.equal(stages[0].remaining, 1_000_000);
  assert.equal(stages[1].remaining, 200_000);
  assert.equal(stages[2].remaining, 100_000);
  assert.equal(stages[3].remaining, 30_000);
  assert.equal(stages[4].remaining, 6_000);
  assert.equal(stages[5].remaining, 3_000);
  assert.equal(stages[6].remaining, 1_200);
  assert.equal(stages[7].remaining, 600);
}

// Encounter probability
assert.equal(encounterProbability(0, 0.1), 0);
assert.equal(encounterProbability(5, 0), 0);
assert.equal(encounterProbability(3, 1), 1);
assert.equal(
  roundN(encounterProbability(1, 0.2), 6),
  0.2
);
assert.ok(
  Math.abs(encounterProbability(10, 0.1) - (1 - Math.pow(0.9, 10))) < 1e-12
);

// Scenario diff
{
  const d = scenarioDiff(600, 900);
  assert.equal(d.absoluteDiff, 300);
  assert.equal(roundN(d.percentDiff!, 2), 50);
  assert.equal(scenarioDiff(0, 10).percentDiff, null);
}

// Full calculate + evaluate example
{
  const r = calculateDrakeLove({
    population: 1_000_000,
    ageFraction: 0.2,
    genderFraction: 0.5,
    availabilityFraction: 0.3,
    mutualInterestFraction: 0.2,
    lifestyleFraction: 0.5,
    valuesFraction: 0.4,
    additionalFraction: 0.5,
    encounter: { encounters: 50, q: 0.0006 },
    scenarioB: null,
  });
  assert.equal(r.estimatedPartners, 600);
  assert.equal(roundN(r.compatiblePctOfPopulation, 4), 0.06);
  assert.ok(r.encounter);
  assert.ok(r.encounter!.probability > 0);
}

{
  const { result, errors } = evaluateDrakeLove(createEmptyInput());
  assert.equal(errors.population, undefined);
  assert.ok(result);
  assert.equal(result!.estimatedPartners, 600);
}

// Validation rejects
{
  const input = createEmptyInput();
  input.population = '-1';
  assert.equal(evaluateDrakeLove(input).result, null);
}
{
  const input = createEmptyInput();
  input.yourAge = '16';
  assert.ok(evaluateDrakeLove(input).errors.yourAge);
}
{
  const input = createEmptyInput();
  input.partnerAgeMin = '30';
  input.partnerAgeMax = '25';
  assert.ok(evaluateDrakeLove(input).errors.partnerAgeMax);
}
{
  const input = createEmptyInput();
  input.availabilityPct = '150';
  assert.ok(evaluateDrakeLove(input).errors.availabilityPct);
}
{
  const input = createEmptyInput();
  input.genderPrefs = [];
  assert.ok(evaluateDrakeLove(input).errors.genderPrefs);
}

{
  const n = calculatePotentialPartners({
    population: WORKED_EXAMPLE.inputs.population,
    ageFraction: WORKED_EXAMPLE.inputs.ageFraction,
    genderFraction: WORKED_EXAMPLE.inputs.genderFraction,
    availabilityFraction: WORKED_EXAMPLE.inputs.availabilityFraction,
    mutualInterestFraction: WORKED_EXAMPLE.inputs.mutualInterestFraction,
    lifestyleFraction: WORKED_EXAMPLE.inputs.lifestyleFraction,
    valuesFraction: WORKED_EXAMPLE.inputs.valuesFraction,
    additionalFraction: WORKED_EXAMPLE.inputs.additionalFraction,
  });
  assert.equal(n, WORKED_EXAMPLE.outputs.estimatedPartners);
  const r = calculateDrakeLove({
    ...WORKED_EXAMPLE.inputs,
    encounter: null,
    scenarioB: null,
  });
  assert.ok(
    Math.abs(
      r.compatiblePctOfPopulation -
        WORKED_EXAMPLE.outputs.compatiblePctOfPopulation
    ) < 1e-6
  );
}

console.log('drake-equation-love calculation.test.ts: ok');
