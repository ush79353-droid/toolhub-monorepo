/**
 * Abridged IUPAC-style standard atomic weights (conventional values).
 * Elements without a standard atomic weight use representativeMass instead.
 */
export type ElementPhase = 'solid' | 'liquid' | 'gas';

export interface PeriodicElement {
  atomicNumber: number;
  symbol: string;
  name: string;
  /** Standard/conventional atomic weight when available. */
  atomicWeight: number | null;
  /** Representative mass number when no standard atomic weight. */
  representativeMass: number | null;
  /** Approximate density g/cm³ at ~STP/room temp; null if unavailable. */
  density: number | null;
  phase: ElementPhase;
}

export const PERIODIC_ELEMENTS: readonly PeriodicElement[] = [
  { atomicNumber: 1, symbol: 'H', name: 'Hydrogen', atomicWeight: 1.008, representativeMass: null, density: 0.00008988, phase: 'gas' as const },
  { atomicNumber: 2, symbol: 'He', name: 'Helium', atomicWeight: 4.0026, representativeMass: null, density: 0.0001785, phase: 'gas' as const },
  { atomicNumber: 3, symbol: 'Li', name: 'Lithium', atomicWeight: 6.94, representativeMass: null, density: 0.534, phase: 'solid' as const },
  { atomicNumber: 4, symbol: 'Be', name: 'Beryllium', atomicWeight: 9.0122, representativeMass: null, density: 1.85, phase: 'solid' as const },
  { atomicNumber: 5, symbol: 'B', name: 'Boron', atomicWeight: 10.81, representativeMass: null, density: 2.34, phase: 'solid' as const },
  { atomicNumber: 6, symbol: 'C', name: 'Carbon', atomicWeight: 12.011, representativeMass: null, density: 2.267, phase: 'solid' as const },
  { atomicNumber: 7, symbol: 'N', name: 'Nitrogen', atomicWeight: 14.007, representativeMass: null, density: 0.0012506, phase: 'gas' as const },
  { atomicNumber: 8, symbol: 'O', name: 'Oxygen', atomicWeight: 15.999, representativeMass: null, density: 0.001429, phase: 'gas' as const },
  { atomicNumber: 9, symbol: 'F', name: 'Fluorine', atomicWeight: 18.998, representativeMass: null, density: 0.001696, phase: 'gas' as const },
  { atomicNumber: 10, symbol: 'Ne', name: 'Neon', atomicWeight: 20.18, representativeMass: null, density: 0.0008999, phase: 'gas' as const },
  { atomicNumber: 11, symbol: 'Na', name: 'Sodium', atomicWeight: 22.99, representativeMass: null, density: 0.971, phase: 'solid' as const },
  { atomicNumber: 12, symbol: 'Mg', name: 'Magnesium', atomicWeight: 24.305, representativeMass: null, density: 1.738, phase: 'solid' as const },
  { atomicNumber: 13, symbol: 'Al', name: 'Aluminum', atomicWeight: 26.982, representativeMass: null, density: 2.7, phase: 'solid' as const },
  { atomicNumber: 14, symbol: 'Si', name: 'Silicon', atomicWeight: 28.085, representativeMass: null, density: 2.329, phase: 'solid' as const },
  { atomicNumber: 15, symbol: 'P', name: 'Phosphorus', atomicWeight: 30.974, representativeMass: null, density: 1.82, phase: 'solid' as const },
  { atomicNumber: 16, symbol: 'S', name: 'Sulfur', atomicWeight: 32.06, representativeMass: null, density: 2.067, phase: 'solid' as const },
  { atomicNumber: 17, symbol: 'Cl', name: 'Chlorine', atomicWeight: 35.45, representativeMass: null, density: 0.003214, phase: 'gas' as const },
  { atomicNumber: 18, symbol: 'Ar', name: 'Argon', atomicWeight: 39.948, representativeMass: null, density: 0.0017837, phase: 'gas' as const },
  { atomicNumber: 19, symbol: 'K', name: 'Potassium', atomicWeight: 39.098, representativeMass: null, density: 0.862, phase: 'solid' as const },
  { atomicNumber: 20, symbol: 'Ca', name: 'Calcium', atomicWeight: 40.078, representativeMass: null, density: 1.54, phase: 'solid' as const },
  { atomicNumber: 21, symbol: 'Sc', name: 'Scandium', atomicWeight: 44.956, representativeMass: null, density: 2.989, phase: 'solid' as const },
  { atomicNumber: 22, symbol: 'Ti', name: 'Titanium', atomicWeight: 47.867, representativeMass: null, density: 4.54, phase: 'solid' as const },
  { atomicNumber: 23, symbol: 'V', name: 'Vanadium', atomicWeight: 50.942, representativeMass: null, density: 6.11, phase: 'solid' as const },
  { atomicNumber: 24, symbol: 'Cr', name: 'Chromium', atomicWeight: 51.996, representativeMass: null, density: 7.15, phase: 'solid' as const },
  { atomicNumber: 25, symbol: 'Mn', name: 'Manganese', atomicWeight: 54.938, representativeMass: null, density: 7.44, phase: 'solid' as const },
  { atomicNumber: 26, symbol: 'Fe', name: 'Iron', atomicWeight: 55.845, representativeMass: null, density: 7.874, phase: 'solid' as const },
  { atomicNumber: 27, symbol: 'Co', name: 'Cobalt', atomicWeight: 58.933, representativeMass: null, density: 8.86, phase: 'solid' as const },
  { atomicNumber: 28, symbol: 'Ni', name: 'Nickel', atomicWeight: 58.693, representativeMass: null, density: 8.912, phase: 'solid' as const },
  { atomicNumber: 29, symbol: 'Cu', name: 'Copper', atomicWeight: 63.546, representativeMass: null, density: 8.96, phase: 'solid' as const },
  { atomicNumber: 30, symbol: 'Zn', name: 'Zinc', atomicWeight: 65.38, representativeMass: null, density: 7.134, phase: 'solid' as const },
  { atomicNumber: 31, symbol: 'Ga', name: 'Gallium', atomicWeight: 69.723, representativeMass: null, density: 5.907, phase: 'solid' as const },
  { atomicNumber: 32, symbol: 'Ge', name: 'Germanium', atomicWeight: 72.63, representativeMass: null, density: 5.323, phase: 'solid' as const },
  { atomicNumber: 33, symbol: 'As', name: 'Arsenic', atomicWeight: 74.922, representativeMass: null, density: 5.776, phase: 'solid' as const },
  { atomicNumber: 34, symbol: 'Se', name: 'Selenium', atomicWeight: 78.971, representativeMass: null, density: 4.809, phase: 'solid' as const },
  { atomicNumber: 35, symbol: 'Br', name: 'Bromine', atomicWeight: 79.904, representativeMass: null, density: 3.122, phase: 'liquid' as const },
  { atomicNumber: 36, symbol: 'Kr', name: 'Krypton', atomicWeight: 83.798, representativeMass: null, density: 0.003733, phase: 'gas' as const },
  { atomicNumber: 37, symbol: 'Rb', name: 'Rubidium', atomicWeight: 85.468, representativeMass: null, density: 1.532, phase: 'solid' as const },
  { atomicNumber: 38, symbol: 'Sr', name: 'Strontium', atomicWeight: 87.62, representativeMass: null, density: 2.64, phase: 'solid' as const },
  { atomicNumber: 39, symbol: 'Y', name: 'Yttrium', atomicWeight: 88.906, representativeMass: null, density: 4.469, phase: 'solid' as const },
  { atomicNumber: 40, symbol: 'Zr', name: 'Zirconium', atomicWeight: 91.224, representativeMass: null, density: 6.506, phase: 'solid' as const },
  { atomicNumber: 41, symbol: 'Nb', name: 'Niobium', atomicWeight: 92.906, representativeMass: null, density: 8.57, phase: 'solid' as const },
  { atomicNumber: 42, symbol: 'Mo', name: 'Molybdenum', atomicWeight: 95.95, representativeMass: null, density: 10.22, phase: 'solid' as const },
  { atomicNumber: 43, symbol: 'Tc', name: 'Technetium', atomicWeight: null, representativeMass: 98, density: 11, phase: 'solid' as const },
  { atomicNumber: 44, symbol: 'Ru', name: 'Ruthenium', atomicWeight: 101.07, representativeMass: null, density: 12.1, phase: 'solid' as const },
  { atomicNumber: 45, symbol: 'Rh', name: 'Rhodium', atomicWeight: 102.91, representativeMass: null, density: 12.4, phase: 'solid' as const },
  { atomicNumber: 46, symbol: 'Pd', name: 'Palladium', atomicWeight: 106.42, representativeMass: null, density: 12, phase: 'solid' as const },
  { atomicNumber: 47, symbol: 'Ag', name: 'Silver', atomicWeight: 107.87, representativeMass: null, density: 10.501, phase: 'solid' as const },
  { atomicNumber: 48, symbol: 'Cd', name: 'Cadmium', atomicWeight: 112.41, representativeMass: null, density: 8.69, phase: 'solid' as const },
  { atomicNumber: 49, symbol: 'In', name: 'Indium', atomicWeight: 114.82, representativeMass: null, density: 7.31, phase: 'solid' as const },
  { atomicNumber: 50, symbol: 'Sn', name: 'Tin', atomicWeight: 118.71, representativeMass: null, density: 7.287, phase: 'solid' as const },
  { atomicNumber: 51, symbol: 'Sb', name: 'Antimony', atomicWeight: 121.76, representativeMass: null, density: 6.685, phase: 'solid' as const },
  { atomicNumber: 52, symbol: 'Te', name: 'Tellurium', atomicWeight: 127.6, representativeMass: null, density: 6.232, phase: 'solid' as const },
  { atomicNumber: 53, symbol: 'I', name: 'Iodine', atomicWeight: 126.9, representativeMass: null, density: 4.93, phase: 'solid' as const },
  { atomicNumber: 54, symbol: 'Xe', name: 'Xenon', atomicWeight: 131.29, representativeMass: null, density: 0.005887, phase: 'gas' as const },
  { atomicNumber: 55, symbol: 'Cs', name: 'Cesium', atomicWeight: 132.91, representativeMass: null, density: 1.873, phase: 'solid' as const },
  { atomicNumber: 56, symbol: 'Ba', name: 'Barium', atomicWeight: 137.33, representativeMass: null, density: 3.594, phase: 'solid' as const },
  { atomicNumber: 57, symbol: 'La', name: 'Lanthanum', atomicWeight: 138.91, representativeMass: null, density: 6.145, phase: 'solid' as const },
  { atomicNumber: 58, symbol: 'Ce', name: 'Cerium', atomicWeight: 140.12, representativeMass: null, density: 6.77, phase: 'solid' as const },
  { atomicNumber: 59, symbol: 'Pr', name: 'Praseodymium', atomicWeight: 140.91, representativeMass: null, density: 6.773, phase: 'solid' as const },
  { atomicNumber: 60, symbol: 'Nd', name: 'Neodymium', atomicWeight: 144.24, representativeMass: null, density: 7.007, phase: 'solid' as const },
  { atomicNumber: 61, symbol: 'Pm', name: 'Promethium', atomicWeight: null, representativeMass: 145, density: 7.26, phase: 'solid' as const },
  { atomicNumber: 62, symbol: 'Sm', name: 'Samarium', atomicWeight: 150.36, representativeMass: null, density: 7.52, phase: 'solid' as const },
  { atomicNumber: 63, symbol: 'Eu', name: 'Europium', atomicWeight: 151.96, representativeMass: null, density: 5.243, phase: 'solid' as const },
  { atomicNumber: 64, symbol: 'Gd', name: 'Gadolinium', atomicWeight: 157.25, representativeMass: null, density: 7.9, phase: 'solid' as const },
  { atomicNumber: 65, symbol: 'Tb', name: 'Terbium', atomicWeight: 158.93, representativeMass: null, density: 8.229, phase: 'solid' as const },
  { atomicNumber: 66, symbol: 'Dy', name: 'Dysprosium', atomicWeight: 162.5, representativeMass: null, density: 8.55, phase: 'solid' as const },
  { atomicNumber: 67, symbol: 'Ho', name: 'Holmium', atomicWeight: 164.93, representativeMass: null, density: 8.795, phase: 'solid' as const },
  { atomicNumber: 68, symbol: 'Er', name: 'Erbium', atomicWeight: 167.26, representativeMass: null, density: 9.066, phase: 'solid' as const },
  { atomicNumber: 69, symbol: 'Tm', name: 'Thulium', atomicWeight: 168.93, representativeMass: null, density: 9.321, phase: 'solid' as const },
  { atomicNumber: 70, symbol: 'Yb', name: 'Ytterbium', atomicWeight: 173.05, representativeMass: null, density: 6.965, phase: 'solid' as const },
  { atomicNumber: 71, symbol: 'Lu', name: 'Lutetium', atomicWeight: 174.97, representativeMass: null, density: 9.84, phase: 'solid' as const },
  { atomicNumber: 72, symbol: 'Hf', name: 'Hafnium', atomicWeight: 178.49, representativeMass: null, density: 13.31, phase: 'solid' as const },
  { atomicNumber: 73, symbol: 'Ta', name: 'Tantalum', atomicWeight: 180.95, representativeMass: null, density: 16.65, phase: 'solid' as const },
  { atomicNumber: 74, symbol: 'W', name: 'Tungsten', atomicWeight: 183.84, representativeMass: null, density: 19.25, phase: 'solid' as const },
  { atomicNumber: 75, symbol: 'Re', name: 'Rhenium', atomicWeight: 186.21, representativeMass: null, density: 21.02, phase: 'solid' as const },
  { atomicNumber: 76, symbol: 'Os', name: 'Osmium', atomicWeight: 190.23, representativeMass: null, density: 22.59, phase: 'solid' as const },
  { atomicNumber: 77, symbol: 'Ir', name: 'Iridium', atomicWeight: 192.22, representativeMass: null, density: 22.56, phase: 'solid' as const },
  { atomicNumber: 78, symbol: 'Pt', name: 'Platinum', atomicWeight: 195.08, representativeMass: null, density: 21.46, phase: 'solid' as const },
  { atomicNumber: 79, symbol: 'Au', name: 'Gold', atomicWeight: 196.97, representativeMass: null, density: 19.282, phase: 'solid' as const },
  { atomicNumber: 80, symbol: 'Hg', name: 'Mercury', atomicWeight: 200.59, representativeMass: null, density: 13.5336, phase: 'liquid' as const },
  { atomicNumber: 81, symbol: 'Tl', name: 'Thallium', atomicWeight: 204.38, representativeMass: null, density: 11.85, phase: 'solid' as const },
  { atomicNumber: 82, symbol: 'Pb', name: 'Lead', atomicWeight: 207.2, representativeMass: null, density: 11.342, phase: 'solid' as const },
  { atomicNumber: 83, symbol: 'Bi', name: 'Bismuth', atomicWeight: 208.98, representativeMass: null, density: 9.807, phase: 'solid' as const },
  { atomicNumber: 84, symbol: 'Po', name: 'Polonium', atomicWeight: null, representativeMass: 209, density: 9.32, phase: 'solid' as const },
  { atomicNumber: 85, symbol: 'At', name: 'Astatine', atomicWeight: null, representativeMass: 210, density: null, phase: 'solid' as const },
  { atomicNumber: 86, symbol: 'Rn', name: 'Radon', atomicWeight: null, representativeMass: 222, density: 0.00973, phase: 'gas' as const },
  { atomicNumber: 87, symbol: 'Fr', name: 'Francium', atomicWeight: null, representativeMass: 223, density: null, phase: 'solid' as const },
  { atomicNumber: 88, symbol: 'Ra', name: 'Radium', atomicWeight: null, representativeMass: 226, density: 5.5, phase: 'solid' as const },
  { atomicNumber: 89, symbol: 'Ac', name: 'Actinium', atomicWeight: null, representativeMass: 227, density: 10.07, phase: 'solid' as const },
  { atomicNumber: 90, symbol: 'Th', name: 'Thorium', atomicWeight: 232.04, representativeMass: null, density: 11.72, phase: 'solid' as const },
  { atomicNumber: 91, symbol: 'Pa', name: 'Protactinium', atomicWeight: 231.04, representativeMass: null, density: 15.37, phase: 'solid' as const },
  { atomicNumber: 92, symbol: 'U', name: 'Uranium', atomicWeight: 238.03, representativeMass: null, density: 18.95, phase: 'solid' as const },
  { atomicNumber: 93, symbol: 'Np', name: 'Neptunium', atomicWeight: null, representativeMass: 237, density: 20.25, phase: 'solid' as const },
  { atomicNumber: 94, symbol: 'Pu', name: 'Plutonium', atomicWeight: null, representativeMass: 244, density: 19.84, phase: 'solid' as const },
  { atomicNumber: 95, symbol: 'Am', name: 'Americium', atomicWeight: null, representativeMass: 243, density: 13.69, phase: 'solid' as const },
  { atomicNumber: 96, symbol: 'Cm', name: 'Curium', atomicWeight: null, representativeMass: 247, density: 13.51, phase: 'solid' as const },
  { atomicNumber: 97, symbol: 'Bk', name: 'Berkelium', atomicWeight: null, representativeMass: 247, density: 14.78, phase: 'solid' as const },
  { atomicNumber: 98, symbol: 'Cf', name: 'Californium', atomicWeight: null, representativeMass: 251, density: 15.1, phase: 'solid' as const },
  { atomicNumber: 99, symbol: 'Es', name: 'Einsteinium', atomicWeight: null, representativeMass: 252, density: null, phase: 'solid' as const },
  { atomicNumber: 100, symbol: 'Fm', name: 'Fermium', atomicWeight: null, representativeMass: 257, density: null, phase: 'solid' as const },
  { atomicNumber: 101, symbol: 'Md', name: 'Mendelevium', atomicWeight: null, representativeMass: 258, density: null, phase: 'solid' as const },
  { atomicNumber: 102, symbol: 'No', name: 'Nobelium', atomicWeight: null, representativeMass: 259, density: null, phase: 'solid' as const },
  { atomicNumber: 103, symbol: 'Lr', name: 'Lawrencium', atomicWeight: null, representativeMass: 266, density: null, phase: 'solid' as const },
  { atomicNumber: 104, symbol: 'Rf', name: 'Rutherfordium', atomicWeight: null, representativeMass: 267, density: null, phase: 'solid' as const },
  { atomicNumber: 105, symbol: 'Db', name: 'Dubnium', atomicWeight: null, representativeMass: 268, density: null, phase: 'solid' as const },
  { atomicNumber: 106, symbol: 'Sg', name: 'Seaborgium', atomicWeight: null, representativeMass: 269, density: null, phase: 'solid' as const },
  { atomicNumber: 107, symbol: 'Bh', name: 'Bohrium', atomicWeight: null, representativeMass: 270, density: null, phase: 'solid' as const },
  { atomicNumber: 108, symbol: 'Hs', name: 'Hassium', atomicWeight: null, representativeMass: 269, density: null, phase: 'solid' as const },
  { atomicNumber: 109, symbol: 'Mt', name: 'Meitnerium', atomicWeight: null, representativeMass: 278, density: null, phase: 'solid' as const },
  { atomicNumber: 110, symbol: 'Ds', name: 'Darmstadtium', atomicWeight: null, representativeMass: 281, density: null, phase: 'solid' as const },
  { atomicNumber: 111, symbol: 'Rg', name: 'Roentgenium', atomicWeight: null, representativeMass: 282, density: null, phase: 'solid' as const },
  { atomicNumber: 112, symbol: 'Cn', name: 'Copernicium', atomicWeight: null, representativeMass: 285, density: null, phase: 'solid' as const },
  { atomicNumber: 113, symbol: 'Nh', name: 'Nihonium', atomicWeight: null, representativeMass: 286, density: null, phase: 'solid' as const },
  { atomicNumber: 114, symbol: 'Fl', name: 'Flerovium', atomicWeight: null, representativeMass: 289, density: null, phase: 'solid' as const },
  { atomicNumber: 115, symbol: 'Mc', name: 'Moscovium', atomicWeight: null, representativeMass: 290, density: null, phase: 'solid' as const },
  { atomicNumber: 116, symbol: 'Lv', name: 'Livermorium', atomicWeight: null, representativeMass: 293, density: null, phase: 'solid' as const },
  { atomicNumber: 117, symbol: 'Ts', name: 'Tennessine', atomicWeight: null, representativeMass: 294, density: null, phase: 'solid' as const },
  { atomicNumber: 118, symbol: 'Og', name: 'Oganesson', atomicWeight: null, representativeMass: 294, density: null, phase: 'gas' as const },
] as const;

export const ELEMENT_BY_SYMBOL: Readonly<Record<string, PeriodicElement>> =
  Object.fromEntries(PERIODIC_ELEMENTS.map((e) => [e.symbol, e]));

export function getElementAtomicMass(symbol: string): number {
  const el = ELEMENT_BY_SYMBOL[symbol];
  if (!el) throw new Error(`Unknown chemical element symbol: ${symbol}`);
  if (el.atomicWeight != null) return el.atomicWeight;
  if (el.representativeMass != null) return el.representativeMass;
  throw new Error(`No mass available for element: ${symbol}`);
}

export function hasStandardAtomicWeight(symbol: string): boolean {
  return ELEMENT_BY_SYMBOL[symbol]?.atomicWeight != null;
}
