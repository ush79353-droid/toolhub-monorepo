/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Medium dog annual ownership cost',
  inputs: {
    size: 'medium',
    vaccination: '87.5',
    dentalCare: '500',
    fleaControl: '60',
    heartworm: '144',
    wellness: '50',
    neutering: '300',
    treats: '100',
    kibble: '480',
    groomingService: '50',
    groomingVisits: '4',
    crate: '100',
    bedding: '70',
    groomingEquipment: '30',
    leash: '50',
    bowls: '10',
    toys: '25',
  },
  outputs: {
    medicalTotal: 1141.5,
    foodTotal: 580,
    groomingTotal: 200,
    equipmentTotal: 285,
    grandTotal: 2206.5,
  },
  prose:
    'For a medium dog with medical 1,141.50, food 580, grooming 200, and equipment 285, the estimated ownership cost is 2,206.50 PKR.',
} as const;
