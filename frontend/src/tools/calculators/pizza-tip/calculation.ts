import { formatCurrencyValue } from '@/tools/shared/currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { roundMoneyAmount } from '@/tools/shared/convert-currency';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type PizzaTipResult,
  type ServiceQuality,
} from './types';
import { SERVICE_OPTIONS, getRecommendedTipPercentage } from './tip-policy';

export function calculateTipAmount(
  bill: number,
  tipPercent: number
): number {
  return bill * (tipPercent / 100);
}

export function calculateTotalBill(bill: number, tipAmount: number): number {
  return bill + tipAmount;
}

export function calculateCostPerPerson(
  total: number,
  people: number
): number {
  if (!(people > 0)) throw new Error('People must be positive');
  return total / people;
}

export function calculateTipPerPerson(
  tipAmount: number,
  people: number
): number {
  if (!(people > 0)) throw new Error('People must be positive');
  return tipAmount / people;
}

export function formatMoney(
  amount: number,
  currency: SupportedCurrency
): string {
  const rounded = roundMoneyAmount(amount, currency);
  const value = rounded ?? amount;
  return formatCurrencyValue(value, currency);
}

function serviceLabel(service: ServiceQuality): string {
  return SERVICE_OPTIONS.find((s) => s.id === service)?.label ?? service;
}

export function generatePizzaTipResult(params: {
  people: number;
  bill: number;
  currency: SupportedCurrency;
  service: ServiceQuality;
  delivered: boolean;
  tipPercent: number;
  usingCustomTip: boolean;
  splitEqually: boolean;
}): PizzaTipResult {
  const {
    people,
    bill,
    currency,
    service,
    delivered,
    tipPercent,
    usingCustomTip,
    splitEqually,
  } = params;

  if (!(people >= 1) || !Number.isInteger(people)) {
    throw new Error('Invalid people count');
  }
  if (!(bill >= 0) || !Number.isFinite(bill)) {
    throw new Error('Invalid bill');
  }
  if (!(tipPercent >= 0) || !Number.isFinite(tipPercent)) {
    throw new Error('Invalid tip percent');
  }

  const recommendedPercent = getRecommendedTipPercentage(service, delivered);
  const tipAmountRaw = calculateTipAmount(bill, tipPercent);
  const totalRaw = calculateTotalBill(bill, tipAmountRaw);

  const tipAmount =
    roundMoneyAmount(tipAmountRaw, currency) ?? tipAmountRaw;
  const total = roundMoneyAmount(totalRaw, currency) ?? totalRaw;

  const costPerPerson = splitEqually
    ? roundMoneyAmount(
        calculateCostPerPerson(total, people),
        currency
      ) ?? calculateCostPerPerson(total, people)
    : null;
  const tipPerPerson = splitEqually
    ? roundMoneyAmount(
        calculateTipPerPerson(tipAmount, people),
        currency
      ) ?? calculateTipPerPerson(tipAmount, people)
    : null;

  return {
    people,
    bill,
    currency,
    service,
    serviceLabel: serviceLabel(service),
    delivered,
    recommendedPercent,
    tipPercent,
    tipAmount,
    total,
    splitEqually,
    costPerPerson,
    tipPerPerson,
    usingCustomTip,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PizzaTipResult,
  pageUrl: string
): string {
  return [
    'Pizza Tip Calculator',
    `People: ${result.people}`,
    `Bill: ${formatMoney(result.bill, result.currency)}`,
    `Service: ${result.serviceLabel}`,
    `Delivered: ${result.delivered ? 'Yes' : 'No'}`,
    `Tip: ${result.tipPercent}% → ${formatMoney(result.tipAmount, result.currency)}${result.usingCustomTip ? ' (custom)' : ' (recommended)'}`,
    `Total: ${formatMoney(result.total, result.currency)}`,
    result.costPerPerson != null
      ? `Cost per person: ${formatMoney(result.costPerPerson, result.currency)}`
      : 'Equal split: off',
    result.tipPerPerson != null
      ? `Tip per person: ${formatMoney(result.tipPerPerson, result.currency)}`
      : '',
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ]
    .filter(Boolean)
    .join('\n');
}
