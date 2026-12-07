export type CrateClearanceId = 'small' | 'medium' | 'large';

export const CLEARANCES: Record<
  CrateClearanceId,
  { cm: number; label: string }
> = {
  small: { cm: 5.1, label: '2 in / 5.1 cm (small dog)' },
  medium: { cm: 7.6, label: '3 in / 7.6 cm (medium dog)' },
  large: { cm: 10.2, label: '4 in / 10.2 cm (big dog)' },
};

export interface DogCrateSizeInput {
  heightCm: string;
  lengthCm: string;
  clearanceId: CrateClearanceId;
}

export interface DogCrateSizeResult {
  clearanceCm: number;
  minHeightCm: number;
  minLengthCm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type DogCrateSizeFieldErrors = Partial<
  Record<keyof DogCrateSizeInput | 'form', string>
>;

export function createDefaultInput(): DogCrateSizeInput {
  return {
    heightCm: '',
    lengthCm: '',
    clearanceId: 'medium',
  };
}

export function createEmptyInput(): DogCrateSizeInput {
  return createDefaultInput();
}
