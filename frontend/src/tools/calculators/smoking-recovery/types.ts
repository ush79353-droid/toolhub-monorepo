export type Sex = 'female' | 'male';

export interface SmokingRecoveryCountry {
  readonly code: string;
  readonly name: string;
  /** UN DESA WPP 2024 e0 approximations (years). */
  readonly lifeExpectancyFemale: number;
  readonly lifeExpectancyMale: number;
}

export interface SmokingRecoveryInput {
  countryCode: string;
  sex: Sex;
  ageRaw: string;
  cigarettesPerDayRaw: string;
  yearsSmokedRaw: string;
  quitDateIso: string;
}

export interface LifeGainParts {
  years: number;
  months: number;
  days: number;
  totalYears: number;
}

export interface SmokingRecoveryResult {
  packYears: number;
  lifeGain: LifeGainParts | null;
  lifeGainUnavailableReason: 'missing_country' | null;
  countryLifeExpectancy: number | null;
  heartRateDropIso: string;
  anxietyPeakIso: string;
  symptomsDiminishIso: string;
  symptomsDisappearIso: string;
  lungCancerHalfYear: number;
  heartDiseaseYear: number;
  pancreaticCancerYear: number;
  diabetesRiskYear: number;
  toothLossLowerYear: number;
  toothLossDropsYear: number;
}

export type SmokingRecoveryFieldErrors = {
  form?: string;
  countryCode?: string;
  ageRaw?: string;
  cigarettesPerDayRaw?: string;
  yearsSmokedRaw?: string;
  quitDateIso?: string;
};

export function todayIsoLocal(now = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function createEmptyInput(): SmokingRecoveryInput {
  return {
    countryCode: '',
    sex: 'female',
    ageRaw: '',
    cigarettesPerDayRaw: '',
    yearsSmokedRaw: '',
    quitDateIso: '',
  };
}

export function createDefaultInput(now = new Date()): SmokingRecoveryInput {
  return {
    countryCode: '',
    sex: 'female',
    ageRaw: '',
    cigarettesPerDayRaw: '',
    yearsSmokedRaw: '',
    quitDateIso: todayIsoLocal(now),
  };
}

export function inputsEqual(
  a: SmokingRecoveryInput,
  b: SmokingRecoveryInput,
): boolean {
  return (
    a.countryCode === b.countryCode &&
    a.sex === b.sex &&
    a.ageRaw === b.ageRaw &&
    a.cigarettesPerDayRaw === b.cigarettesPerDayRaw &&
    a.yearsSmokedRaw === b.yearsSmokedRaw &&
    a.quitDateIso === b.quitDateIso
  );
}
