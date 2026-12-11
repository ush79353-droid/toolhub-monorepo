/**
 * Run: cd frontend && npx tsx src/tools/calculators/arterial-blood-ph/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateArterialBloodPh,
  hendersonHasselbalchPh,
  paco2ToMmHg,
} from './calculation';
import { createDefaultInput } from './types';
import { validateArterialBloodPhInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function check(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

{
  const ph = hendersonHasselbalchPh(24, 40);
  check(Math.abs(ph - 7.39) < 0.005, `fixture ${ph}`);

  const r = calculateArterialBloodPh({
    ...createDefaultInput(),
    bicarbonateText: '24',
    paco2Text: '40',
    paco2Unit: 'mmHg',
  });
  check(r.ph != null && Math.abs(r.ph - 7.39) < 0.005, 'wired');
  check(r.formattedPh === '7.39', `fmt ${r.formattedPh}`);
}

{
  const mmHg = paco2ToMmHg(5.333, 'kPa');
  const r = calculateArterialBloodPh({
    ...createDefaultInput(),
    bicarbonateText: '24',
    paco2Text: '5.333',
    paco2Unit: 'kPa',
  });
  check(r.ph != null && Math.abs(r.ph - hendersonHasselbalchPh(24, mmHg)) < 1e-12, 'kPa');
}

{
  const r = calculateArterialBloodPh({
    ...createDefaultInput(),
    bicarbonateText: '0',
    paco2Text: '40',
  });
  check(r.ph == null, 'reject zero hco3');
}

{
  const v = validateArterialBloodPhInput(createDefaultInput());
  check(v.result != null && v.result.ph == null, 'blank');
}

{
  const example = calculateArterialBloodPh(WORKED_EXAMPLE.inputs);
  assert.ok(example.ph != null);
  assert.ok(Math.abs(example.ph - WORKED_EXAMPLE.outputs.ph) < 1e-6);
  assert.equal(example.formattedPh, WORKED_EXAMPLE.outputs.formattedPh);
}

console.log('arterial-blood-ph calculation.test.ts: ok');
