'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  CURRENCY_CONVERSION_UNAVAILABLE_NOTE,
  isCurrencyRateUsable,
} from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import { formatResultSummary } from './calculation';
import { TipFromNetPriceForm } from './TipFromNetPriceForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type TipFromNetFieldErrors,
  type TipFromNetInput,
  type TipFromNetResult,
} from './types';
import { evaluateTipFromNet } from './validation';

const FX_NOTE =
  'Changing currency converts net and gross using stored exchange rates. Tax and tip percentages stay the same; tip still uses net price.';

function inputsEqual(a: TipFromNetInput, b: TipFromNetInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function convertMoneyField(
  raw: string,
  from: SupportedCurrency,
  to: SupportedCurrency,
  rates: Record<string, number>
): string | null {
  if (from === to) return raw;
  const amount = parseMoneyInput(raw);
  if (!Number.isFinite(amount)) return raw;
  const converted = convertCurrency({ amount, from, to, rates });
  if (!converted.ok) return null;
  return moneyAmountToInputString(converted.amount);
}

export function TipFromNetPriceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const ratesSnap = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const rates = ratesSnap.available ? ratesSnap.rates : null;

  const initial = createEmptyInput();
  const initialEval = evaluateTipFromNet(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<TipFromNetFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<TipFromNetResult | null>(
    () => initialEval.result
  );
  const [currencyError, setCurrencyError] = React.useState<string | null>(null);

  const commit = (next: TipFromNetInput) => {
    const evaluation = evaluateTipFromNet(next);
    const committed = evaluation.synced
      ? { ...next, ...evaluation.synced }
      : next;
    setInput(committed);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.currency) return;
    if (
      !ratesSnap.available ||
      !rates ||
      !isCurrencyRateUsable(rates, input.currency) ||
      !isCurrencyRateUsable(rates, currency)
    ) {
      setCurrencyError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    const net = convertMoneyField(
      input.netPrice,
      input.currency,
      currency,
      rates
    );
    const gross = convertMoneyField(
      input.grossPrice,
      input.currency,
      currency,
      rates
    );
    if (net == null || gross == null) {
      setCurrencyError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    setCurrencyError(null);
    commit({
      ...input,
      currency,
      netPrice: net,
      grossPrice: gross,
    });
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    setCurrencyError(null);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    setCurrencyError(null);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';

  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Tip from Net Price Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Net · tax · gross · tip on net · total
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <TipFromNetPriceForm
          input={input}
          errors={errors}
          result={result}
          currencyNote={currencyNote}
          onChange={(next) => {
            setCurrencyError(null);
            commit(next);
          }}
          onCurrencyChange={handleCurrencyChange}
        />
        {currencyError ? (
          <p className="text-xs text-amber-800" role="alert">
            {currencyError}
          </p>
        ) : null}
        {result ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
