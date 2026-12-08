import type { MileageFieldErrors, MileageInput } from './types';

export function validateLocations(input: MileageInput): MileageFieldErrors {
  const errors: MileageFieldErrors = {};
  const fromText = (input.fromPlace?.label || input.fromQuery).trim();
  const toText = (input.toPlace?.label || input.toQuery).trim();

  if (!fromText) errors.from = 'Enter a starting location.';
  if (!toText) errors.to = 'Enter a destination.';

  if (
    fromText &&
    toText &&
    fromText.toLowerCase() === toText.toLowerCase() &&
    input.fromPlace &&
    input.toPlace &&
    Math.abs(input.fromPlace.lat - input.toPlace.lat) < 1e-6 &&
    Math.abs(input.fromPlace.lon - input.toPlace.lon) < 1e-6
  ) {
    errors.form = 'Starting location and destination must be different.';
  }

  return errors;
}

export function toRouteRequestBody(input: MileageInput) {
  return {
    from: input.fromPlace
      ? {
          label: input.fromPlace.label,
          lat: input.fromPlace.lat,
          lon: input.fromPlace.lon,
          query: input.fromQuery,
        }
      : {
          label: input.fromQuery.trim(),
          query: input.fromQuery.trim(),
          lat: null,
          lon: null,
        },
    to: input.toPlace
      ? {
          label: input.toPlace.label,
          lat: input.toPlace.lat,
          lon: input.toPlace.lon,
          query: input.toQuery,
        }
      : {
          label: input.toQuery.trim(),
          query: input.toQuery.trim(),
          lat: null,
          lon: null,
        },
  };
}
