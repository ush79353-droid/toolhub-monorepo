/**
 * Clomid Ovulation — assert-based engine check.
 * Run: npx tsx src/tools/calculators/clomid-ovulation/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateClomidOvulation,
  lastTreatmentDayIso,
  ovulationWindowFromLastDay,
} from './calculation';
import { createExampleInput } from './types';
import { validateClomidOvulationInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

// Inclusive 5-day course
check(lastTreatmentDayIso('2026-01-01', 5) === '2026-01-05', 'last day');
check(lastTreatmentDayIso('2026-01-01', 1) === '2026-01-01', 'one-day course');

{
  const w = ovulationWindowFromLastDay('2026-01-05');
  check(w.startIso === '2026-01-10', 'window start');
  check(w.endIso === '2026-01-15', 'window end');
}

// Year rollover
check(lastTreatmentDayIso('2026-12-30', 5) === '2027-01-03', 'year roll last');
{
  const w = ovulationWindowFromLastDay('2027-01-03');
  check(w.startIso === '2027-01-08', 'roll window start');
  check(w.endIso === '2027-01-13', 'roll window end');
}

{
  const v = validateClomidOvulationInput(createExampleInput());
  check(v.isValid && v.result, 'example valid');
  check(v.result!.formattedOvulationField.includes('01/10/2026'), 'fmt start');
  check(v.result!.formattedOvulationField.includes('01/15/2026'), 'fmt end');
  check(v.result!.lastTreatmentIso === '2026-01-05', 'last iso');
}

{
  const v = validateClomidOvulationInput({
    treatmentStart: '2026-01-01',
    durationDays: '',
  });
  check(!v.isValid && v.result == null, 'blank duration inactive');
}

{
  const v = validateClomidOvulationInput({
    treatmentStart: '2026-01-01',
    durationDays: '2.5',
  });
  check(!v.isValid && v.errors.durationDays, 'noninteger');
}

{
  const r = calculateClomidOvulation(
    { treatmentStart: '2026-01-01', durationDays: '5' },
    5
  );
  check(r.ovulationWindowStartIso === '2026-01-10', 'calc start');
  check(r.ovulationWindowEndIso === '2026-01-15', 'calc end');
}

{
  const result = calculateClomidOvulation(
    {
      treatmentStart: WORKED_EXAMPLE.inputs.treatmentStart,
      durationDays: String(WORKED_EXAMPLE.inputs.durationDays),
    },
    WORKED_EXAMPLE.inputs.durationDays,
  );
  assert.equal(result.treatmentStartIso, WORKED_EXAMPLE.outputs.treatmentStartIso);
  assert.equal(result.durationDays, WORKED_EXAMPLE.outputs.durationDays);
  assert.equal(result.lastTreatmentIso, WORKED_EXAMPLE.outputs.lastTreatmentIso);
  assert.equal(
    result.ovulationWindowStartIso,
    WORKED_EXAMPLE.outputs.ovulationWindowStartIso,
  );
  assert.equal(
    result.ovulationWindowEndIso,
    WORKED_EXAMPLE.outputs.ovulationWindowEndIso,
  );
  assert.equal(
    result.formattedOvulationField,
    WORKED_EXAMPLE.outputs.formattedOvulationField,
  );
  assert.equal(
    result.formattedLastTreatment,
    WORKED_EXAMPLE.outputs.formattedLastTreatment,
  );
  assert.equal(result.formattedWindow, WORKED_EXAMPLE.outputs.formattedWindow);
}

console.log('clomid-ovulation calculation.test.ts: ok');
