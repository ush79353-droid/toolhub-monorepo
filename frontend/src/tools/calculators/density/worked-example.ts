/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: '1000 kg/m³ across density units',
  inputs: {
    kgPerM3: 1000,
  },
  outputs: {
    kilogramPerCubicDecimeter: 1,
    kilogramPerCubicMeter: 1000,
    poundPerCubicFoot: 62.42796057614462,
    poundPerCubicYard: 1685.5549355559046,
    poundPerUSGallon: 8.345404452019332,
  },
  prose:
    '1000 kg/m³ equals 1 kg/dm³, about 62.42796057614462 lb/cu ft, 1685.5549355559046 lb/cu yd, and 8.345404452019332 lb/US gal.',
} as const;
