/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Eligible GSS II SSN filer with dependent credit',
  inputs: {
    californiaAgi: 50000,
    californiaResident2020: true,
    taxFileId: 'ssn' as const,
    qualifiedGssI: false,
    claimedChildDependent: true,
    paymentMethod: 'direct-deposit' as const,
    taxFilingDate: '2021-04-15',
  },
  outputs: {
    eligibilityStatus: 'eligible',
    paymentAmountUsd: 1100,
    formattedPaymentAmount: '$1,100',
  },
  prose:
    'A 2020 California resident with $50,000 AGI who did not qualify for GSS I, claimed a dependent exemption credit, filed by April 15, 2021, and used an SSN was historically eligible for a $1,100 Golden State Stimulus II payment.',
} as const;
