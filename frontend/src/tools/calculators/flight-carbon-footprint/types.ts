export type FlightTrip = 'one_way' | 'return';

export interface FlightCarbonFootprintInput {
  durationHours: string;
  trip: FlightTrip;
  seatOccupancyPercent: string;
}

export interface FlightCarbonFootprintResult {
  co2Kg: number;
  yearlyAllowanceFraction: number;
  yearlyAllowancePercent: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type FlightCarbonFootprintFieldErrors = Partial<
  Record<keyof FlightCarbonFootprintInput | 'form', string>
>;

export function createDefaultInput(): FlightCarbonFootprintInput {
  return {
    durationHours: '2',
    trip: 'one_way',
    seatOccupancyPercent: '80',
  };
}

export function createEmptyInput(): FlightCarbonFootprintInput {
  return createDefaultInput();
}
