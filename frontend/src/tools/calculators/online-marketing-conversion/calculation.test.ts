import { solveOnlineMarketingConversion } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}


const funnel = solveOnlineMarketingConversion({
  impressions: 10_000,
  ctr: 2,
  visitsToLeads: 10,
  leadsToCustomers: 20,
  totalCost: 5_000,
  revenue: 12_000,
});
assert(Math.abs((funnel.values.visits ?? 0) - 200) < 1e-9, 'visits');
assert(Math.abs((funnel.values.leads ?? 0) - 20) < 1e-9, 'leads');
assert(Math.abs((funnel.values.customers ?? 0) - 4) < 1e-9, 'customers');
assert(Math.abs((funnel.values.cpm ?? 0) - 500) < 1e-9, 'cpm');
assert(Math.abs((funnel.values.cpc ?? 0) - 25) < 1e-9, 'cpc');
assert(Math.abs((funnel.values.roi ?? 0) - 140) < 1e-9, 'roi');

const ltv = solveOnlineMarketingConversion({
  revenuePerCustomer: 100,
  ordersPerCustomer: 3,
  revenue: 400,
});
assert(Math.abs((ltv.values.customerLtv ?? 0) - 300) < 1e-9, 'customer ltv');
assert(Math.abs((ltv.values.totalLifetimeRevenue ?? 0) - 1_200) < 1e-9, 'lifetime revenue');

const noOverwrite = solveOnlineMarketingConversion({
  impressions: 1_000,
  ctr: 5,
  visits: 999,
});
assert(noOverwrite.values.visits === 999, 'manual visits preserved');

assert(solveOnlineMarketingConversion({ ctr: -1 }).errors.ctr, 'reject negative');

{
  const example = solveOnlineMarketingConversion({ ...WORKED_EXAMPLE.inputs }).values;
  assert(Math.abs((example.visits ?? 0) - WORKED_EXAMPLE.outputs.visits) < 1e-6, 'we visits');
  assert(Math.abs((example.leads ?? 0) - WORKED_EXAMPLE.outputs.leads) < 1e-6, 'we leads');
  assert(
    Math.abs((example.customers ?? 0) - WORKED_EXAMPLE.outputs.customers) < 1e-6,
    'we customers',
  );
  assert(Math.abs((example.cpm ?? 0) - WORKED_EXAMPLE.outputs.cpm) < 1e-6, 'we cpm');
  assert(Math.abs((example.cpc ?? 0) - WORKED_EXAMPLE.outputs.cpc) < 1e-6, 'we cpc');
  assert(
    Math.abs((example.costPerLead ?? 0) - WORKED_EXAMPLE.outputs.costPerLead) < 1e-6,
    'we cpl',
  );
  assert(
    Math.abs((example.costPerCustomer ?? 0) - WORKED_EXAMPLE.outputs.costPerCustomer) < 1e-6,
    'we cpcust',
  );
  assert(
    Math.abs((example.revenuePerClick ?? 0) - WORKED_EXAMPLE.outputs.revenuePerClick) < 1e-6,
    'we rpc',
  );
  assert(
    Math.abs((example.revenuePerLead ?? 0) - WORKED_EXAMPLE.outputs.revenuePerLead) < 1e-6,
    'we rpl',
  );
  assert(
    Math.abs((example.revenuePerCustomer ?? 0) - WORKED_EXAMPLE.outputs.revenuePerCustomer) <
      1e-6,
    'we rpcust',
  );
  assert(Math.abs((example.roi ?? 0) - WORKED_EXAMPLE.outputs.roi) < 1e-6, 'we roi');
}

console.log('online-marketing-conversion calculation.test.ts: ok');
