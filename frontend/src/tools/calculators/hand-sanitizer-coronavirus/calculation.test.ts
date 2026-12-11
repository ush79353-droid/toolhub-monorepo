import assert from 'node:assert/strict';
import {
  BOTTLE_ML,
  calculateHandSanitizer,
  usesPerPersonPerDay,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// Home + moderate → 2 uses/day
assert.equal(usesPerPersonPerDay('home', 'moderate'), 2);

// 1 person, 10 days, home, moderate → 1*10*2*3 = 60 mL; bottles ceil(60/59)=2
{
  const r = calculateHandSanitizer(
    { ...createDefaultInput(), daysRaw: '10' },
    { people: 1, days: 10, availableMl: null },
  );
  assert.equal(r.needMl, 60);
  assert.equal(r.bottlesNeeded, 2);
}

// Exact bottle boundary: need == bottle → 1 bottle
{
  const bottle = BOTTLE_ML['2oz'];
  const days = bottle / (1 * 2 * 3); // people1 home moderate
  const r = calculateHandSanitizer(
    { ...createDefaultInput(), bottleSize: '2oz' },
    { people: 1, days, availableMl: null },
  );
  assert.equal(r.bottlesNeeded, 1);
}

// Zero demand people=0
{
  const r = calculateHandSanitizer(createDefaultInput(), {
    people: 0,
    days: 10,
    availableMl: null,
  });
  assert.equal(r.zeroDemand, true);
  assert.equal(r.bottlesNeeded, 0);
}

// Duration invert
{
  const r = calculateHandSanitizer(
    { ...createDefaultInput(), mode: 'duration' },
    { people: 1, days: null, availableMl: 60 },
  );
  assert.equal(r.durationDays, 10);
}

{
  const r = calculateHandSanitizer(
    {
      ...createDefaultInput(),
      mode: WORKED_EXAMPLE.inputs.mode,
      outdoor: WORKED_EXAMPLE.inputs.outdoor,
      usage: WORKED_EXAMPLE.inputs.usage,
      bottleSize: WORKED_EXAMPLE.inputs.bottleSize,
    },
    {
      people: WORKED_EXAMPLE.inputs.people,
      days: WORKED_EXAMPLE.inputs.days,
      availableMl: null,
    },
  );
  assert.equal(r.usesPerPersonPerDay, WORKED_EXAMPLE.outputs.usesPerPersonPerDay);
  assert.equal(r.needMl, WORKED_EXAMPLE.outputs.needMl);
  assert.equal(r.bottlesNeeded, WORKED_EXAMPLE.outputs.bottlesNeeded);
}

console.log('hand-sanitizer-coronavirus calculation.test.ts: ok');
