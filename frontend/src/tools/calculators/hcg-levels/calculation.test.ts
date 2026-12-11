/**
 * Run: npx tsx src/tools/calculators/hcg-levels/calculation.test.ts
 */
import { calculateHcgLevels } from './calculation';
import { validateHcgLevelsInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

function nearly(a: number, b: number, eps = 0.02): boolean {
  return Math.abs(a - b) <= eps;
}

const r = calculateHcgLevels(100, 200, 2, 'days')!;
assert(nearly(r.difference, 100), 'diff +100');
assert(nearly(r.percentageChange, 100), '% +100');
assert(r.doublingTimeDays != null && nearly(r.doublingTimeDays, 2), 'DT 2d');
assert(
  r.oneDayIncreasePct != null && nearly(r.oneDayIncreasePct, 41.42),
  '1d +41.42%'
);
assert(
  r.twoDayIncreasePct != null && nearly(r.twoDayIncreasePct, 100),
  '2d +100%'
);

const fall = calculateHcgLevels(200, 100, 2, 'days')!;
assert(fall.trend === 'falling', 'falling');
assert(fall.doublingTimeDays === null, 'no DT when falling');

const blank = validateHcgLevelsInput({
  firstLevel: '',
  secondLevel: '',
  elapsedValue: '',
  elapsedUnit: 'days',
  doublingTimeUnit: 'days',
});
assert(!blank.isValid && blank.result === null, 'blank');

{
  const example = calculateHcgLevels(
    WORKED_EXAMPLE.inputs.first,
    WORKED_EXAMPLE.inputs.second,
    WORKED_EXAMPLE.inputs.elapsedDays,
    WORKED_EXAMPLE.inputs.doublingTimeUnit,
  )!;
  assert(example.difference === WORKED_EXAMPLE.outputs.difference, 'worked diff');
  assert(
    example.percentageChange === WORKED_EXAMPLE.outputs.percentageChange,
    'worked %',
  );
  assert(
    example.doublingTimeDays === WORKED_EXAMPLE.outputs.doublingTimeDays,
    'worked DT days',
  );
  assert(
    example.doublingTimeDisplay === WORKED_EXAMPLE.outputs.doublingTimeDisplay,
    'worked DT display',
  );
  assert(
    Math.abs(
      (example.oneDayIncreasePct ?? NaN) - WORKED_EXAMPLE.outputs.oneDayIncreasePct,
    ) < 1e-6,
    'worked 1d pct',
  );
  assert(
    example.twoDayIncreasePct === WORKED_EXAMPLE.outputs.twoDayIncreasePct,
    'worked 2d pct',
  );
  assert(
    example.formattedDifference === WORKED_EXAMPLE.outputs.formattedDifference,
    'worked fmt diff',
  );
  assert(
    example.formattedPercentageChange ===
      WORKED_EXAMPLE.outputs.formattedPercentageChange,
    'worked fmt %',
  );
  assert(
    example.formattedDoublingTime === WORKED_EXAMPLE.outputs.formattedDoublingTime,
    'worked fmt DT',
  );
  assert(
    example.formattedOneDayIncrease ===
      WORKED_EXAMPLE.outputs.formattedOneDayIncrease,
    'worked fmt 1d',
  );
  assert(
    example.formattedTwoDayIncrease ===
      WORKED_EXAMPLE.outputs.formattedTwoDayIncrease,
    'worked fmt 2d',
  );
  assert(example.trend === WORKED_EXAMPLE.outputs.trend, 'worked trend');
}

console.log('hcg-levels calculation.test.ts: ok');
