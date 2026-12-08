/** Omni PHEV model table (range mi, gas MPG, kWh/100 mi). */

export interface PhevCarPreset {
  id: string;
  name: string;
  rangeMi: number;
  mpgGasOnly: number;
  kwhPer100Mi: number;
}

export const PHEV_CARS: readonly PhevCarPreset[] = [
  { id: 'audi-a3', name: 'Audi A3 E-Tron', rangeMi: 16, mpgGasOnly: 34, kwhPer100Mi: 41 },
  { id: 'bmw-330e', name: 'BMW 330e', rangeMi: 22, mpgGasOnly: 31, kwhPer100Mi: 47 },
  { id: 'bmw-740e', name: 'BMW 740e', rangeMi: 14, mpgGasOnly: 27, kwhPer100Mi: 52 },
  { id: 'bmw-i8', name: 'BMW i8', rangeMi: 15, mpgGasOnly: 28, kwhPer100Mi: 43 },
  { id: 'bmw-x5', name: 'BMW X5 xdrive40e', rangeMi: 13, mpgGasOnly: 24, kwhPer100Mi: 59 },
  {
    id: 'volt-1',
    name: 'Chevrolet Volt (1st generation)',
    rangeMi: 38,
    mpgGasOnly: 37,
    kwhPer100Mi: 35,
  },
  {
    id: 'volt-2',
    name: 'Chevrolet Volt (2nd generation)',
    rangeMi: 53,
    mpgGasOnly: 42,
    kwhPer100Mi: 31,
  },
  {
    id: 'pacifica',
    name: 'Chrysler Pacifica Plug-in Hybrid',
    rangeMi: 30,
    mpgGasOnly: 32,
    kwhPer100Mi: 40,
  },
  { id: 'c-max', name: 'Ford C-Max Energi', rangeMi: 19, mpgGasOnly: 38, kwhPer100Mi: 35 },
  { id: 'fusion', name: 'Ford Fusion Energi', rangeMi: 21, mpgGasOnly: 38, kwhPer100Mi: 35 },
  {
    id: 'sonata',
    name: 'Hyundai Sonata Plug-in Hybrid',
    rangeMi: 27,
    mpgGasOnly: 40,
    kwhPer100Mi: 34,
  },
  { id: 'optima', name: 'Kia Optima PHEV', rangeMi: 29, mpgGasOnly: 40, kwhPer100Mi: 33 },
  { id: 'c350e', name: 'Mercedes C350e', rangeMi: 20, mpgGasOnly: 30, kwhPer100Mi: 56 },
  { id: 's550e', name: 'Mercedes S550e', rangeMi: 20, mpgGasOnly: 26, kwhPer100Mi: 59 },
  {
    id: 'gle550e',
    name: 'Mercedes-Benz GLE550e',
    rangeMi: 19,
    mpgGasOnly: 21,
    kwhPer100Mi: 69,
  },
  {
    id: 'outlander',
    name: 'Mitsubishi Outlander PHEV',
    rangeMi: 32,
    mpgGasOnly: 51.4,
    kwhPer100Mi: 31,
  },
  {
    id: 'cayenne',
    name: 'Porsche Cayenne S E-Hybrid',
    rangeMi: 14,
    mpgGasOnly: 22,
    kwhPer100Mi: 71,
  },
  {
    id: 'panamera',
    name: 'Porsche Panamera S E-Hybrid',
    rangeMi: 16,
    mpgGasOnly: 25,
    kwhPer100Mi: 52,
  },
  { id: '918', name: 'Porsche 918 Spyder', rangeMi: 12, mpgGasOnly: 22, kwhPer100Mi: 50 },
  {
    id: 'prius-prime',
    name: 'Toyota Prius Prime',
    rangeMi: 25,
    mpgGasOnly: 54,
    kwhPer100Mi: 25,
  },
  { id: 'xc90', name: 'Volvo XC90 T8', rangeMi: 17, mpgGasOnly: 22.5, kwhPer100Mi: 60 },
  { id: 'custom', name: 'Custom', rangeMi: 25, mpgGasOnly: 54, kwhPer100Mi: 25 },
] as const;

export type PhevCarId = (typeof PHEV_CARS)[number]['id'];

export const DEFAULT_CAR_ID: PhevCarId = 'prius-prime';

export function findPhevCar(id: string): PhevCarPreset | undefined {
  return PHEV_CARS.find((c) => c.id === id);
}

/** US gallons gasoline energy equivalent (EPA). */
export const KWH_PER_GALLON_EQ = 33.7;

export const KM_PER_MI = 1.609344;
export const L_PER_US_GAL = 3.785411784;
/** Exact factor: L/100km = 235.214583 / mpg (US). */
export const MPG_TO_L100_FACTOR = 235.214583;

export function miToKm(mi: number): number {
  return mi * KM_PER_MI;
}

export function kmToMi(km: number): number {
  return km / KM_PER_MI;
}

export function mpgToL100(mpg: number): number {
  return MPG_TO_L100_FACTOR / mpg;
}

export function l100ToMpg(l100: number): number {
  return MPG_TO_L100_FACTOR / l100;
}

export function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

export function round2(n: number): number {
  return Math.round(n * 100) / 100;
}
