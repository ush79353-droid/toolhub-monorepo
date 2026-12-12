import { calculateRoas, formatResultSummary } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

const example = calculateRoas(10_000, 40_000, 'PKR');
assert(example, 'example result');
assert(Math.abs(example.roasPercent - 400) < 1e-9, 'roas 400%');
assert(Math.abs(example.roasRatio - 4) < 1e-9, 'roas 4x');
assert(Math.abs(example.adOnlyRoiPercent - 300) < 1e-9, 'ad-only roi 300%');
assert(example.formattedRoasRatio === '4×', 'ratio display');

assert(calculateRoas(0, 40_000, 'PKR') === null, 'reject zero spend');
assert(calculateRoas(-1, 40_000, 'PKR') === null, 'reject negative spend');
assert(calculateRoas(10_000, -1, 'PKR') === null, 'reject negative revenue');

const zeroRev = calculateRoas(10_000, 0, 'PKR');
assert(zeroRev, 'zero revenue ok');
assert(zeroRev.roasPercent === 0, 'roas 0');
assert(zeroRev.adOnlyRoiPercent === -100, 'roi -100');

assert(formatResultSummary('ROAS Calculator', null) === '', 'null result → empty summary');
const summary = formatResultSummary('ROAS Calculator', example, 'https://example.com/tools/roas-calculator');
assert(summary.includes('ROAS Calculator | Omega Calculators'), 'summary title');
assert(summary.includes('400%'), 'summary roas');
assert(summary.endsWith('https://example.com/tools/roas-calculator'), 'summary url');

{
  const r = calculateRoas(
    WORKED_EXAMPLE.inputs.adSpend,
    WORKED_EXAMPLE.inputs.adRevenue,
    WORKED_EXAMPLE.inputs.currency,
  );
  assert(r, 'worked example result');
  assert(Math.abs(r.roasPercent - WORKED_EXAMPLE.outputs.roasPercent) < 1e-6, 'worked roasPercent');
  assert(Math.abs(r.roasRatio - WORKED_EXAMPLE.outputs.roasRatio) < 1e-6, 'worked roasRatio');
  assert(
    Math.abs(r.adOnlyRoiPercent - WORKED_EXAMPLE.outputs.adOnlyRoiPercent) < 1e-6,
    'worked adOnlyRoiPercent',
  );
  assert(r.formattedRoasPercent === WORKED_EXAMPLE.outputs.formattedRoasPercent, 'worked formattedRoasPercent');
  assert(r.formattedRoasRatio === WORKED_EXAMPLE.outputs.formattedRoasRatio, 'worked formattedRoasRatio');
  assert(
    r.formattedAdOnlyRoiPercent === WORKED_EXAMPLE.outputs.formattedAdOnlyRoiPercent,
    'worked formattedAdOnlyRoiPercent',
  );
}

console.log('roas calculation.test.ts: ok');
