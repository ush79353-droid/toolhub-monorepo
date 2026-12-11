/**
 * House Cleaning Cost — assert self-check.
 * Run: npx tsx src/tools/calculators/house-cleaning-cost/calculation.test.ts
 */

import {
  calculateAdditionalCleaningServices,
  calculateAreaCleaningCost,
  calculateCleaningBudget,
  calculateCleaningDiscount,
  calculateCleaningTax,
  calculateHourlyCleaningCost,
  calculatePersonHours,
  calculateRecurringCleaningCost,
  calculateRoomCleaningCost,
  calculateTotalCleaningCost,
  compareCleaningEstimates,
  convertCleaningArea,
  roundMoney,
} from './calculation';
import {
  createBlankInput,
  createEmptyInput,
  createExtra,
  createRoom,
  SQFT_PER_SQM,
} from './types';
import {
  evaluateHouseCleaning,
  validateHouseCleaningInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps * Math.max(1, Math.abs(b));
}

// Test 1 — Hourly Cleaning
assert(
  approx(
    calculateHourlyCleaningCost({
      hourlyRate: 25,
      hours: 4,
      cleaners: 1,
      rateType: 'per-cleaner',
    }),
    100
  ),
  'T1'
);

// Test 2 — Multiple Cleaners
assert(
  approx(
    calculateHourlyCleaningCost({
      hourlyRate: 25,
      hours: 4,
      cleaners: 2,
      rateType: 'per-cleaner',
    }),
    200
  ),
  'T2'
);

// Test 3 — Entire Team Rate
assert(
  approx(
    calculateHourlyCleaningCost({
      hourlyRate: 50,
      hours: 4,
      cleaners: 2,
      rateType: 'per-team',
    }),
    200
  ),
  'T3'
);

// Test 4 — Area Cleaning
assert(
  approx(
    calculateAreaCleaningCost({
      area: 2000,
      areaUnit: 'sqft',
      rate: 0.15,
      rateUnit: 'sqft',
    }),
    300
  ),
  'T4'
);

// Test 5 — Room Cleaning
assert(
  approx(
    calculateRoomCleaningCost([
      { quantity: 3, pricePerRoom: 25 },
      { quantity: 2, pricePerRoom: 35 },
      { quantity: 1, pricePerRoom: 50 },
      { quantity: 1, pricePerRoom: 30 },
    ]),
    225
  ),
  'T5'
);

// Test 6 — Additional Service
assert(
  approx(
    calculateAdditionalCleaningServices([
      { quantity: 4, unitPrice: 10 },
    ]),
    40
  ),
  'T6'
);

// Test 7 — Fixed Discount
assert(approx(calculateCleaningDiscount(200, 'fixed', 20), 20), 'T7a');
assert(approx(200 - calculateCleaningDiscount(200, 'fixed', 20), 180), 'T7b');

// Test 8 — Percentage Discount
assert(approx(calculateCleaningDiscount(200, 'percentage', 10), 20), 'T8a');
assert(
  approx(200 - calculateCleaningDiscount(200, 'percentage', 10), 180),
  'T8b'
);

// Test 9 — Tax
assert(approx(calculateCleaningTax(200, 5), 10), 'T9a');
assert(approx(200 + calculateCleaningTax(200, 5), 210), 'T9b');

// Test 10 — Monthly Cleaning (4 visits ≈ custom; monthly freq uses 12/year)
{
  const m = calculateRecurringCleaningCost(100, 'custom', 48);
  assert(approx(m.annualCost, 4800), 'T10 annual');
  assert(approx(m.averageMonthlyCost, 400), 'T10 monthly avg');
}

// Test 11 — Weekly Annual
{
  const w = calculateRecurringCleaningCost(100, 'weekly', 0);
  assert(approx(w.annualVisits, 52) && approx(w.annualCost, 5200), 'T11');
}

// Test 12 — Biweekly Annual
{
  const b = calculateRecurringCleaningCost(100, 'biweekly', 0);
  assert(approx(b.annualVisits, 26) && approx(b.annualCost, 2600), 'T12');
}

// Test 13 — Person-Hours
assert(approx(calculatePersonHours(3, 4), 12), 'T13');

// Test 14 — Budget
{
  const b = calculateCleaningBudget(300, 250);
  assert(approx(b.remaining, 50) && approx(b.over, 0), 'T14');
}

// Test 15 — Combined Charges
{
  const input = createEmptyInput();
  input.mode = 'hourly';
  input.hourlyRate = '200';
  input.hours = '1';
  input.cleaners = '1';
  input.rateType = 'per-cleaner';
  input.serviceSurchargeType = 'none';
  input.extras = [
    createExtra({ name: 'Windows', quantity: '4', unitPrice: '10' }),
  ];
  input.suppliesIncluded = false;
  input.materialsCost = '10';
  input.equipmentCost = '0';
  input.travelFee = '15';
  input.parkingFee = '0';
  input.serviceCallFee = '0';
  input.otherFees = '0';
  input.minimumBooking = '0';
  input.discountType = 'fixed';
  input.discountValue = '20';
  input.taxPercent = '0';
  const bd = calculateTotalCleaningCost(input);
  assert(approx(bd.baseCost, 200), `T15 base ${bd.baseCost}`);
  assert(approx(bd.extrasCost, 40), `T15 extras ${bd.extrasCost}`);
  assert(approx(bd.suppliesCost, 10), `T15 supplies ${bd.suppliesCost}`);
  assert(approx(bd.additionalFees, 15), `T15 fees ${bd.additionalFees}`);
  assert(approx(bd.discountAmount, 20), `T15 discount ${bd.discountAmount}`);
  assert(approx(bd.finalCost, 245), `T15 final ${bd.finalCost}`);
}

