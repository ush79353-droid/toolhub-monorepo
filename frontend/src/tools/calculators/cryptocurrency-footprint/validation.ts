import { calculateCryptocurrencyFootprint } from './calculation';
import type {
  CryptocurrencyFootprintFieldErrors,
  CryptocurrencyFootprintInput,
  CryptocurrencyFootprintResult,
} from './types';

export function validateCryptocurrencyFootprintInput(
  input: CryptocurrencyFootprintInput,
): {
  errors: CryptocurrencyFootprintFieldErrors;
  result: CryptocurrencyFootprintResult | null;
} {
  try {
    return { errors: {}, result: calculateCryptocurrencyFootprint(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
