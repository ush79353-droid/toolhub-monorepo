import type {
  HouseScenarioResult,
  PassiveHouseSavingsInput,
  PassiveHouseSavingsResult,
} from './types';

const DISCLAIMER =
  'Modeled estimates only — local tariffs, climate, and build costs vary. Not a guarantee of savings or payback.';

function roundMoney(n: number): number {
  return Math.round(n * 100) / 100;
}

function roundYears(n: number): number {
  return Math.round(n * 100) / 100;
}

/** Omni Passive House Savings equations (PKR denomination). */
export function calculatePassiveHouseSavings(nums: {
  sizeM2: number;
  gasPricePkrPerM3: number;
  gasToKwh: number;
  regularConstrPerM2: number;
  regularEnergyPerM2: number;
  efficientExtraPct: number;
  efficientEnergyPerM2: number;
  passiveExtraPct: number;
  passiveEnergyPerM2: number;
}): PassiveHouseSavingsResult {
  const aBuilding = nums.regularConstrPerM2 * nums.sizeM2;
  const aEnergy = nums.regularEnergyPerM2 * nums.sizeM2;
  const aGas = aEnergy / nums.gasToKwh;
  const aHeat = nums.gasPricePkrPerM3 * aGas;

  const bBuilding = aBuilding * (1 + nums.efficientExtraPct / 100);
  const bEnergy = nums.efficientEnergyPerM2 * nums.sizeM2;
  const bGas = bEnergy / nums.gasToKwh;
  const bHeat = nums.gasPricePkrPerM3 * bGas;
  const bSavings = nums.gasPricePkrPerM3 * (aGas - bGas);
  const bBreak =
    bSavings > 0 ? (bBuilding - aBuilding) / bSavings : null;

  const cBuilding = aBuilding * (1 + nums.passiveExtraPct / 100);
  const cEnergy = nums.passiveEnergyPerM2 * nums.sizeM2;
  const cGas = cEnergy / nums.gasToKwh;
  const cHeat = nums.gasPricePkrPerM3 * cGas;
  const cSavings = nums.gasPricePkrPerM3 * (aGas - cGas);
  const cBreak =
    cSavings > 0 ? (cBuilding - aBuilding) / cSavings : null;

  const regular: HouseScenarioResult = {
    buildingCostPkr: roundMoney(aBuilding),
    heatingCostPkrPerYear: roundMoney(aHeat),
    gasDemandM3PerYear: roundMoney(aGas),
    energyDemandKwhPerYear: roundMoney(aEnergy),
  };

  const efficient: HouseScenarioResult = {
    buildingCostPkr: roundMoney(bBuilding),
    heatingCostPkrPerYear: roundMoney(bHeat),
    gasDemandM3PerYear: roundMoney(bGas),
    energyDemandKwhPerYear: roundMoney(bEnergy),
    annualSavingsPkr: roundMoney(bSavings),
    breakEvenYears: bBreak == null ? null : roundYears(bBreak),
  };

  const passive: HouseScenarioResult = {
    buildingCostPkr: roundMoney(cBuilding),
    heatingCostPkrPerYear: roundMoney(cHeat),
    gasDemandM3PerYear: roundMoney(cGas),
    energyDemandKwhPerYear: roundMoney(cEnergy),
    annualSavingsPkr: roundMoney(cSavings),
    breakEvenYears: cBreak == null ? null : roundYears(cBreak),
  };

  const payback =
    passive.breakEvenYears != null
      ? `Passive payback ≈ ${passive.breakEvenYears} years`
      : 'Passive payback unavailable (no annual heating savings)';

  return {
    regular,
    efficient,
    passive,
    interpretation: `${payback} at the entered PKR gas price (Omni model).`,
    disclaimer: DISCLAIMER,
  };
}

export function parsePassiveHouseSavingsInput(
  input: PassiveHouseSavingsInput,
): {
  ok: true;
  nums: Parameters<typeof calculatePassiveHouseSavings>[0];
} | {
  ok: false;
  field: keyof PassiveHouseSavingsInput;
  message: string;
} {
  const fields: (keyof PassiveHouseSavingsInput)[] = [
    'sizeM2',
    'gasPricePkrPerM3',
    'gasToKwh',
    'regularConstrPerM2',
    'regularEnergyPerM2',
    'efficientExtraPct',
    'efficientEnergyPerM2',
    'passiveExtraPct',
    'passiveEnergyPerM2',
  ];

  const parsed: Record<string, number> = {};
  for (const f of fields) {
    const raw = input[f].trim();
    if (raw === '') {
      return { ok: false, field: f, message: 'Enter a value.' };
    }
    const n = Number(raw);
    if (!Number.isFinite(n)) {
      return { ok: false, field: f, message: 'Enter a valid number.' };
    }
    parsed[f] = n;
  }

  if (parsed.sizeM2 <= 0) {
    return { ok: false, field: 'sizeM2', message: 'Size must be greater than 0.' };
  }
  if (parsed.gasPricePkrPerM3 < 0) {
    return {
      ok: false,
      field: 'gasPricePkrPerM3',
      message: 'Gas price cannot be negative.',
    };
  }
  if (parsed.gasToKwh <= 0) {
    return {
      ok: false,
      field: 'gasToKwh',
      message: 'Gas-to-energy factor must be greater than 0.',
    };
  }
  if (parsed.regularConstrPerM2 < 0) {
    return {
      ok: false,
      field: 'regularConstrPerM2',
      message: 'Construction cost cannot be negative.',
    };
  }
  for (const f of [
    'regularEnergyPerM2',
    'efficientEnergyPerM2',
    'passiveEnergyPerM2',
  ] as const) {
    if (parsed[f] < 0) {
      return { ok: false, field: f, message: 'Energy demand cannot be negative.' };
    }
  }
  for (const f of ['efficientExtraPct', 'passiveExtraPct'] as const) {
    if (parsed[f] < 0) {
      return {
        ok: false,
        field: f,
        message: 'Additional investment cannot be negative.',
      };
    }
  }

  return {
    ok: true,
    nums: parsed as Parameters<typeof calculatePassiveHouseSavings>[0],
  };
}
