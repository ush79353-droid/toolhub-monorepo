import {
  convertBandwidthToBitsPerSecond,
  convertRTTToSeconds,
  generateBdpResult,
} from './calculation';
import type { BdpFieldErrors, BdpInput, BdpResult } from './types';

function parsePositive(
  raw: string,
  label: string,
  errors: BdpFieldErrors,
  key: keyof BdpFieldErrors
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (n < 0) {
    errors[key] = `${label} cannot be negative.`;
    return null;
  }
  if (!(n > 0)) {
    errors[key] = `${label} must be greater than zero.`;
    return null;
  }
  if (n > 1e18) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  return n;
}

export function evaluateBdp(input: BdpInput): {
  errors: BdpFieldErrors;
  result: BdpResult | null;
} {
  const errors: BdpFieldErrors = {};
  const bw = parsePositive(input.bandwidth, 'bandwidth', errors, 'bandwidth');
  const rtt = parsePositive(input.rtt, 'RTT', errors, 'rtt');

  if (bw == null || rtt == null || Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  const bps = convertBandwidthToBitsPerSecond(bw, input.bandwidthUnit);
  const seconds = convertRTTToSeconds(rtt, input.rttUnit);
  const result = generateBdpResult(bps, seconds, input.bdpUnit);

  if (!Number.isFinite(result.bdpBits)) {
    errors.form = 'Unable to calculate with the given values.';
    return { errors, result: null };
  }

  return { errors, result };
}
