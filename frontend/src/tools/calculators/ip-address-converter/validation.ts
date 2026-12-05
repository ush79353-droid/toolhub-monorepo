import { convertAddress } from './calculation';
import type {
  IpConverterInput,
  IpConverterResult,
  IpFieldErrors,
} from './types';

export function evaluateIpConverter(input: IpConverterInput): {
  errors: IpFieldErrors;
  result: IpConverterResult | null;
} {
  const errors: IpFieldErrors = {};
  if (input.address.trim() === '') {
    return { errors, result: null };
  }
  const converted = convertAddress(input.address, input.format);
  if ('error' in converted) {
    errors.address = converted.error;
    return { errors, result: null };
  }
  return { errors, result: converted.result };
}
