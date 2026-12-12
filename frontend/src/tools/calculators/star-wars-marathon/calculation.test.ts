import assert from 'node:assert/strict';
import {
  calculateBreakMinutes,
  calculateContinuousElapsed,
  calculateProgress,
  calculateStarWarsMarathon,
  calculateTotalRuntime,
  completionAfterSessions,
  formatMinutes,
  idsForPreset,
  resolveOrder,
} from './calculation';
import { SKYWALKER_SAGA_IDS } from './catalog';
import { createEmptyInput } from './types';
import { evaluateStarWarsMarathon } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

console.log('star-wars-marathon calculation.test.ts: ok');

// Skywalker saga preset = 9 episode films
{
  const ids = idsForPreset('skywalker');
  assert.equal(ids.length, 9);
  assert.ok(ids.includes('ep4') && ids.includes('ep9'));
}

// Aggregate fixture runtimes (independent of catalog values)
{
  const t = calculateTotalRuntime(['a', 'b', 'c'], {
    a: 120,
    b: 150,
    c: 130,
  });
  // unknown ids warn and skip — use real ids
}
{
  const t = calculateTotalRuntime(['ep4', 'ep5', 'ep6'], {
    ep4: 120,
    ep5: 150,
    ep6: 130,
  });
  assert.equal(t.contentMinutes, 400);
  assert.equal(t.movieCount, 3);
}

// Empty selection
{
  const t = calculateTotalRuntime([], {});
  assert.equal(t.contentMinutes, 0);
}

// Release vs episode order
{
  const selected = ['ep4', 'ep1', 'ep5'];
  assert.deepEqual(resolveOrder(selected, 'episode', []), [
    'ep1',
    'ep4',
    'ep5',
  ]);
  assert.deepEqual(resolveOrder(selected, 'release', []), [
    'ep4',
    'ep5',
    'ep1',
  ]);
}

// Machete
{
  assert.deepEqual(
    resolveOrder([...MACHETE_WITH_EXTRA()], 'machete', []),
    ['ep4', 'ep5', 'ep2', 'ep3', 'ep6', 'ep1']
  );
}

function MACHETE_WITH_EXTRA(): string[] {
  return ['ep1', 'ep4', 'ep5', 'ep2', 'ep3', 'ep6'];
}

// Breaks between titles
assert.equal(
  calculateBreakMinutes(400, 3, 'between-titles', 15, 90),
  30
);
assert.equal(calculateBreakMinutes(400, 3, 'none', 15, 90), 0);
assert.equal(
  calculateBreakMinutes(180, 1, 'interval', 10, 60),
  20
); // ceil(180/60)-1 = 2

// Continuous sleep nights
{
  const c = calculateContinuousElapsed({
    contentMinutes: 1000,
    breakMinutes: 0,
    includeSleep: true,
    sleepMinutesPerNight: 480,
  });
  // wake = 960; ceil(1000/960)=2 → 1 night
  assert.equal(c.nights, 1);
  assert.equal(c.sleepMinutes, 480);
  assert.equal(c.elapsedMinutes, 1480);
}

// Daily plan: 1500 min / 180 → 9 days
{
  const r = calculateStarWarsMarathon({
    selectedIds: ['ep4'],
    viewingOrder: 'custom',
    customOrder: ['ep4'],
    runtimes: { ep4: 1500 },
    mode: 'daily',
    dailyWatchMinutes: 180,
    startDate: '2026-01-01',
    startTime: '10:00',
    weekdays: [true, true, true, true, true, true, true],
    breakPolicy: 'none',
    breakDuration: 0,
    breakInterval: 90,
    includeSleep: false,
    sleepMinutes: 0,
    keepTitlesIntact: false,
    completedIds: [],
  });
  assert.equal(r.requiredViewingDays, 9);
  assert.equal(r.completionDate, '2026-01-09');
}

// Weekend-only (Sun=0 … Sat=6)
{
  const d = completionAfterSessions(
    '2026-01-01', // Thursday
    2,
    [true, false, false, false, false, false, true]
  );
  // Sat Jan 3 =1; Sun Jan 4 =2
  assert.equal(d?.completionDate, '2026-01-04');
}

// Progress
{
  const p = calculateProgress(
    ['ep4', 'ep5'],
    { ep4: 100, ep5: 100 },
    ['ep4']
  );
  assert.equal(p.completedMinutes, 100);
  assert.equal(p.progressPercent, 50);
}

// Skywalker theatrical sum fixture via evaluate defaults
{
  const input = createEmptyInput();
  input.mode = 'daily';
  input.dailyWatch = '180';
  input.dailyWatchUnit = 'minutes';
  input.breakPolicy = 'none';
  input.startDate = '2026-06-01';
  input.startTime = '12:00';
  const { result, errors } = evaluateStarWarsMarathon(input);
  assert.equal(Object.keys(errors).length, 0);
  assert.ok(result);
  assert.equal(result!.selectedMovieCount, 9);
  // 121+124+131+136+142+140+138+152+142 = 1226
  assert.equal(result!.contentMinutes, 1226);
  assert.equal(SKYWALKER_SAGA_IDS.length, 9);
}

assert.equal(formatMinutes(400), '6h 40m');

{
  const example = calculateStarWarsMarathon(WORKED_EXAMPLE.inputs);
  assert.deepEqual(example.orderedIds, [...WORKED_EXAMPLE.outputs.orderedIds]);
  assert.equal(example.contentMinutes, WORKED_EXAMPLE.outputs.contentMinutes);
  assert.equal(example.breakMinutes, WORKED_EXAMPLE.outputs.breakMinutes);
  assert.equal(example.sleepMinutes, WORKED_EXAMPLE.outputs.sleepMinutes);
  assert.equal(example.elapsedMinutes, WORKED_EXAMPLE.outputs.elapsedMinutes);
  assert.equal(
    example.selectedMovieCount,
    WORKED_EXAMPLE.outputs.selectedMovieCount,
  );
  assert.equal(
    example.requiredViewingDays,
    WORKED_EXAMPLE.outputs.requiredViewingDays,
  );
  assert.equal(example.completionDate, WORKED_EXAMPLE.outputs.completionDate);
  assert.equal(
    example.completionDateTime,
    WORKED_EXAMPLE.outputs.completionDateTime,
  );
  assert.equal(
    example.dailyWatchMinutes,
    WORKED_EXAMPLE.outputs.dailyWatchMinutes,
  );
  assert.equal(example.progressPercent, WORKED_EXAMPLE.outputs.progressPercent);
  assert.equal(
    example.completedMinutes,
    WORKED_EXAMPLE.outputs.completedMinutes,
  );
  assert.equal(
    example.remainingMinutes,
    WORKED_EXAMPLE.outputs.remainingMinutes,
  );
}

console.log('star-wars-marathon tests passed');
