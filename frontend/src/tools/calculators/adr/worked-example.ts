/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'ADR from room revenue and rooms sold',
  inputs: {
    solveFor: 'adr' as const,
    roomRevenue: 150000,
    roomsSold: 100,
    adr: null,
    availableRoomNights: null,
    daysInPeriod: null,
    physicalRooms: null,
    currency: 'PKR' as const,
  },
  outputs: {
    roomRevenue: 150000,
    roomsSold: 100,
    adr: 1500,
    currency: 'PKR',
  },
  prose:
    'With PKR 150,000 room revenue and 100 room-nights sold, the average daily rate is PKR 1,500.',
} as const;
