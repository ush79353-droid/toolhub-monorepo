import assert from 'node:assert/strict';
import { calculateEventRiskCoronavirus } from './calculation';
import { validateEventRiskCoronavirusInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

// 100 at 2% → 2 expected
{
  const r = calculateEventRiskCoronavirus(
    {
      locationId: 'archival-2pct',
      eventSizeRaw: '100',
      customPrevalencePercentRaw: '',
    },
    { attendance: 100, customPrevalenceFraction: null },
  );
  assert.equal(r.status, 'ok');
  assert.equal(r.expectedInfected, 2);
  assert.equal(r.prevalenceFraction, 0.02);
}

// Zero attendance → 0 expected (not blank)
{
  const r = calculateEventRiskCoronavirus(
    {
      locationId: 'archival-2pct',
      eventSizeRaw: '0',
      customPrevalencePercentRaw: '',
    },
    { attendance: 0, customPrevalenceFraction: null },
  );
  assert.equal(r.status, 'ok');
  assert.equal(r.expectedInfected, 0);
}

// Select / no location → blank infected (distinct from zero)
{
  const v = validateEventRiskCoronavirusInput(createDefaultInput());
  assert.equal(v.errors.eventSizeRaw, undefined);
  assert.ok(v.result);
  assert.equal(v.result.status, 'blank');
  assert.equal(v.result.expectedInfected, null);
}

// Unavailable location dataset
{
  const v = validateEventRiskCoronavirusInput({
    locationId: 'live-feed-retired',
    eventSizeRaw: '100',
    customPrevalencePercentRaw: '',
  });
  assert.ok(v.result);
  assert.equal(v.result.status, 'unavailable');
  assert.equal(v.result.expectedInfected, null);
  assert.match(v.result.unavailableReason ?? '', /unavailable/i);
}

// Custom 2% × 100 → 2
{
  const v = validateEventRiskCoronavirusInput({
    locationId: 'custom',
    eventSizeRaw: '100',
    customPrevalencePercentRaw: '2',
  });
  assert.ok(v.result);
  assert.equal(v.result.expectedInfected, 2);
}

// Fractional expectation preserved (50 × 1% = 0.5)
{
  const r = calculateEventRiskCoronavirus(
    {
      locationId: 'archival-1pct',
      eventSizeRaw: '50',
      customPrevalencePercentRaw: '',
    },
    { attendance: 50, customPrevalenceFraction: null },
  );
  assert.equal(r.expectedInfected, 0.5);
}

{
  const example = calculateEventRiskCoronavirus(
    {
      locationId: WORKED_EXAMPLE.inputs.locationId,
      eventSizeRaw: String(WORKED_EXAMPLE.inputs.attendance),
      customPrevalencePercentRaw: '',
    },
    {
      attendance: WORKED_EXAMPLE.inputs.attendance,
      customPrevalenceFraction: null,
    },
  );
  assert.equal(example.status, WORKED_EXAMPLE.outputs.status);
  assert.equal(example.expectedInfected, WORKED_EXAMPLE.outputs.expectedInfected);
  assert.ok(
    Math.abs(example.prevalenceFraction! - WORKED_EXAMPLE.outputs.prevalenceFraction) < 1e-6,
  );
  assert.ok(
    Math.abs(example.prevalencePercent! - WORKED_EXAMPLE.outputs.prevalencePercent) < 1e-6,
  );
  assert.equal(example.attendance, WORKED_EXAMPLE.outputs.attendance);
  assert.equal(example.locationLabel, WORKED_EXAMPLE.outputs.locationLabel);
}

console.log('event-risk-coronavirus calculation.test.ts: ok');
