import { calculateFlightCarbonFootprint } from './calculation';
import type {
  FlightCarbonFootprintFieldErrors,
  FlightCarbonFootprintInput,
  FlightCarbonFootprintResult,
} from './types';

export function validateFlightCarbonFootprintInput(
  input: FlightCarbonFootprintInput,
): {
  errors: FlightCarbonFootprintFieldErrors;
  result: FlightCarbonFootprintResult | null;
} {
  try {
    return { errors: {}, result: calculateFlightCarbonFootprint(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
