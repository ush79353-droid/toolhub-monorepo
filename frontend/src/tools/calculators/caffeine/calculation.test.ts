import { calculateCaffeine, drinkMg, maxRecommendedMg } from './calculation';
import { createDefaultInput, createExampleInput } from './types';
import { validateCaffeineInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

assert(drinkMg('filterCoffeeMug', 1) === 140, 'filter coffee');
assert(drinkMg('teaCup', 2) === 100, 'tea');
assert(drinkMg('colaCan', 0.5) === 20, 'fractional cola');

const ex = calculateCaffeine(createExampleInput());
assert(ex.totalMg === 280, `example ${ex.totalMg}`);
assert(ex.maxRecommendedMg === 400, 'adult max');
assert(!ex.overLimit, 'under limit');

assert(maxRecommendedMg('pregnant') === 200, 'pregnant');
assert(maxRecommendedMg('teenager') === 100, 'teen');
assert(maxRecommendedMg('child') === 0, 'child');

const switched = calculateCaffeine({
  ...createExampleInput(),
  population: 'teenager',
});
assert(switched.overLimit, '280 > 100');

const blank = validateCaffeineInput(createDefaultInput());
assert(blank.result?.totalMg === 0, 'blank first count → 0');

const neg = validateCaffeineInput({ ...createDefaultInput(), count2: -1 });
assert(neg.result === null, 'reject negative');

{
  const example = calculateCaffeine({
    drink1: WORKED_EXAMPLE.inputs.drink1,
    count1: WORKED_EXAMPLE.inputs.count1,
    drink2: WORKED_EXAMPLE.inputs.drink2,
    count2: WORKED_EXAMPLE.inputs.count2,
    drink3: WORKED_EXAMPLE.inputs.drink3,
    count3: WORKED_EXAMPLE.inputs.count3,
    population: WORKED_EXAMPLE.inputs.population,
  });
  assert(example.totalMg === WORKED_EXAMPLE.outputs.totalMg, 'worked totalMg');
  assert(
    example.maxRecommendedMg === WORKED_EXAMPLE.outputs.maxRecommendedMg,
    'worked max',
  );
  assert(
    example.formattedTotal === WORKED_EXAMPLE.outputs.formattedTotal,
    'worked formattedTotal',
  );
  assert(
    example.formattedMax === WORKED_EXAMPLE.outputs.formattedMax,
    'worked formattedMax',
  );
  assert(example.overLimit === WORKED_EXAMPLE.outputs.overLimit, 'worked overLimit');
}

console.log('caffeine calculation.test.ts: ok');