// Test 16 — Zero Hours
assert(
  approx(
    calculateHourlyCleaningCost({
      hourlyRate: 25,
      hours: 0,
      cleaners: 1,
      rateType: 'per-cleaner',
    }),
    0
  ),
  'T16'
);

// Test 17 — Negative Rate
{
  const e = validateHouseCleaningInput({
    ...createEmptyInput(),
    hourlyRate: '-25',
  });
  assert(!e.ok && !!e.errors.hourlyRate, 'T17');
}

// Test 18 — Negative Area
{
  const e = validateHouseCleaningInput({
    ...createEmptyInput(),
    mode: 'area',
    area: '-1000',
  });
  assert(!e.ok && !!e.errors.area, 'T18');
}

// Test 19 — Invalid Discount (fixed > subtotal capped in engine)
{
  const d = calculateCleaningDiscount(100, 'fixed', 150);
  assert(approx(d, 100), 'T19 capped');
}

// Unit conversion consistency
assert(approx(convertCleaningArea(1, 'sqm', 'sqft'), SQFT_PER_SQM), 'conv sqm');
assert(
  approx(convertCleaningArea(SQFT_PER_SQM, 'sqft', 'sqm'), 1, 1e-9),
  'conv roundtrip'
);
assert(approx(convertCleaningArea(1, 'sqyd', 'sqft'), 9), 'conv sqyd');

// Area rate unit normalize: 100 m² @ 1 / sqft
{
  const cost = calculateAreaCleaningCost({
    area: 100,
    areaUnit: 'sqm',
    rate: 1,
    rateUnit: 'sqft',
  });
  assert(approx(cost, roundMoney(100 * SQFT_PER_SQM)), `area norm ${cost}`);
}

// Compare
{
  const c = compareCleaningEstimates(200, 180, 220);
  assert(c.cheapest === 'area', 'compare cheapest');
  assert(c.savingsPercent != null && approx(c.savingsPercent, roundMoney((220 - 180) / 220 * 100)), 'compare pct');
}

// Default sample evaluates
{
  const { result, errors } = evaluateHouseCleaning(createEmptyInput());
  assert(result != null && !errors.form, `default eval ${JSON.stringify(errors)}`);
  assert(approx(result!.breakdown.finalCost, 100), `default hourly ${result!.breakdown.finalCost}`);
}

// Blank fails validation
{
  const e = validateHouseCleaningInput(createBlankInput());
  assert(!e.ok, 'blank invalid');
}

// Rooms mode sample
{
  const input = createEmptyInput();
  input.mode = 'rooms';
  input.rooms = [
    createRoom({ name: 'Bedroom', quantity: '3', pricePerRoom: '25' }),
    createRoom({ name: 'Bathroom', quantity: '2', pricePerRoom: '35' }),
    createRoom({ name: 'Kitchen', quantity: '1', pricePerRoom: '50' }),
    createRoom({ name: 'Living Room', quantity: '1', pricePerRoom: '30' }),
  ];
  const { result } = evaluateHouseCleaning(input);
  assert(result != null && approx(result.breakdown.finalCost, 225), 'rooms mode');
}

{
  const input = createEmptyInput();
  input.mode = WORKED_EXAMPLE.inputs.mode;
  input.hourlyRate = WORKED_EXAMPLE.inputs.hourlyRate;
  input.hours = WORKED_EXAMPLE.inputs.hours;
  input.cleaners = WORKED_EXAMPLE.inputs.cleaners;
  input.rateType = WORKED_EXAMPLE.inputs.rateType;
  input.serviceSurchargeType = 'none';
  input.extras = [
    createExtra({
      name: 'Windows',
      quantity: String(WORKED_EXAMPLE.inputs.extrasQuantity),
      unitPrice: String(WORKED_EXAMPLE.inputs.extrasUnitPrice),
    }),
  ];
  input.suppliesIncluded = false;
  input.materialsCost = WORKED_EXAMPLE.inputs.materialsCost;
  input.equipmentCost = '0';
  input.travelFee = WORKED_EXAMPLE.inputs.travelFee;
  input.parkingFee = '0';
  input.serviceCallFee = '0';
  input.otherFees = '0';
  input.minimumBooking = '0';
  input.discountType = WORKED_EXAMPLE.inputs.discountType;
  input.discountValue = WORKED_EXAMPLE.inputs.discountValue;
  input.taxPercent = WORKED_EXAMPLE.inputs.taxPercent;
  const bd = calculateTotalCleaningCost(input);
  assert(approx(bd.baseCost, WORKED_EXAMPLE.outputs.baseCost), 'WE base');
  assert(approx(bd.extrasCost, WORKED_EXAMPLE.outputs.extrasCost), 'WE extras');
  assert(approx(bd.suppliesCost, WORKED_EXAMPLE.outputs.suppliesCost), 'WE supplies');
  assert(approx(bd.additionalFees, WORKED_EXAMPLE.outputs.additionalFees), 'WE fees');
  assert(approx(bd.subtotal, WORKED_EXAMPLE.outputs.subtotal), 'WE subtotal');
  assert(approx(bd.discountAmount, WORKED_EXAMPLE.outputs.discountAmount), 'WE discount');
  assert(approx(bd.finalCost, WORKED_EXAMPLE.outputs.finalCost), 'WE final');
}

console.log('house-cleaning-cost calculation.test.ts: ok');
