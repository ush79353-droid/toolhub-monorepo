export type WallpaperProjectType = 'rectangular' | 'custom-area';

export interface WallpaperInput {
  projectType: WallpaperProjectType;
  lengthM: string;
  widthM: string;
  heightM: string;
  roomSurfaceAreaM2: string;
  doorCount: string;
  doorHeightCm: string;
  doorWidthCm: string;
  totalDoorsAreaM2: string;
  windowCount: string;
  windowHeightCm: string;
  windowWidthCm: string;
  totalWindowsAreaM2: string;
  rollLengthM: string;
  rollWidthM: string;
  patternRepeatM: string;
  costPerRoll: string;
}

export interface WallpaperResult {
  grossAreaM2: number;
  doorsAreaM2: number;
  windowsAreaM2: number;
  netAreaM2: number;
  adjustedHeightM: number;
  adjustedRoomAreaM2: number;
  rolls: number;
  totalCost: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type WallpaperFieldErrors = Partial<
  Record<keyof WallpaperInput | 'form', string>
>;

export function createDefaultInput(): WallpaperInput {
  return {
    projectType: 'rectangular',
    lengthM: '',
    widthM: '',
    heightM: '',
    roomSurfaceAreaM2: '',
    doorCount: '',
    doorHeightCm: '200',
    doorWidthCm: '90',
    totalDoorsAreaM2: '',
    windowCount: '',
    windowHeightCm: '120',
    windowWidthCm: '90',
    totalWindowsAreaM2: '',
    rollLengthM: '',
    rollWidthM: '',
    patternRepeatM: '0.01',
    costPerRoll: '',
  };
}

export function createEmptyInput(): WallpaperInput {
  return {
    projectType: 'rectangular',
    lengthM: '',
    widthM: '',
    heightM: '',
    roomSurfaceAreaM2: '',
    doorCount: '',
    doorHeightCm: '',
    doorWidthCm: '',
    totalDoorsAreaM2: '',
    windowCount: '',
    windowHeightCm: '',
    windowWidthCm: '',
    totalWindowsAreaM2: '',
    rollLengthM: '',
    rollWidthM: '',
    patternRepeatM: '',
    costPerRoll: '',
  };
}

export function inputsEqual(a: WallpaperInput, b: WallpaperInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
