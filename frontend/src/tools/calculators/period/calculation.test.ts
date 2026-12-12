/**
 * Period Calculator — assert-based engine check.
 * Run: npx tsx src/tools/calculators/period/calculation.test.ts
 */
import {
  bleedingEndIso,
  calculatePeriodForecast,
  cycleStartIso,
  fertileWindowForCycle,
  formatResultSummary,
  ovulationIso,
} from './calculation';
import { validatePeriodInput } from './validation';
import { createExampleInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

assert(cycleStartIso('2026-01-01', 28, 0) === '2026-01-01', 'k0');
assert(cycleStartIso('2026-01-01', 28, 1) === '2026-01-29', 'k1');
assert(bleedingEndIso('2026-01-01', 6) === '2026-01-06', '6-day inclusive');
assert(ovulationIso('2026-01-01', 28) === '2026-01-14', 'day-14 ovulation');

{
  const w = fertileWindowForCycle('2026-01-01', 28, 0);
  assert(w.fertileStartIso === '2026-01-09', 'fertile start');
  assert(w.fertileEndIso === '2026-01-14', 'fertile end = ovulation');
}

{
  const r = calculatePeriodForecast('2026-01-01', 28, 6);
  assert(r.nextPeriods.length === 3, '3 next periods');
  assert(r.nextPeriods[0]!.startIso === '2026-01-29', 'next start');
  assert(r.nextPeriods[0]!.endIso === '2026-02-03', 'next end');
  assert(r.primaryOvulationIso === '2026-01-14', 'primary ov');
}

// Month/year boundary
assert(cycleStartIso('2026-12-20', 28, 1) === '2027-01-17', 'year boundary');

{
  const v = validatePeriodInput(createExampleInput());
  assert(v.isValid && v.result, 'example ok');
}

{
  const v = validatePeriodInput({
    cycleDays: '21',
    periodDays: '21',
    lastPeriodIso: '2026-01-01',
  });
  assert(!v.isValid && v.errors.periodDays, 'period < cycle');
}

{
  const v = validatePeriodInput({
    ...createExampleInput(),
    lastPeriodIso: '',
  });
  assert(!v.isValid && !v.result, 'blank LMP');
}

{
  const input = createExampleInput();
  const v = validatePeriodInput(input);
  const summary = formatResultSummary(
    'Period Calculator',
    input,
    v.result!,
    'https://example.com/tools/period',
  );
  assert(
    summary.startsWith('Period Calculator | Omega Calculators'),
    'summary header',
  );
  assert(formatResultSummary('Period Calculator', input, null) === '', 'null result');
}

{
  const example = calculatePeriodForecast(
    WORKED_EXAMPLE.inputs.lastPeriodIso,
    WORKED_EXAMPLE.inputs.cycleDays,
    WORKED_EXAMPLE.inputs.periodDays,
  );
  assert(example.nextPeriods[0]!.startIso === WORKED_EXAMPLE.outputs.nextPeriodStartIso, 'WE next start');
  assert(example.nextPeriods[0]!.endIso === WORKED_EXAMPLE.outputs.nextPeriodEndIso, 'WE next end');
  assert(example.primaryOvulationIso === WORKED_EXAMPLE.outputs.primaryOvulationIso, 'WE ov');
  assert(example.primaryFertileStartIso === WORKED_EXAMPLE.outputs.primaryFertileStartIso, 'WE fert start');
  assert(example.primaryFertileEndIso === WORKED_EXAMPLE.outputs.primaryFertileEndIso, 'WE fert end');
  assert(
    example.formattedPrimaryOvulation === WORKED_EXAMPLE.outputs.formattedPrimaryOvulation,
    'WE formatted ov',
  );
}

console.log('period calculation.test.ts: ok');
