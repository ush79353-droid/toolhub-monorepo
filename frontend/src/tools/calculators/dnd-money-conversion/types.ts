/**
 * DnD Money Conversion — CP/SP/EP/GP/PP using copper as the canonical base.
 * Educational 5e-style exchange ratios (not real-world currency).
 */

export type DndCoin = 'cp' | 'sp' | 'ep' | 'gp' | 'pp';

export type DndMode = 'convert' | 'exchange' | 'split';

/** Copper-piece base value for each denomination. */
export const COIN_BASE_CP: Record<DndCoin, number> = {
  cp: 1,
  sp: 10,
  ep: 50,
  gp: 100,
  pp: 1000,
};

export const COIN_ORDER: readonly DndCoin[] = [
  'cp',
  'sp',
  'ep',
  'gp',
  'pp',
];

export const COIN_LABELS: Record<DndCoin, string> = {
  cp: 'Copper pieces (CP)',
  sp: 'Silver pieces (SP)',
  ep: 'Electrum pieces (EP)',
  gp: 'Gold pieces (GP)',
  pp: 'Platinum pieces (PP)',
};

export const COIN_SHORT: Record<DndCoin, string> = {
  cp: 'CP',
  sp: 'SP',
  ep: 'EP',
  gp: 'GP',
  pp: 'PP',
};

export const MODE_OPTIONS: readonly {
  value: DndMode;
  label: string;
  description: string;
}[] = [
  {
    value: 'convert',
    label: 'Convert coins',
    description:
      'Convert one coin denomination into other DnD coin denominations.',
  },
  {
    value: 'exchange',
    label: 'Exchange coins',
    description: 'Exchange one denomination for another.',
  },
  {
    value: 'split',
    label: 'Split money between players',
    description: 'Divide the total party money equally among multiple players.',
  },
];

export const MODEL_NOTE =
  'All conversions use copper pieces as the base unit: CP=1, SP=10, EP=50, GP=100, PP=1000. Intermediate math stays exact; display rounds only for presentation. Fractional coin amounts are allowed in exchange/convert views; split mode also reports leftover copper after integer division.';

export const DISCLAIMER =
  'Educational Dungeons & Dragons coin helper based on the classic five-denomination exchange table—not financial advice, and not every campaign’s house rules.';

export const GUIDANCE_NOTE =
  'Choose a mode, enter coin amounts (or an exchange), and results update automatically. Split mode shows each player’s copper share and any leftover coins.';

export interface CoinPurse {
  cp: string;
  sp: string;
  ep: string;
  gp: string;
  pp: string;
}

export interface DndMoneyInput {
  modeOpen: boolean;
  mode: DndMode;
  convert: CoinPurse;
  exchangeAmount: string;
  exchangeFrom: DndCoin;
  exchangeTo: DndCoin;
  split: CoinPurse;
  players: string;
}

export interface CoinAmounts {
  cp: number;
  sp: number;
  ep: number;
  gp: number;
  pp: number;
}

export interface ConvertResult {
  mode: 'convert';
  totalCp: number;
  equivalents: CoinAmounts;
  summaryLines: string[];
}

export interface ExchangeResult {
  mode: 'exchange';
  amount: number;
  from: DndCoin;
  to: DndCoin;
  result: number;
  ratioLabel: string;
  summaryLines: string[];
}

export interface SplitResult {
  mode: 'split';
  totalCp: number;
  players: number;
  /** Exact copper per player (may be fractional). */
  perPlayerCpExact: number;
  /** Floor copper per player for physical coins. */
  perPlayerCpFloor: number;
  remainderCp: number;
  /** Greedy denomination bag for the floor share. */
  perPlayerCoins: CoinAmounts;
  remainderCoins: CoinAmounts;
  summaryLines: string[];
}

export type DndMoneyResult = ConvertResult | ExchangeResult | SplitResult;

export type DndMoneyFieldErrors = {
  form?: string;
  cp?: string;
  sp?: string;
  ep?: string;
  gp?: string;
  pp?: string;
  exchangeAmount?: string;
  players?: string;
};

function emptyPurse(): CoinPurse {
  return { cp: '', sp: '', ep: '', gp: '', pp: '' };
}

export function createEmptyInput(): DndMoneyInput {
  return {
    modeOpen: true,
    mode: 'convert',
    convert: { cp: '', sp: '', ep: '', gp: '10', pp: '' },
    exchangeAmount: '10',
    exchangeFrom: 'gp',
    exchangeTo: 'sp',
    split: { cp: '', sp: '', ep: '', gp: '100', pp: '' },
    players: '4',
  };
}

export function createBlankInput(): DndMoneyInput {
  return {
    modeOpen: true,
    mode: 'convert',
    convert: emptyPurse(),
    exchangeAmount: '',
    exchangeFrom: 'gp',
    exchangeTo: 'sp',
    split: emptyPurse(),
    players: '',
  };
}
