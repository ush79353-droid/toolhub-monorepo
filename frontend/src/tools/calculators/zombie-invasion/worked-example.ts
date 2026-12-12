/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Classic outbreak, 100k humans over 40 days',
  inputs: {
    scenarioId: 'classic' as const,
    initialHumans: 100_000,
    initialZombies: 50,
    humans: 100_000,
    zombies: 50,
    infected: 20,
    transmissionPct: 60,
    contactRate: 2,
    incubationDays: 1,
    conversionPct: 60,
    immunityPct: 0,
    zombieRemovalPct: 0,
    activityPct: 100,
    efficiencyPct: 100,
    defensePct: 0,
    recoveryPct: 0,
    days: 40,
  },
  outputs: {
    finalHumans: 1.2379803561760733e-7,
    finalZombies: 100049.99999987622,
    humanPctRemaining: 1.2379803561760733e-10,
    finalRatio: 808171143433.2847,
    status: 'collapse' as const,
    statusLabel: 'Population Collapse',
    totalInfections: 99980.00000000001,
    totalConversions: 99999.99999987622,
    peakZombies: 100049.99999987622,
    peakZombieDay: 40,
    conservationOk: true,
  },
  prose:
    'With 100,000 humans, 50 zombies, and 20 infected over 40 days in the classic scenario, surviving humans fall to about 0.00 while zombies grow to about 100.05 K, labeled Population Collapse.',
} as const;