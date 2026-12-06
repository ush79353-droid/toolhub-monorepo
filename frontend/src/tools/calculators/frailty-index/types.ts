/** Rockwood cumulative deficit frailty index — deficit count ratio (educational). */

export const FRAILTY_DEFICIT_ITEMS = [
  { key: 'eyesight', label: 'Eyesight problems' },
  { key: 'hearing', label: 'Hearing problems' },
  { key: 'helpToEat', label: 'Help to eat' },
  { key: 'helpToDress', label: 'Help to dress' },
  { key: 'appearanceCare', label: 'Ability to take care of appearance' },
  { key: 'helpToWalk', label: 'Help to walk' },
  { key: 'helpBed', label: 'Help to get in and out of bed' },
  { key: 'helpBathroom', label: 'Help to go to the bathroom' },
  { key: 'helpBath', label: 'Help to take a bath or shower' },
  { key: 'helpTelephone', label: 'Help to use the telephone' },
  { key: 'helpTravel', label: 'Help to travel beyond walking distance' },
  { key: 'helpShopping', label: 'Help with shopping' },
  { key: 'helpMeals', label: 'Help to prepare own meals' },
  { key: 'helpHousework', label: 'Help to do housework' },
  { key: 'medications', label: 'Ability to take medications' },
  { key: 'handleMoney', label: 'Ability to handle own money' },
  { key: 'selfRatedHealth', label: 'Poor self-rated health' },
  { key: 'activityTroubles', label: 'Health troubles prevent normal activities' },
  { key: 'livesAlone', label: 'Lives alone' },
  { key: 'cough', label: 'Having a cough' },
  { key: 'tired', label: 'Feeling tired' },
  { key: 'nasalCongestion', label: 'Nose stuffed up or sneezing' },
  { key: 'hypertension', label: 'High blood pressure' },
  { key: 'heartCirculation', label: 'Heart and circulation problems' },
  { key: 'stroke', label: 'Stroke or effects of stroke' },
  { key: 'arthritis', label: 'Arthritis or rheumatism' },
  { key: 'parkinsons', label: "Parkinson's disease" },
  { key: 'eyeTrouble', label: 'Eye trouble' },
  { key: 'earTrouble', label: 'Ear trouble' },
  { key: 'dentalProblems', label: 'Dental problems' },
  { key: 'chestProblems', label: 'Chest problems' },
  { key: 'stomachTrouble', label: 'Trouble with stomach' },
  { key: 'kidneyTrouble', label: 'Kidney trouble' },
  { key: 'bladderControl', label: 'Losing control of bladder' },
  { key: 'bowelControl', label: 'Losing control of bowels' },
  { key: 'diabetes', label: 'Diabetes' },
  { key: 'feetAnkles', label: 'Trouble with feet or ankles' },
  { key: 'skinProblems', label: 'Skin problems' },
  { key: 'fractures', label: 'Fractures' },
  { key: 'nerveTrouble', label: 'Trouble with nerves' },
] as const;

export type FrailtyDeficitKey = (typeof FRAILTY_DEFICIT_ITEMS)[number]['key'];

export type DeficitAnswer = 'yes' | 'no' | '';

export type FrailtyIndexInput = {
  showSampleQuestionnaire: boolean;
  /** Manual numerator; synced from questionnaire when sample mode is on. */
  deficitsPresent: string;
  /** Manual denominator; synced from questionnaire when sample mode is on. */
  deficitsMeasured: string;
  questionnaire: Record<FrailtyDeficitKey, DeficitAnswer>;
};

export interface FrailtyIndexResult {
  frailtyIndex: number;
  formattedFrailtyIndex: string;
  formattedPercent: string;
  deficitsPresent: number;
  deficitsMeasured: number;
  sourceNote: string;
  disclaimer: string;
}

export type FrailtyFieldErrors = {
  deficitsPresent?: string;
  deficitsMeasured?: string;
  form?: string;
};

export function createEmptyQuestionnaire(): Record<FrailtyDeficitKey, DeficitAnswer> {
  const q = {} as Record<FrailtyDeficitKey, DeficitAnswer>;
  for (const { key } of FRAILTY_DEFICIT_ITEMS) {
    q[key] = '';
  }
  return q;
}

export function createDefaultInput(): FrailtyIndexInput {
  return {
    showSampleQuestionnaire: false,
    deficitsPresent: '',
    deficitsMeasured: '',
    questionnaire: createEmptyQuestionnaire(),
  };
}

export function createEmptyInput(): FrailtyIndexInput {
  return createDefaultInput();
}

export function inputsEqual(a: FrailtyIndexInput, b: FrailtyIndexInput): boolean {
  if (
    a.showSampleQuestionnaire !== b.showSampleQuestionnaire ||
    a.deficitsPresent !== b.deficitsPresent ||
    a.deficitsMeasured !== b.deficitsMeasured
  ) {
    return false;
  }
  for (const { key } of FRAILTY_DEFICIT_ITEMS) {
    if (a.questionnaire[key] !== b.questionnaire[key]) return false;
  }
  return true;
}