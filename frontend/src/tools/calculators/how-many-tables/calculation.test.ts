/**
 * How Many Tables — assert self-check.
 * Run: npx tsx src/tools/calculators/how-many-tables/calculation.test.ts
 */

import {
  calculateAdditionalTablesNeeded,
  calculateChairRentalCost,
  calculateHowManyTables,
  calculateMixedTableCapacity,
  calculateOccupancyPercentage,
  calculateRectangularTableSeats,
  calculateRequiredRectangularLength,
  calculateRequiredRoundDiameter,
  calculateRoundTableSeats,
  calculateTableRentalCost,
  calculateTablesNeeded,
  calculateUnusedSeats,
  convertToCm,
  roundCm,
} from './calculation';
import { createBlankInput, createEmptyInput, createTableGroup } from './types';
import {
  evaluateHowManyTables,
  validateTableInputs,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 1 — Rectangular
{
  const r = calculateRectangularTableSeats({
    lengthCm: 240,
    widthCm: 90,
    spacePerPersonCm: 60,
    accessibleLongSides: 2,
    seatsPerEnd: 0,
    accessibleEnds: 0,
  });
  assert(r.total === 8 && r.seatsPerLongSide === 4, `T1 ${r.total}`);
}

// Test 2 — With end seats
{
  const r = calculateRectangularTableSeats({
    lengthCm: 240,
    widthCm: 90,
    spacePerPersonCm: 60,
    accessibleLongSides: 2,
    seatsPerEnd: 1,
    accessibleEnds: 2,
  });
  assert(r.total === 10, `T2 ${r.total}`);
}

// Test 3 — Round
assert(calculateRoundTableSeats(180, 60) === 9, 'T3');

// Test 4 — Tables needed
assert(calculateTablesNeeded(100, 8) === 13, 'T4');

// Test 5 — Unused seats
assert(calculateUnusedSeats(13 * 8, 100) === 4, 'T5');

// Test 6 — Occupancy
assert(approx(calculateOccupancyPercentage(80, 100), 80), 'T6');

// Test 7 — Required round diameter
assert(
  approx(calculateRequiredRoundDiameter(8, 60), 152.788745, 1e-4),
  `T7 ${calculateRequiredRoundDiameter(8, 60)}`
);

// Test 8 — Required rectangular length
assert(
  approx(
    calculateRequiredRectangularLength({
      requiredSeats: 8,
      spacePerPersonCm: 60,
      accessibleLongSides: 2,
      seatsPerEnd: 0,
      accessibleEnds: 0,
    }),
    240
  ),
  'T8'
);

// Test 9 — Mixed
{
  const m = calculateMixedTableCapacity([
    { quantity: 5, seatsPerTable: 8 },
    { quantity: 4, seatsPerTable: 10 },
  ]);
  assert(m.totalSeats === 80 && m.totalTables === 9, 'T9');
}

// Test 10 — Additional tables
assert(calculateAdditionalTablesNeeded(13, 8) === 5, 'T10');

// Test 11 — Table rental
assert(approx(calculateTableRentalCost(10, 20), 200), 'T11');

// Test 12 — Chair rental
assert(approx(calculateChairRentalCost(80, 3), 240), 'T12');

// Test 13 — Area conversion 6 ft → cm
assert(approx(convertToCm(6, 'ft'), 182.88), 'T13');

// Test 14 — Zero guests
assert(calculateTablesNeeded(0, 8) === 0, 'T14');

// Test 15 — Invalid space
{
  const e = validateTableInputs({
    ...createEmptyInput(),
    comfort: 'custom',
    spacePerPerson: '0',
  });
  assert(!e.ok && !!e.errors.spacePerPerson, 'T15');
}

// Test 16 — Negative length
{
  const e = validateTableInputs({
    ...createEmptyInput(),
    length: '-100',
  });
  assert(!e.ok && !!e.errors.length, 'T16');
}

// Test 17 — Missing diameter
{
  const e = validateTableInputs({
    ...createEmptyInput(),
    shape: 'round',
    diameter: '',
  });
  assert(!e.ok && !!e.errors.diameter, 'T17');
}

// Test 18 — Insufficient capacity
{
  const input = createEmptyInput();
  input.mode = 'mixed-tables';
  input.guests = '100';
  input.tableGroups = [
    createTableGroup({ quantity: '10', seatsPerTable: '8', label: 'A' }),
  ];
  const { result } = evaluateHowManyTables(input);
  assert(
    result != null && result.breakdown.additionalSeatsNeeded === 20,
    `T18 ${result?.breakdown.additionalSeatsNeeded}`
  );
}

// Test 19 — Reset / blank invalid; empty defaults evaluate
{
  const blank = validateTableInputs(createBlankInput());
  assert(!blank.ok, 'T19 blank');
  const { result } = evaluateHowManyTables(createEmptyInput());
  assert(result != null && result.breakdown.seatsPerTable === 8, 'T19 default');
}

// Tables-needed fixture
{
  const input = createEmptyInput();
  input.mode = 'tables-needed';
  input.guests = '100';
  input.shape = 'rectangular';
  input.length = '240';
  input.sideConfig = 'long-only';
  const { result } = evaluateHowManyTables(input);
  assert(
    result != null &&
      result.breakdown.tablesNeeded === 13 &&
      result.breakdown.emptySeats === 4,
    `tables-needed ${JSON.stringify(result?.breakdown)}`
  );
}

// Round diameter display rounding
assert(approx(roundCm(152.788745), 152.79), 'roundCm');

// WORKED_EXAMPLE lock
{
  const input = createEmptyInput();
  input.mode = WORKED_EXAMPLE.inputs.mode;
  input.shape = WORKED_EXAMPLE.inputs.shape;
  input.length = WORKED_EXAMPLE.inputs.length;
  input.lengthUnit = WORKED_EXAMPLE.inputs.lengthUnit;
  input.width = WORKED_EXAMPLE.inputs.width;
  input.widthUnit = WORKED_EXAMPLE.inputs.widthUnit;
  input.comfort = WORKED_EXAMPLE.inputs.comfort;
  input.sideConfig = WORKED_EXAMPLE.inputs.sideConfig;
  input.guests = WORKED_EXAMPLE.inputs.guests;
  const r = calculateHowManyTables(input);
  assert(
    r.breakdown.seatsPerTable === WORKED_EXAMPLE.outputs.seatsPerTable,
    'WE seatsPerTable',
  );
  assert(
    r.breakdown.tablesNeeded === WORKED_EXAMPLE.outputs.tablesNeeded,
    'WE tablesNeeded',
  );
  assert(
    r.breakdown.totalSeats === WORKED_EXAMPLE.outputs.totalSeats,
    'WE totalSeats',
  );
  assert(
    r.breakdown.emptySeats === WORKED_EXAMPLE.outputs.emptySeats,
    'WE emptySeats',
  );
  assert(r.breakdown.guests === WORKED_EXAMPLE.outputs.guests, 'WE guests');
  assert(
    Math.abs(
      r.breakdown.occupancyPercent - WORKED_EXAMPLE.outputs.occupancyPercent,
    ) < 1e-6,
    'WE occupancyPercent',
  );
  assert(r.explanation === WORKED_EXAMPLE.outputs.explanation, 'WE explanation');
}

console.log('how-many-tables calculation.test.ts: ok');
