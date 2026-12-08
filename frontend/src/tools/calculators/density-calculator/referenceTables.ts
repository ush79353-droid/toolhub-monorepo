/** Reference tables from Calculator.net-style density page (display values preserved). */

export interface CommonDensityUnitRow {
  unit: string;
  kgPerM3: string;
}

export const COMMON_DENSITY_UNITS: readonly CommonDensityUnitRow[] = [
  { unit: 'kilogram/cubic meter', kgPerM3: '1' },
  { unit: 'kilogram/cubic centimeter', kgPerM3: '1,000,000' },
  { unit: 'gram/cubic meter [g/m³]', kgPerM3: '0.001' },
  { unit: 'gram/cubic centimeter', kgPerM3: '1000' },
  { unit: 'kilogram/liter [kg/L]', kgPerM3: '1000' },
  { unit: 'gram/liter [g/L]', kgPerM3: '1' },
  { unit: 'pound/cubic inch [lb/in³]', kgPerM3: '27,680' },
  { unit: 'pound/cubic foot [lb/ft³]', kgPerM3: '16.02' },
  { unit: 'pound/cubic yard [lb/yd³]', kgPerM3: '0.5933' },
  { unit: 'pound/gallon (US)', kgPerM3: '119.83' },
  { unit: 'pound/gallon (UK)', kgPerM3: '99.78' },
  { unit: 'ounce/cubic inch [oz/in³]', kgPerM3: '1,730' },
  { unit: 'ounce/cubic foot [oz/ft³]', kgPerM3: '1.001' },
  { unit: 'ounce/gallon (US)', kgPerM3: '7.489' },
  { unit: 'ounce/gallon (UK)', kgPerM3: '6.236' },
  { unit: 'ton (short)/cubic yard', kgPerM3: '1,186.6' },
  { unit: 'ton (long)/cubic yard', kgPerM3: '1,328.9' },
  { unit: 'psi/1000 feet', kgPerM3: '2.3067' },
];

export interface CommonMaterialDensityRow {
  material: string;
  density: string;
}

export const COMMON_MATERIAL_DENSITIES: readonly CommonMaterialDensityRow[] = [
  { material: "Earth's atmosphere at sea level", density: '1.2' },
  {
    material: 'Water at standard temperature and pressure',
    density: '1,000',
  },
  { material: 'The Earth', density: '5,515.3' },
  { material: 'Iron', density: '7,874' },
  { material: 'Copper', density: '8,950' },
  { material: 'Tungsten', density: '19,250' },
  { material: 'Gold', density: '19,300' },
  { material: 'Platinum', density: '21,450' },
  { material: 'Atomic nuclei', density: '2.3 × 10¹⁷' },
  { material: 'Black hole', density: 'Above 1 × 10¹⁸' },
];
