import type {
  FootprintMode,
  MetalId,
  MinerId,
  RegionId,
  SnapshotYear,
} from './presets';

export type { FootprintMode, MetalId, MinerId, RegionId, SnapshotYear };

export interface CryptocurrencyFootprintInput {
  mode: FootprintMode;
  minerId: MinerId | '';
  year: SnapshotYear;
  exchangePrice: string;
  metalId: MetalId | '';
  marketPrice: string;
  regionId: RegionId | '';
  miningDurationDays: string;
}

export interface CryptocurrencyFootprintResult {
  mode: FootprintMode;
  year: SnapshotYear;
  networkLabel: string;
  metalName: string;
  energyCryptoMjPerDollar: number;
  energyMetalMjPerDollar: number;
  energyCryptoKwhPerDollar: number;
  energyMetalKwhPerDollar: number;
  energyRatio: number;
  householdHours: number;
  co2CryptoPerDollar: number | null;
  co2MetalPerDollar: number | null;
  co2Ratio: number | null;
  climateDamagePerDollar: number | null;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CryptocurrencyFootprintFieldErrors = Partial<
  Record<keyof CryptocurrencyFootprintInput | 'form', string>
>;

export function createDefaultInput(): CryptocurrencyFootprintInput {
  return {
    mode: 'energy',
    minerId: 'btc',
    year: 2021,
    exchangePrice: '67562',
    metalId: 'copper',
    marketPrice: '6.23',
    regionId: 'global',
    miningDurationDays: '7',
  };
}

export function createEmptyInput(): CryptocurrencyFootprintInput {
  return createDefaultInput();
}
