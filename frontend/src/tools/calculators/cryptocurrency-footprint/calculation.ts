import {
  HOUSEHOLD_KW,
  METALS,
  MINERS,
  MJ_PER_KWH,
  REGIONS,
} from './presets';
import type {
  CryptocurrencyFootprintInput,
  CryptocurrencyFootprintResult,
} from './types';

/**
 * Omni Cryptocurrency Footprint (Krause & Tolaymat 2018/2021 snapshots).
 * Internal energy intensities are MJ per US$1; UI shows kWh (/3.6).
 * power_MW = hash_rate × PE × 3600 × 2.78e-10
 * network_velocity ($/h) = rewards × price × 60 / block_min
 * energy_MJ/$ = 3600 × power_MW / network_velocity
 * https://www.omnicalculator.com/ecology/cryptocurrency-footprint
 */

export const SOURCE_NOTE =
  'Omni Cryptocurrency Footprint using Krause & Tolaymat mining/metal snapshot tables for 2018 and 2021 (not live market feeds).';

export const DISCLAIMER =
  'Historical footprint snapshot only — not investment advice and not a live energy or carbon inventory for today’s networks.';

function round(n: number, d: number): number {
  const f = 10 ** d;
  return Math.round(n * f) / f;
}

function parsePos(raw: string, label: string): number {
  const t = raw.trim().replace(/,/g, '');
  if (!t) throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n) || !(n > 0)) {
    throw new Error(`${label} must be positive.`);
  }
  return n;
}

function yearPick<T>(year: 2018 | 2021, a: T, b: T): T {
  return year === 2018 ? a : b;
}

export function calculateCryptocurrencyFootprint(
  input: CryptocurrencyFootprintInput,
): CryptocurrencyFootprintResult {
  const miner = MINERS.find((m) => m.id === input.minerId);
  if (!miner) throw new Error('Select a cryptocurrency network.');
  const metal = METALS.find((m) => m.id === input.metalId);
  if (!metal) throw new Error('Select a comparison metal.');
  const region = REGIONS.find((r) => r.id === input.regionId);
  if (!region) throw new Error('Select a region.');

  const year = input.year;
  const exchangePrice = parsePos(input.exchangePrice, 'exchange price');
  const marketPrice = parsePos(input.marketPrice, 'metal market price');
  const miningDurationDays = parsePos(
    input.miningDurationDays,
    'mining duration',
  );

  const hashRate = yearPick(year, miner.hr2018, miner.hr2021);
  const powerEfficiency = yearPick(year, miner.pe2018, miner.pe2021);
  const rewards = yearPick(year, miner.r2018, miner.r2021);
  const blockMin = yearPick(year, miner.tb2018, miner.tb2021);
  const extractionMjPerKg = yearPick(year, metal.a2018, metal.a2021);
  const co2PerKgMetal = yearPick(year, metal.co2kg2018, metal.co2kg2021);
  const yearlyMetalCo2 = yearPick(year, metal.yearly2018, metal.yearly2021);
  const co2PerKwh = yearPick(year, region.y2018, region.y2021);
  const socialCost = yearPick(year, region.scc2018, region.scc2021);

  const powerMw = hashRate * powerEfficiency * 3600 * 2.78e-10;
  const networkVelocity = (rewards * exchangePrice * 60) / blockMin;
  const energyCryptoMj = (3600 * powerMw) / networkVelocity;
  const energyMetalMj = extractionMjPerKg / marketPrice;
  const energyCryptoKwh = energyCryptoMj / MJ_PER_KWH;
  const energyMetalKwh = energyMetalMj / MJ_PER_KWH;
  const energyRatio = energyCryptoMj / energyMetalMj;
  const householdHours = energyCryptoKwh / HOUSEHOLD_KW;

  const energyPerCoinKwh =
    (powerMw * blockMin * 1000) / (60 * rewards);
  const co2PerCoin = co2PerKwh * energyPerCoinKwh;
  const co2CryptoPerDollar = co2PerCoin / exchangePrice;
  // Per-dollar metal CO₂: kg CO₂ / kg ÷ $/kg (Omni labeled equation mismatches units).
  const co2MetalPerDollar = co2PerKgMetal / marketPrice;
  const co2Ratio = co2CryptoPerDollar / co2MetalPerDollar;

  const coinsPerDay = (24 * 60 * rewards) / blockMin;
  const cumulativeCoins = coinsPerDay * miningDurationDays;
  const netCo2Tonnes = (co2PerCoin * cumulativeCoins) / 1000;
  const climateDamageMillion = netCo2Tonnes * socialCost * 1e-6;
  const climateDamagePerDollar =
    (climateDamageMillion * 1e6) / (cumulativeCoins * exchangePrice);

  let interpretation: string;
  if (input.mode === 'energy') {
    interpretation = `≈ ${round(energyCryptoKwh, 2)} kWh/$ for ${miner.network} vs ${round(energyMetalKwh, 4)} kWh/$ for ${metal.name} (${round(energyRatio, 1)}:1). ~${round(householdHours, 1)} household-hours at 1.2 kW. Snapshot year ${year}.`;
  } else if (input.mode === 'carbon') {
    interpretation = `≈ ${round(co2CryptoPerDollar, 4)} kg CO₂/$ crypto vs ${round(co2MetalPerDollar, 4)} kg CO₂/$ ${metal.name} (ratio ${round(co2Ratio, 2)}). Grid factor ${co2PerKwh} kg/kWh (${region.name}, ${year}).`;
  } else {
    interpretation = `Climate damage ≈ $${round(climateDamagePerDollar, 4)} per $1 of ${miner.name} mined over ${miningDurationDays} days (SCC $${socialCost}/t, ${region.name}, ${year}). Yearly metal CO₂ ref ${yearlyMetalCo2.toLocaleString()} t/y unused in $/$.`;
  }

  return {
    mode: input.mode,
    year,
    networkLabel: miner.network,
    metalName: metal.name,
    energyCryptoMjPerDollar: energyCryptoMj,
    energyMetalMjPerDollar: energyMetalMj,
    energyCryptoKwhPerDollar: round(energyCryptoKwh, 4),
    energyMetalKwhPerDollar: round(energyMetalKwh, 4),
    energyRatio: round(energyRatio, 2),
    householdHours: round(householdHours, 1),
    co2CryptoPerDollar: round(co2CryptoPerDollar, 6),
    co2MetalPerDollar: round(co2MetalPerDollar, 6),
    co2Ratio: round(co2Ratio, 4),
    climateDamagePerDollar: round(climateDamagePerDollar, 6),
    interpretation,
    sourceNote: SOURCE_NOTE,
    disclaimer: DISCLAIMER,
  };
}
