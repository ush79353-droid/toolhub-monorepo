import type { ActivityId, InitialRoomState, RoomTypeId } from './presets';

export type { ActivityId, InitialRoomState, RoomTypeId };

export interface Co2BreathingEmissionInput {
  roomTypeId: RoomTypeId | '';
  customAch: string;
  activityId: ActivityId | '';
  population: string;
  initialState: InitialRoomState;
  durationHours: string;
  outdoorPercent: string;
  lengthM: string;
  widthM: string;
  heightM: string;
}

export interface Co2BreathingEmissionResult {
  floorAreaM2: number;
  volumeM3: number;
  ach: number;
  maxRecommendedPeople: number;
  crowded: boolean;
  concentrationMinFraction: number;
  concentrationMaxFraction: number;
  concentrationMinPercent: number;
  concentrationMaxPercent: number;
  concentrationMinPpm: number;
  concentrationMaxPpm: number;
  abovePel5000: boolean;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type Co2BreathingEmissionFieldErrors = Partial<
  Record<keyof Co2BreathingEmissionInput | 'form', string>
>;

export function createDefaultInput(): Co2BreathingEmissionInput {
  return {
    roomTypeId: 'office',
    customAch: '',
    activityId: 'regular',
    population: '1',
    initialState: 'empty',
    durationHours: '8',
    outdoorPercent: '0.04',
    lengthM: '5',
    widthM: '4',
    heightM: '3',
  };
}

export function createEmptyInput(): Co2BreathingEmissionInput {
  return createDefaultInput();
}
