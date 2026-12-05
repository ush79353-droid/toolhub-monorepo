import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  getRecommendedTipPercentage,
  type ServiceQuality,
} from './tip-policy';

export type { ServiceQuality };

export type YesNo = 'yes' | 'no';
export type CustomTipChoice = 'sure' | 'nah';

export const MODEL_NOTE =
  'Recommended tip = service base % + 3 pp when delivered. Custom tip overrides the recommendation without changing the policy table. Currency is a label only—no FX conversion.';

export const DISCLAIMER =
  'Tipping guidelines for planning—not legal advice or a universal cultural requirement. Local customs vary.';

export const GUIDANCE_NOTE =
  'Enter people and bill, pick service quality and delivery, then use the recommended tip or a custom %. Optionally split the total equally.';

export const DEFAULT_CURRENCY: SupportedCurrency = 'PKR';

export interface PizzaTipInput {
  billOpen: boolean;
  splitOpen: boolean;
  people: string;
  bill: string;
  currency: SupportedCurrency;
  service: ServiceQuality;
  delivered: YesNo;
  tipPercent: string;
  customTip: CustomTipChoice;
  splitEqually: YesNo;
}

export interface PizzaTipResult {
  people: number;
  bill: number;
  currency: SupportedCurrency;
  service: ServiceQuality;
  serviceLabel: string;
  delivered: boolean;
  recommendedPercent: number;
  tipPercent: number;
  tipAmount: number;
  total: number;
  splitEqually: boolean;
  costPerPerson: number | null;
  tipPerPerson: number | null;
  usingCustomTip: boolean;
  modelNote: string;
  disclaimer: string;
}

export type PizzaTipFieldErrors = {
  form?: string;
  people?: string;
  bill?: string;
  tipPercent?: string;
};

export function recommendedPercentFor(
  service: ServiceQuality,
  delivered: YesNo
): number {
  return getRecommendedTipPercentage(service, delivered === 'yes');
}

export function createEmptyInput(): PizzaTipInput {
  const service: ServiceQuality = 'good';
  const delivered: YesNo = 'no';
  return {
    billOpen: true,
    splitOpen: true,
    people: '2',
    bill: '1000',
    currency: DEFAULT_CURRENCY,
    service,
    delivered,
    tipPercent: String(recommendedPercentFor(service, delivered)),
    customTip: 'nah',
    splitEqually: 'yes',
  };
}

export function createBlankInput(): PizzaTipInput {
  const service: ServiceQuality = 'good';
  const delivered: YesNo = 'no';
  return {
    billOpen: true,
    splitOpen: true,
    people: '2',
    bill: '',
    currency: DEFAULT_CURRENCY,
    service,
    delivered,
    tipPercent: String(recommendedPercentFor(service, delivered)),
    customTip: 'nah',
    splitEqually: 'yes',
  };
}
