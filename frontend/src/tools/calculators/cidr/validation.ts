import {
  generateNetworkResults,
  generateRangeToCidrResult,
  ipv4ToUnsignedInteger,
  parseOctetQuad,
  validateCIDRPrefix,
} from './calculation';
import type {
  CidrFieldErrors,
  CidrInput,
  CidrResult,
} from './types';

export function evaluateCidr(input: CidrInput): {
  errors: CidrFieldErrors;
  result: CidrResult | null;
} {
  const errors: CidrFieldErrors = {};

  if (input.mode === 'cidr-to-range') {
    const emptyIp =
      !input.ip.o1.trim() &&
      !input.ip.o2.trim() &&
      !input.ip.o3.trim() &&
      !input.ip.o4.trim() &&
      !input.prefix.trim();
    if (emptyIp) return { errors, result: null };

    const ip = parseOctetQuad(input.ip);
    if (!ip.ok) {
      errors.ip = ip.error;
    }
    const prefix = validateCIDRPrefix(input.prefix);
    if (prefix == null) {
      errors.prefix =
        'CIDR prefix must be an integer from 0 to 32.';
    }
    if (errors.ip || errors.prefix || !ip.ok || prefix == null) {
      return { errors, result: null };
    }
    return {
      errors,
      result: generateNetworkResults(ip.octets, prefix),
    };
  }

  const emptyRange =
    !input.start.o1.trim() &&
    !input.start.o2.trim() &&
    !input.start.o3.trim() &&
    !input.start.o4.trim() &&
    !input.end.o1.trim() &&
    !input.end.o2.trim() &&
    !input.end.o3.trim() &&
    !input.end.o4.trim();
  if (emptyRange) return { errors, result: null };

  const start = parseOctetQuad(input.start);
  const end = parseOctetQuad(input.end);
  if (!start.ok) errors.start = start.error;
  if (!end.ok) errors.end = end.error;
  if (!start.ok || !end.ok) return { errors, result: null };

  const s = ipv4ToUnsignedInteger(start.octets);
  const e = ipv4ToUnsignedInteger(end.octets);
  if (s > e) {
    errors.form =
      'Start IP must be less than or equal to end IP.';
    return { errors, result: null };
  }

  return {
    errors,
    result: generateRangeToCidrResult(start.octets, end.octets),
  };
}
