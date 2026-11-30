'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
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
import { FuturesContractsForm } from './FuturesContractsForm';
import {
  createDefaultInput,
  createEmptyInput,
  FUTURES_CONTRACT_OPTIONS,
  type FuturesContractsFieldErrors,
  type FuturesContractsInput,
  type FuturesContractsResult,
} from './types';
import { validateFuturesContractsInput } from './validation';

const FX_NOTE =
  'Tick value, point value, and profit/loss each have an independent currency. P/L math runs in the tick currency; point value and P/L convert for display. Quote prices and ticks/point never convert. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(
  a: FuturesContractsInput,
  b: FuturesContractsInput
): boolean {
  return (
    a.tradingDirection === b.tradingDirection &&
    a.futuresContract === b.futuresContract &&
    a.tickValue === b.tickValue &&
    a.tickValueCurrency === b.tickValueCurrency &&
    a.ticksPerPoint === b.ticksPerPoint &&
    a.pointValueCurrency === b.pointValueCurrency &&
    a.buyingPrice === b.buyingPrice &&
    a.sellingPrice === b.sellingPrice &&
    a.numberOfContracts === b.numberOfContracts &&
    a.profitLossCurrency === b.profitLossCurrency
  );
}

export function FuturesContractsCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<FuturesContractsInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<FuturesContractsInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<FuturesContractsFieldErrors>({});
  const [result, setResult] = React.useState<FuturesContractsResult | null>(
    null
  );
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: FuturesContractsInput) => {
    const validation = validateFuturesContractsInput(next, rates);
    setConversionError(null);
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

  const handleMoneyCurrencyChange = (
    field: 'tickValue' | 'pointValue' | 'profitLoss',
    next: SupportedCurrency
  ) => {
    if (field === 'tickValue') {
      const prev = input.tickValueCurrency;
      if (prev === next) return;
      const converted = convertFieldAmount(input.tickValue, prev, next);
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({
        ...input,
        tickValueCurrency: next,
        tickValue: converted.text,
      });
      return;
    }

    if (field === 'pointValue') {
      if (input.pointValueCurrency === next) return;
      if (!canConvertPair(input.tickValueCurrency, next)) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({ ...input, pointValueCurrency: next });
      return;
    }

    if (input.profitLossCurrency === next) return;
    if (!canConvertPair(input.tickValueCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, profitLossCurrency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateFuturesContractsInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    setConversionError(null);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setConversionError(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const contractLabel =
    FUTURES_CONTRACT_OPTIONS.find((o) => o.id === input.futuresContract)
      ?.label ?? input.futuresContract;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Direction: ${result.tradingDirection}`,
        `Contract: ${contractLabel}`,
        `Tick: ${getCurrencySymbol(result.tickValueCurrency)}${result.formattedTickValue} ${result.tickValueCurrency}`,
        `Ticks/point: ${result.ticksPerPoint}`,
        `Point value: ${result.formattedPointValue} ${result.pointValueCurrency}`,
        `Buy: ${input.buyingPrice} · Sell: ${input.sellingPrice}`,
        `Points: ${result.formattedNumberOfPoints}`,
        `Contracts: ${result.numberOfContracts}`,
        `P/L: ${result.formattedProfitLoss} ${result.profitLossCurrency}`,
        result.formulaBreakdown,
        currencyNote,
      ].join('\n')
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
        <FuturesContractsForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onMoneyCurrencyChange={handleMoneyCurrencyChange}
          conversionError={conversionError}
          ratesWarning={ratesStatus.warning}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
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
