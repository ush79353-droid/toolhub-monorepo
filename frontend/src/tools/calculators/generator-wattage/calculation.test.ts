/**
 * Generator Wattage — assert self-check.
 * Run: npx tsx src/tools/calculators/generator-wattage/calculation.test.ts
 */

import {
  calculateAdditionalStartupSurge,
  calculateGeneratorSizing,
  calculatePeakStartingWattsStaggered,
  calculateRecommendedRunningCapacity,
  calculateStartupGroupDemand,
  calculateTotalRunningWatts,
  checkGeneratorCompatibility,
  convertKilowattsToWatts,
  convertKWToKVA,
  convertWattsToKilowatts,
} from './calculation';
import {
  createAppliance,
  createBlankInput,
  createEmptyInput,
} from './types';
import { evaluateGenerator, validateGeneratorInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-9): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 1 — running wattage
{
  const lines = [
    { contributionRunningWatts: 700, enabled: true },
    { contributionRunningWatts: 150, enabled: true },
    { contributionRunningWatts: 80, enabled: true },
  ];
  assert(approx(calculateTotalRunningWatts(lines), 930), 'T1');
}

// Test 2 — staggered surge
assert(
  approx(calculatePeakStartingWattsStaggered(2000, [1000, 200]), 3000),
  'T2',
);

// Test 3 — safety margin
assert(approx(calculateRecommendedRunningCapacity(2500, 20), 3000), 'T3');

// Test 4 — quantity
assert(approx(calculateAdditionalStartupSurge(100, 100, 4), 0), 'T4a');
assert(approx(100 * 4, 400), 'T4b');

// Test 5 — W conversion
assert(approx(convertKilowattsToWatts(1.5), 1500), 'T5');
assert(approx(convertWattsToKilowatts(1500), 1.5), 'T5b');

// Test 6 — kVA
assert(approx(convertKWToKVA(10, 0.8), 12.5), 'T6');

// Test 7 — compatible
{
  const c = checkGeneratorCompatibility({
    requiredRunning: 4000,
    requiredSurge: 6000,
    generatorRunning: 5000,
    generatorSurge: 6500,
  });
  assert(c.compatible, 'T7');
}

// Test 8 — incompatible
{
  const c = checkGeneratorCompatibility({
    requiredRunning: 5000,
    requiredSurge: 7000,
    generatorRunning: 4000,
    generatorSurge: 6000,
  });
  assert(!c.compatible, 'T8');
}

// Test 9 — zero surge
assert(approx(calculateAdditionalStartupSurge(100, 100, 1), 0), 'T9');

// Test 10 — simultaneous startup group
{
  const g = calculateStartupGroupDemand(2000, [
    {
      enabled: true,
      startupGroup: 'A',
      contributionAdditionalSurgeWatts: 500,
    },
    {
      enabled: true,
      startupGroup: 'A',
      contributionAdditionalSurgeWatts: 700,
    },
    {
      enabled: true,
      startupGroup: 'B',
      contributionAdditionalSurgeWatts: 100,
    },
  ]);
  assert(approx(g.peak, 2000 + 1200), 'T10');
  assert(g.groupLabel === 'A', 'T10 label');
}

// Test 11 — staggered uses max only
assert(
  approx(calculatePeakStartingWattsStaggered(2000, [500, 700, 100]), 2700),
  'T11',
);

// Test 12 — disabled appliance
{
  const input = createEmptyInput();
  input.appliances = [
    createAppliance({
      name: 'On',
      runningPower: '700',
      startingPower: '1200',
      enabled: true,
    }),
    createAppliance({
      name: 'Off',
      runningPower: '5000',
      startingPower: '9000',
      enabled: false,
    }),
  ];
  const r = calculateGeneratorSizing(input)!;
  assert(approx(r.totalRunningWatts, 700), `T12 ${r.totalRunningWatts}`);
}

// Test 13 — add appliance updates totals
{
  const input = createEmptyInput();
  input.appliances = [
    createAppliance({
      runningPower: '700',
      startingPower: '700',
      startingBehavior: 'none',
    }),
  ];
  let r = calculateGeneratorSizing(input)!;
  assert(approx(r.totalRunningWatts, 700), 'T13a');
  input.appliances.push(
    createAppliance({
      runningPower: '230',
      startingPower: '230',
      startingBehavior: 'none',
    }),
  );
  r = calculateGeneratorSizing(input)!;
  assert(approx(r.totalRunningWatts, 930), 'T13b');
}

// Test 14 — remove appliance
{
  const input = createEmptyInput();
  input.appliances = [
    createAppliance({
      runningPower: '700',
      startingPower: '700',
      startingBehavior: 'none',
    }),
    createAppliance({
      runningPower: '230',
      startingPower: '230',
      startingBehavior: 'none',
    }),
  ];
  input.appliances.pop();
  const r = calculateGeneratorSizing(input)!;
  assert(approx(r.totalRunningWatts, 700), 'T14');
}

// Test 15 — duplicate unique id
{
  const a = createAppliance({ name: 'A' });
  const b = createAppliance({ name: 'A' });
  assert(a.id !== b.id, 'T15');
}

// Test 16 — invalid
{
  const e = validateGeneratorInputs({
    ...createEmptyInput(),
    appliances: [
      createAppliance({ runningPower: '-1', startingPower: '100' }),
    ],
  });
  assert(!!e.appliances, 'T16');
  const { result } = evaluateGenerator({
    ...createEmptyInput(),
    appliances: [createAppliance({ quantity: '0' })],
  });
  assert(result === null, 'T16 null');
}

// Test 17 — reset defaults
{
  const d = createEmptyInput();
  assert(d.appliances.length === 2 && d.runningMarginPercent === '20', 'T17');
  assert(createBlankInput().appliances.length === 0, 'T17 blank');
}

// Test 18 — full sizing fixture
{
  const input = createEmptyInput();
  input.appliances = [
    createAppliance({
      name: 'Fridge',
      runningPower: '700',
      startingPower: '1200',
      startingBehavior: 'motor',
    }),
    createAppliance({
      name: 'TV',
      runningPower: '150',
      startingPower: '150',
      startingBehavior: 'none',
    }),
    createAppliance({
      name: 'Fan',
      runningPower: '80',
      startingPower: '80',
      startingBehavior: 'none',
    }),
  ];
  input.startupMode = 'staggered';
  input.runningMarginPercent = '20';
  input.surgeMarginPercent = '20';
  const r = calculateGeneratorSizing(input)!;
  assert(approx(r.totalRunningWatts, 930), 'T18 run');
  assert(approx(r.maximumAdditionalSurgeWatts, 500), 'T18 extra');
  assert(approx(r.estimatedPeakStartingWatts, 1430), 'T18 peak');
  assert(approx(r.recommendedRunningWatts, 930 * 1.2), 'T18 rec');
}

{
  const totalRunningWatts = calculateTotalRunningWatts(
    WORKED_EXAMPLE.inputs.lines
  );
  assert(
    totalRunningWatts === WORKED_EXAMPLE.outputs.totalRunningWatts,
    'worked example totalRunningWatts'
  );
}

console.log('generator-wattage calculation.test.ts: ok');
