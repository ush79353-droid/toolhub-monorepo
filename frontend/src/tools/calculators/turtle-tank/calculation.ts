import {
  GAL_TO_L,
  GALLONS_PER_INCH,
  IN_TO_CM,
  TURTLE_SPECIES,
  type TurtleTankInput,
  type TurtleTankResult,
} from './types';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

/**
 * Omni Turtle tank: tank_gallons = shell_length_inches × 10
 * Species dataset max sizes in inches; UI uses cm / liters.
 * https://www.omnicalculator.com/biology/turtle-tank
 */
export function calculateTurtleTank(input: TurtleTankInput): TurtleTankResult {
  const species = TURTLE_SPECIES.find((s) => s.id === input.speciesId);
  if (!species) throw new Error('Select a turtle species.');

  const t = input.lengthCm.trim();
  if (!t) throw new Error("Enter your turtle's length.");
  const lengthCm = Number(t);
  if (!Number.isFinite(lengthCm) || lengthCm <= 0) {
    throw new Error('Length must be a positive number of centimeters.');
  }

  const lengthIn = lengthCm / IN_TO_CM;
  const tankGallons = lengthIn * GALLONS_PER_INCH;
  const tankLiters = tankGallons * GAL_TO_L;
  const maxLengthCm = species.maxInches * IN_TO_CM;

  return {
    speciesName: species.name,
    maxLengthCm: round(maxLengthCm, 2),
    lengthIn: round(lengthIn, 4),
    tankGallons: round(tankGallons, 2),
    tankLiters: round(tankLiters, 2),
    interpretation: `Recommended tank ≈ ${round(tankLiters, 1)} L (~${round(tankGallons, 1)} gal) for a ${round(lengthCm, 1)} cm ${species.name}.`,
    sourceNote:
      'Omni Turtle tank: gallons = shell length (in) × 10; species adult maxima from Omni dataset.',
    disclaimer:
      'Minimum educational estimate — aquatic turtles need filtration, basking, and often larger tanks as adults.',
  };
}
