export interface CommonCompound {
  name: string;
  formula: string;
}

export const COMMON_COMPOUNDS: readonly CommonCompound[] = [
  { name: 'Water', formula: 'H2O' },
  { name: 'Carbon dioxide', formula: 'CO2' },
  { name: 'Sodium chloride', formula: 'NaCl' },
  { name: 'Glucose', formula: 'C6H12O6' },
  { name: 'Oxygen', formula: 'O2' },
  { name: 'Hydrogen', formula: 'H2' },
  { name: 'Nitrogen', formula: 'N2' },
  { name: 'Ammonia', formula: 'NH3' },
  { name: 'Methane', formula: 'CH4' },
  { name: 'Ethanol', formula: 'C2H6O' },
  { name: 'Sulfuric acid', formula: 'H2SO4' },
  { name: 'Hydrochloric acid', formula: 'HCl' },
  { name: 'Sodium hydroxide', formula: 'NaOH' },
  { name: 'Calcium carbonate', formula: 'CaCO3' },
  { name: 'Sodium bicarbonate', formula: 'NaHCO3' },
  { name: 'Acetic acid', formula: 'C2H4O2' },
  { name: 'Hydrogen peroxide', formula: 'H2O2' },
  { name: 'Potassium chloride', formula: 'KCl' },
  { name: 'Magnesium sulfate', formula: 'MgSO4' },
  { name: 'Calcium hydroxide', formula: 'Ca(OH)2' },
];
