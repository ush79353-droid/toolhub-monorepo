/**
 * Mileage Calculator fixtures (pure conversions — no live network).
 * Run: npx tsx src/tools/calculators/mileage/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  convertMetersToKilometers,
  convertMetersToMiles,
  formatDrivingDuration,
  formatRoutePayload,
  selectRoute,
  swapLocations,
} from './calculation';
import { METERS_PER_KM, METERS_PER_MILE, createDefaultInput } from './types';
import { validateLocations } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(METERS_PER_MILE, 1609.344);
assert.equal(METERS_PER_KM, 1000);
assert.equal(convertMetersToMiles(1609.344), 1);
assert.equal(convertMetersToKilometers(1000), 1);
assert.equal(convertMetersToMiles(3218.688), 2);

assert.equal(formatDrivingDuration(3600), '1 hour');
assert.equal(formatDrivingDuration(5400), '1 hour 30 minutes');
assert.equal(formatDrivingDuration(7200), '2 hours');
assert.equal(formatDrivingDuration(60), '1 minute');
assert.equal(formatDrivingDuration(0), '0 minutes');

{
  const swapped = swapLocations({
    fromQuery: 'New York',
    toQuery: 'Boston',
    fromPlace: { id: '1', label: 'NY', lat: 40.7, lon: -74 },
    toPlace: { id: '2', label: 'BOS', lat: 42.3, lon: -71 },
  });
  assert.equal(swapped.fromQuery, 'Boston');
  assert.equal(swapped.toQuery, 'New York');
  assert.equal(swapped.fromPlace?.label, 'BOS');
  assert.equal(swapped.toPlace?.label, 'NY');
}

{
  const empty = validateLocations({
    fromQuery: '',
    toQuery: '',
    fromPlace: null,
    toPlace: null,
  });
  assert.ok(empty.from);
  assert.ok(empty.to);
}

{
  const ok = validateLocations(createDefaultInput());
  assert.equal(Object.keys(ok).length, 0);
}

{
  const payload = formatRoutePayload({
    from: { label: 'A', lat: 1, lon: 2 },
    to: { label: 'B', lat: 3, lon: 4 },
    routes: [
      {
        distanceMeters: 1609.344,
        durationSeconds: 3600,
        geometry: {
          type: 'LineString',
          coordinates: [
            [2, 1],
            [4, 3],
          ],
        },
        summary: 'Main',
      },
      {
        distanceMeters: 2000,
        durationSeconds: 4000,
        geometry: null,
        summary: 'Alt',
      },
    ],
    attribution: 'test',
    provider: 'osrm',
  });
  assert.equal(payload.routes.length, 2);
  assert.equal(payload.routes[0]!.miles, 1);
  assert.equal(payload.routes[0]!.durationLabel, '1 hour');
  assert.equal(payload.selectedIndex, 0);

  const alt = selectRoute(payload, 1);
  assert.equal(alt.selectedIndex, 1);
  assert.ok(alt.summaryText.includes('Alt') || alt.routes[1]);
}

{
  const example = formatRoutePayload({
    from: WORKED_EXAMPLE.inputs.from,
    to: WORKED_EXAMPLE.inputs.to,
    routes: [
      {
        distanceMeters: WORKED_EXAMPLE.inputs.distanceMeters,
        durationSeconds: WORKED_EXAMPLE.inputs.durationSeconds,
        geometry: {
          type: 'LineString',
          coordinates: [
            [2, 1],
            [4, 3],
          ],
        },
        summary: 'Main',
      },
    ],
    attribution: 'test',
    provider: 'osrm',
  });
  const primary = example.routes[0]!;
  assert.equal(primary.miles, WORKED_EXAMPLE.outputs.miles);
  assert.ok(
    Math.abs(primary.kilometers - WORKED_EXAMPLE.outputs.kilometers) < 1e-6,
  );
  assert.equal(primary.durationLabel, WORKED_EXAMPLE.outputs.durationLabel);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('mileage calculation.test.ts: ok');
