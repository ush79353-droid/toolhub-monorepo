/** Omni room ACH and activity CO₂ emission rates (m³/h per person). */

export const ROOM_TYPES = [
  { id: 'bedroom', name: 'Bedroom', ach: 5 },
  { id: 'basement', name: 'Basement', ach: 3 },
  { id: 'bathroom', name: 'Bathroom', ach: 6 },
  { id: 'living', name: 'Living room', ach: 6 },
  { id: 'kitchen', name: 'Kitchen', ach: 7 },
  { id: 'laundry', name: 'Laundry room', ach: 8 },
  { id: 'office', name: 'Business office', ach: 6 },
  { id: 'canteen', name: 'Canteen', ach: 7 },
  { id: 'conference', name: 'Conference room', ach: 8 },
  { id: 'classroom', name: 'Classroom', ach: 6 },
  { id: 'medical', name: 'Medical procedure office', ach: 9 },
  { id: 'copy', name: 'Copy room', ach: 10 },
  { id: 'computer', name: 'Main computer room', ach: 10 },
  { id: 'bank', name: 'Bank', ach: 4 },
  { id: 'gym', name: 'Gymnasium', ach: 6 },
  { id: 'theatre', name: 'Theatre or auditorium', ach: 10 },
  { id: 'restroom', name: 'Public restroom', ach: 10 },
  { id: 'waiting', name: 'Waiting room', ach: 4 },
  { id: 'smoking', name: 'Smoking area', ach: 14 },
  { id: 'bar', name: 'Bar', ach: 15 },
  { id: 'unventilated', name: 'Unventilated room', ach: 1e-8 },
  { id: 'custom', name: 'Enter a custom air changes per hour value', ach: null },
] as const;

export type RoomTypeId = (typeof ROOM_TYPES)[number]['id'];

export const ACTIVITIES = [
  {
    id: 'sleep',
    name: 'sleep',
    minCo2EmM3h: 0.013,
    maxCo2EmM3h: 0.013,
  },
  {
    id: 'rest',
    name: 'rest',
    minCo2EmM3h: 0.02,
    maxCo2EmM3h: 0.02,
  },
  {
    id: 'regular',
    name: 'regular non-strenuous work',
    minCo2EmM3h: 0.08,
    maxCo2EmM3h: 0.13,
  },
  {
    id: 'intensive',
    name: 'intensive work',
    minCo2EmM3h: 0.33,
    maxCo2EmM3h: 0.38,
  },
] as const;

export type ActivityId = (typeof ACTIVITIES)[number]['id'];

export type InitialRoomState = 'empty' | 'occupied';

/** Omni “empty-room” baseline concentration (volume fraction) before prior stay. */
export const C_NOT_FRACTION = 0.001;

/** Omni k for initialRoomState. */
export const INITIAL_K: Record<InitialRoomState, number> = {
  empty: 0.001,
  occupied: 1,
};
