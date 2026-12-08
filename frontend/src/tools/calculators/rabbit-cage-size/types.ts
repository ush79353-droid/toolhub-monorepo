export type RabbitSizeMode = 'small' | 'large' | 'custom';

export interface RabbitCageSizeInput {
  mode: RabbitSizeMode;
  hopCm: string;
  widthCm: string;
  heightCm: string;
}

export interface RabbitCageSizeResult {
  lengthCm: number;
  widthCm: number;
  heightCm: number;
  areaM2: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type RabbitCageSizeFieldErrors = Partial<
  Record<keyof RabbitCageSizeInput | 'form', string>
>;

/** Omni dataset: width, hop, height (cm) for Small / Large. */
export const RABBIT_PRESETS: Record<
  Exclude<RabbitSizeMode, 'custom'>,
  { hopCm: number; widthCm: number; heightCm: number }
> = {
  small: { widthCm: 60, hopCm: 45, heightCm: 60 },
  large: { widthCm: 90, hopCm: 60, heightCm: 90 },
};

export function createDefaultInput(): RabbitCageSizeInput {
  const p = RABBIT_PRESETS.large;
  return {
    mode: 'large',
    hopCm: String(p.hopCm),
    widthCm: String(p.widthCm),
    heightCm: String(p.heightCm),
  };
}

export function createEmptyInput(): RabbitCageSizeInput {
  return { mode: 'large', hopCm: '', widthCm: '', heightCm: '' };
}
