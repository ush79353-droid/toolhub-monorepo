/**
 * Medical oxygen cylinder reference data for duration estimates.
 *
 * Letter-tank capacities and conversion factors follow the commonly published
 * respiratory-therapy chart used by educational calculators (C–K), matching
 * the E-cylinder 680 L label in the product reference. Values vary by
 * manufacturer and fill pressure — treat as planning estimates only.
 *
 * M60 capacity is from Catalina aluminium M60 (~1,699 L); conversion factor ≈
 * capacity ÷ typical full pressure (~2,200 psi) ≈ 0.77 L/psi.
 */

export type TankCode =
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'M'
  | 'M60'
  | 'H'
  | 'J'
  | 'K';

export interface TankConfig {
  tankCode: TankCode;
  capacityLiters: number;
  conversionFactor: number;
  displayLabel: string;
  /** Typical service / full pressure used for documentation (psi). */
  typicalFullPsi: number;
}

export const OXYGEN_TANKS: readonly TankConfig[] = [
  {
    tankCode: 'C',
    capacityLiters: 170,
    conversionFactor: 0.085,
    displayLabel: 'C (170 L)',
    typicalFullPsi: 2000,
  },
  {
    tankCode: 'D',
    capacityLiters: 340,
    conversionFactor: 0.16,
    displayLabel: 'D (340 L)',
    typicalFullPsi: 2000,
  },
  {
    tankCode: 'E',
    capacityLiters: 680,
    conversionFactor: 0.28,
    displayLabel: 'E (680 L)',
    typicalFullPsi: 2000,
  },
  {
    tankCode: 'F',
    capacityLiters: 1360,
    conversionFactor: 0.68,
    displayLabel: 'F (1360 L)',
    typicalFullPsi: 2000,
  },
  {
    tankCode: 'M',
    capacityLiters: 3200,
    conversionFactor: 1.56,
    displayLabel: 'M (3200 L)',
    typicalFullPsi: 2000,
  },
  {
    tankCode: 'M60',
    capacityLiters: 1699,
    conversionFactor: 0.77,
    displayLabel: 'M60 (1699 L)',
    typicalFullPsi: 2200,
  },
  {
    tankCode: 'H',
    capacityLiters: 6600,
    conversionFactor: 3.14,
    displayLabel: 'H (6600 L)',
    typicalFullPsi: 2200,
  },
  {
    tankCode: 'J',
    capacityLiters: 6800,
    conversionFactor: 3.4,
    displayLabel: 'J (6800 L)',
    typicalFullPsi: 2200,
  },
  {
    tankCode: 'K',
    capacityLiters: 7100,
    conversionFactor: 3.55,
    displayLabel: 'K (7100 L)',
    typicalFullPsi: 2200,
  },
] as const;

export const DEFAULT_TANK_CODE: TankCode = 'E';

export function getTankConfiguration(code: TankCode): TankConfig {
  const tank = OXYGEN_TANKS.find((t) => t.tankCode === code);
  if (!tank) throw new Error(`Unknown tank size: ${code}`);
  return tank;
}

export function isTankCode(value: string): value is TankCode {
  return OXYGEN_TANKS.some((t) => t.tankCode === value);
}
