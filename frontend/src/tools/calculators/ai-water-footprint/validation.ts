import { calculateAiWaterFootprint } from './calculation';
import type {
  AiWaterFootprintFieldErrors,
  AiWaterFootprintInput,
  AiWaterFootprintResult,
} from './types';

export function validateAiWaterFootprintInput(input: AiWaterFootprintInput): {
  errors: AiWaterFootprintFieldErrors;
  result: AiWaterFootprintResult | null;
} {
  try {
    return { errors: {}, result: calculateAiWaterFootprint(input) };
  } catch (err) {
    return {
      errors: {
        form: err instanceof Error ? err.message : 'Invalid inputs.',
      },
      result: null,
    };
  }
}
