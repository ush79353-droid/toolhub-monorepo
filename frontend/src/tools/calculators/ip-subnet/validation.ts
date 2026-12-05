import {
  calculateSubnetDetails,
  parseCidr,
  validateIPv4,
  validateSubnetMask,
  subnetMaskToCIDR,
} from './calculation';
import type { SubFieldErrors, SubnetInput, SubnetResult } from './types';

export function evaluateSubnet(input: SubnetInput): {
  errors: SubFieldErrors;
  result: SubnetResult | null;
} {
  const errors: SubFieldErrors = {};

  if (input.ip.trim() === '' && input.cidr.trim() === '' && input.mask.trim() === '') {
    return { errors, result: null };
  }

  const octets = validateIPv4(input.ip);
  if (!octets) {
    errors.ip =
      input.ip.trim() === ''
        ? 'Please enter an IP address before calculating.'
        : 'Please enter a valid IPv4 address.';
  }

  let prefix: number | null = null;
  if (input.mode === 'cidr') {
    prefix = parseCidr(input.cidr);
    if (prefix == null) {
      errors.cidr = 'Please enter a CIDR prefix between 0 and 32.';
    }
  } else {
    const mask = validateSubnetMask(input.mask);
    if (mask == null) {
      errors.mask =
        input.mask.trim() === ''
          ? 'Please enter a valid subnet mask.'
          : 'The subnet mask is not contiguous (or invalid).';
    } else {
      prefix = subnetMaskToCIDR(mask);
    }
  }

  if (!octets || prefix == null || Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return {
    errors,
    result: calculateSubnetDetails(octets, prefix),
  };
}
