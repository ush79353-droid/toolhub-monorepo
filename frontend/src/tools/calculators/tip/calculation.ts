/**
 * Tip Calculator — standard tip + shared bill split.
 * Currency is denomination only (no FX). Money rounded via roundMoneyAmount.
 */

import {
  formatCurrencyValue,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { roundMoneyAmount } from '@/tools/shared/convert-currency';
import {
  DISCLAIMER,
  MODEL_NOTE,
  type SharedTipInput,
  type SharedTipResult,
  type StandardTipInput,
  type StandardTipResult,
} from './types';

function money(amount: number, currency: SupportedCurrency): number {
  return roundMoneyAmount(amount, currency) ?? amount;
}

function fmt(amount: number, currency: SupportedCurrency): string {
  return formatCurrencyValue(amount, currency);
}

export function calculateTip(price: number, tipPercent: number): number {
  if (!(price >= 0) || !(tipPercent >= 0)) {
    throw new Error('Price and tip % must be ≥ 0.');
  }
  if (!Number.isFinite(price) || !Number.isFinite(tipPercent)) {
    throw new Error('Price and tip % must be finite.');
  }
  return price * (tipPercent / 100);
}

export function calculateTotalWithTip(price: number, tipAmount: number): number {
  if (!(price >= 0) || !(tipAmount >= 0)) {
    throw new Error('Price and tip must be ≥ 0.');
  }
  return price + tipAmount;
}

export function calculateBillPerPerson(price: number, people: number): number {
  if (!(people > 0)) throw new Error('People must be ≥ 1.');
  return price / people;
}

export function calculateTipPerPerson(totalTip: number, people: number): number {
  if (!(people > 0)) throw new Error('People must be ≥ 1.');
  return totalTip / people;
}

export function calculateTotalPerPerson(
  totalBill: number,
  people: number,
): number {
  if (!(people > 0)) throw new Error('People must be ≥ 1.');
  return totalBill / people;
}

/**
 * Even split with last-person rounding so shares sum to rounded total bill.
 */
export function splitWithLastPersonAdjustment(
  totalBill: number,
  people: number,
  currency: SupportedCurrency,
): { each: number; last: number; sharesSum: number; roundedTotal: number } {
  if (!(people >= 1) || !Number.isInteger(people)) {
    throw new Error('People must be a positive whole number.');
  }
  const roundedTotal = money(totalBill, currency);
  if (people === 1) {
    return {
      each: roundedTotal,
      last: roundedTotal,
      sharesSum: roundedTotal,
      roundedTotal,
    };
  }
  const each = money(roundedTotal / people, currency);
  const sumExceptLast = money(each * (people - 1), currency);
  const last = money(roundedTotal - sumExceptLast, currency);
  const sharesSum = money(sumExceptLast + last, currency);
  return { each, last, sharesSum, roundedTotal };
}

function parseNonNeg(raw: string, label: string): number {
  const t = raw.trim();
  if (t === '') throw new Error(`Enter ${label}.`);
  const n = Number(t);
  if (!Number.isFinite(n)) throw new Error(`${label} must be a valid number.`);
  if (n < 0) throw new Error(`${label} cannot be negative.`);
  return n;
}

function parsePeople(raw: string): number {
  const t = raw.trim();
  if (t === '') throw new Error('Enter number of people.');
  const n = Number(t);
  if (!Number.isFinite(n) || !Number.isInteger(n) || !(n >= 1)) {
    throw new Error('Number of people must be a whole number ≥ 1.');
  }
  return n;
}

export function calculateStandardTip(
  input: StandardTipInput,
): StandardTipResult {
  const priceRaw = parseNonNeg(input.price, 'price');
  const tipPercent = parseNonNeg(input.tipPercent, 'tip percentage');
  const tipRaw = calculateTip(priceRaw, tipPercent);
  const totalRaw = calculateTotalWithTip(priceRaw, tipRaw);
  const currency = input.currency;
  const price = money(priceRaw, currency);
  const tipAmount = money(tipRaw, currency);
  const total = money(totalRaw, currency);

  const formulaBreakdown = [
    `Tip = ${fmt(price, currency)} × (${tipPercent} / 100) = ${fmt(tipAmount, currency)}`,
    `Total = ${fmt(price, currency)} + ${fmt(tipAmount, currency)} = ${fmt(total, currency)}`,
  ].join('\n');

  const summaryText = [
    'Tip Calculator — Standard',
    `Price: ${fmt(price, currency)}`,
    `Tip %: ${tipPercent}%`,
    `Tip amount: ${fmt(tipAmount, currency)}`,
    `Total including tip: ${fmt(total, currency)}`,
    '',
    formulaBreakdown,
    MODEL_NOTE,
    DISCLAIMER,
  ].join('\n');

  return {
    currency,
    price,
    tipPercent,
    tipAmount,
    total,
    priceFormatted: fmt(price, currency),
    tipFormatted: fmt(tipAmount, currency),
    totalFormatted: fmt(total, currency),
    formulaBreakdown,
    summaryText,
  };
}

export function calculateSharedBill(input: SharedTipInput): SharedTipResult {
  const priceRaw = parseNonNeg(input.price, 'price');
  const tipPercent = parseNonNeg(input.tipPercent, 'tip percentage');
  const people = parsePeople(input.people);
  const tipRaw = calculateTip(priceRaw, tipPercent);
  const totalRaw = calculateTotalWithTip(priceRaw, tipRaw);
  const currency = input.currency;

  const price = money(priceRaw, currency);
  const totalTip = money(tipRaw, currency);
  const totalBill = money(totalRaw, currency);
  const billPerPerson = money(price / people, currency);
  const tipPerPerson = money(totalTip / people, currency);
  const split = splitWithLastPersonAdjustment(totalBill, people, currency);
  const totalPerPerson = split.each;
  const lastPersonTotal = split.last;

  const formulaBreakdown = [
    `Total tip = ${fmt(price, currency)} × (${tipPercent} / 100) = ${fmt(totalTip, currency)}`,
    `Total bill = ${fmt(price, currency)} + ${fmt(totalTip, currency)} = ${fmt(totalBill, currency)}`,
    `Bill / person = ${fmt(price, currency)} / ${people} = ${fmt(billPerPerson, currency)}`,
    `Tip / person = ${fmt(totalTip, currency)} / ${people} = ${fmt(tipPerPerson, currency)}`,
    `Each pays ≈ ${fmt(totalPerPerson, currency)}` +
      (people > 1 && lastPersonTotal !== totalPerPerson
        ? ` (last person ${fmt(lastPersonTotal, currency)} so shares sum to ${fmt(split.sharesSum, currency)})`
        : ''),
  ].join('\n');

  const summaryText = [
    'Tip Calculator — Shared Bill',
    `Price: ${fmt(price, currency)}`,
    `Tip %: ${tipPercent}%`,
    `People: ${people}`,
    `Total tip: ${fmt(totalTip, currency)}`,
    `Total bill: ${fmt(totalBill, currency)}`,
    `Bill per person: ${fmt(billPerPerson, currency)}`,
    `Tip per person: ${fmt(tipPerPerson, currency)}`,
    `Each person pays: ${fmt(totalPerPerson, currency)}`,
    people > 1
      ? `Last person (rounding): ${fmt(lastPersonTotal, currency)}`
      : '',
    '',
    formulaBreakdown,
    MODEL_NOTE,
    DISCLAIMER,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    currency,
    price,
    tipPercent,
    people,
    totalTip,
    totalBill,
    billPerPerson,
    tipPerPerson,
    totalPerPerson,
    lastPersonTotal,
    sharesSum: split.sharesSum,
    priceFormatted: fmt(price, currency),
    totalTipFormatted: fmt(totalTip, currency),
    totalBillFormatted: fmt(totalBill, currency),
    billPerPersonFormatted: fmt(billPerPerson, currency),
    tipPerPersonFormatted: fmt(tipPerPerson, currency),
    totalPerPersonFormatted: fmt(totalPerPerson, currency),
    lastPersonTotalFormatted: fmt(lastPersonTotal, currency),
    formulaBreakdown,
    summaryText,
  };
}
