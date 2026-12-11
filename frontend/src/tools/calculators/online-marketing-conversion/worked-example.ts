/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Funnel from impressions, CTR, and rates',
  inputs: {
    impressions: 10_000,
    ctr: 2,
    visitsToLeads: 10,
    leadsToCustomers: 20,
    totalCost: 5_000,
    revenue: 12_000,
  },
  outputs: {
    visits: 200,
    leads: 20,
    customers: 4,
    cpm: 500,
    cpc: 25,
    costPerLead: 250,
    costPerCustomer: 1250,
    revenuePerClick: 60,
    revenuePerLead: 600,
    revenuePerCustomer: 3000,
    roi: 140,
  },
  prose:
    'With 10,000 impressions at 2% CTR, 10% visit-to-lead and 20% lead-to-customer rates, $5,000 cost and $12,000 revenue, the funnel yields 200 visits, 20 leads, 4 customers, CPM 500, CPC 25, and ROI 140%.',
} as const;
