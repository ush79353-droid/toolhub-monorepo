export type BlockSizeMode = 'preset' | 'custom';

export type PresetBlockId =
  | '16x8'
  | '16x4'
  | '16x12'
  | '8x8'
  | '12x8'
  | '24x8';

/** Face height × width in cm (Omni US presets converted). */
export const PRESET_BLOCKS: Record<
  PresetBlockId,
  { heightCm: number; widthCm: number; label: string }
> = {
  '16x8': { heightCm: 20.32, widthCm: 40.64, label: '16″ × 8″ (standard)' },
  '16x4': { heightCm: 10.16, widthCm: 40.64, label: '16″ × 4″' },
  '16x12': { heightCm: 30.48, widthCm: 40.64, label: '16″ × 12″' },
  '8x8': { heightCm: 20.32, widthCm: 20.32, label: '8″ × 8″' },
  '12x8': { heightCm: 20.32, widthCm: 30.48, label: '12″ × 8″' },
  '24x8': { heightCm: 20.32, widthCm: 60.96, label: '24″ × 8″' },
};

export interface ConcreteBlockInput {
  wallHeightM: string;
  wallWidthM: string;
  wallAreaM2: string;
  sizeMode: BlockSizeMode;
  presetId: PresetBlockId;
  blockHeightCm: string;
  blockWidthCm: string;
  showMortar: boolean;
  pricePerBlockPkr: string;
}

export interface ConcreteBlockResult {
  wallAreaM2: number;
  blockAreaM2: number;
  blocksNeeded: number;
  mortarBags: number;
  pricePerBlockPkr: number | null;
  totalCostPkr: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type ConcreteBlockFieldErrors = Partial<
  Record<keyof ConcreteBlockInput | 'form', string>
>;

export function createDefaultInput(): ConcreteBlockInput {
  return {
    wallHeightM: '',
    wallWidthM: '',
    wallAreaM2: '',
    sizeMode: 'custom',
    presetId: '16x8',
    blockHeightCm: '',
    blockWidthCm: '',
    showMortar: false,
    pricePerBlockPkr: '',
  };
}

export function createEmptyInput(): ConcreteBlockInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: ConcreteBlockInput,
  b: ConcreteBlockInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
