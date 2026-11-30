'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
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
import { PriceToCashFlowForm } from './PriceToCashFlowForm';
import {
  createDefaultInput,
  type PriceToCashFlowFieldErrors,
  type PriceToCashFlowInput,
  type PriceToCashFlowResult,
} from './types';
import { validatePriceToCashFlowInput } from './validation';

const FX_NOTE =
  'Cash flow, cash flow per share, and price per share each have their own currency. Money amounts are normalized into the cash-flow currency before the formulas run. Share counts and the dimensionless P/CF ratio are never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: PriceToCashFlowInput, b: PriceToCashFlowInput): boolean {
  return (
    a.cashFlow === b.cashFlow &&
    a.cashFlowCurrency === b.cashFlowCurrency &&
    a.sharesOutstanding === b.sharesOutstanding &&
    a.cashFlowPerShareCurrency === b.cashFlowPerShareCurrency &&
    a.pricePerShare === b.pricePerShare &&
    a.pricePerShareCurrency === b.pricePerShareCurrency &&
    a.cashFlowPerShareOpen === b.cashFlowPerShareOpen &&
    a.priceToCashFlowOpen === b.priceToCashFlowOpen
  );
}

export function PriceToCashFlowRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PriceToCashFlowInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<PriceToCashFlowInput>(() => defaults);
  const [errors, setErrors] = React.useState<PriceToCashFlowFieldErrors>({});
  const [result, setResult] = React.useState<PriceToCashFlowResult | null>(null);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PriceToCashFlowInput) => {
    setConversionError(null);
    const validation = validatePriceToCashFlowInput(next, rates);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const canConvertPair = (from: SupportedCurrency, to: SupportedCurrency) => {
    if (from === to) return true;
    return (
      rates.available &&
      isCurrencyRateUsable(rates.rates, from) &&
      isCurrencyRateUsable(rates.rates, to)
    );
  };

  const convertFieldAmount = (
    raw: string,
    from: SupportedCurrency,
    to: SupportedCurrency
  ): { ok: true; text: string } | { ok: false } => {
    if (from === to) return { ok: true, text: raw };
    const amount = parseMoneyInput(raw);
    if (!Number.isFinite(amount)) return { ok: true, text: raw };
    if (!canConvertPair(from, to)) return { ok: false };
    const converted = convertCurrency({
      amount,
      from,
      to,
      rates: rates.rates,
    });
    if (!converted.ok) return { ok: false };
    return { ok: true, text: moneyAmountToInputString(converted.amount) };
  };

  const handleCashFlowCurrencyChange = (next: SupportedCurrency) => {
    const from = input.cashFlowCurrency;
    if (next === from) return;

    if (
      (input.pricePerShareCurrency !== next &&
        !canConvertPair(input.pricePerShareCurrency, next)) ||
      (input.cashFlowPerShareCurrency !== next &&
        !canConvertPair(next, input.cashFlowPerShareCurrency))
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    const amount = parseMoneyInput(input.cashFlow);
    if (!Number.isFinite(amount)) {
      apply({ ...input, cashFlowCurrency: next });
      return;
    }

    const converted = convertFieldAmount(input.cashFlow, from, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      cashFlowCurrency: next,
      cashFlow: converted.text,
    });
  };

  const handlePricePerShareCurrencyChange = (next: SupportedCurrency) => {
    const from = input.pricePerShareCurrency;
    if (next === from) return;

    if (
      next !== input.cashFlowCurrency &&
      !canConvertPair(next, input.cashFlowCurrency)
    ) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }

    const amount = parseMoneyInput(input.pricePerShare);
    if (!Number.isFinite(amount)) {
      apply({ ...input, pricePerShareCurrency: next });
      return;
    }

    const converted = convertFieldAmount(input.pricePerShare, from, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      pricePerShareCurrency: next,
      pricePerShare: converted.text,
    });
  };

  const handleCashFlowPerShareCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.cashFlowPerShareCurrency) return;
    if (!canConvertPair(input.cashFlowCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, cashFlowPerShareCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validatePriceToCashFlowInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setConversionError(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        input.cashFlow.trim()
          ? `Cash flow: ${getCurrencySymbol(input.cashFlowCurrency)}${input.cashFlow} ${input.cashFlowCurrency}`
          : null,
        input.sharesOutstanding.trim()
          ? `Shares outstanding: ${input.sharesOutstanding}`
          : null,
        `Cash flow per share: ${getCurrencySymbol(result.cashFlowPerShareCurrency)}${result.formattedCashFlowPerShare}`,
        input.pricePerShare.trim()
          ? `Price per share: ${getCurrencySymbol(input.pricePerShareCurrency)}${input.pricePerShare} ${input.pricePerShareCurrency}`
          : null,
        result.ratioUndefined
          ? 'Price to cash flow: undefined'
          : result.formattedPriceToCashFlowRatio !== null
            ? `Price to cash flow: ${result.formattedPriceToCashFlowRatio}×`
            : null,
        result.negativeRatioNote,
        currencyNote,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            {currencyNote}
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PriceToCashFlowForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCashFlowCurrencyChange={handleCashFlowCurrencyChange}
          onCashFlowPerShareCurrencyChange={
            handleCashFlowPerShareCurrencyChange
          }
          onPricePerShareCurrencyChange={handlePricePerShareCurrencyChange}
          conversionError={conversionError}
          ratesWarning={ratesStatus.warning}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReset}
          onClear={handleReset}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
