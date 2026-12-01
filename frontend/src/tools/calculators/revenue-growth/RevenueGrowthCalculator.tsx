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
import { RevenueGrowthForm } from './RevenueGrowthForm';
import {
  createDefaultInput,
  type RevenueGrowthFieldErrors,
  type RevenueGrowthInput,
  type RevenueGrowthResult,
} from './types';
import { validateRevenueGrowthInput } from './validation';

const FX_NOTE =
  'Within each section, initial and final revenues can use independent currencies. Math runs in that section’s initial currency. Growth percentages and period counts are never converted.';

type MoneyField =
  | 'totalInitial'
  | 'totalFinal'
  | 'rateInitial'
  | 'rateFinal';

const CURRENCY_KEY: Record<
  MoneyField,
  keyof Pick<
    RevenueGrowthInput,
    | 'totalInitialCurrency'
    | 'totalFinalCurrency'
    | 'rateInitialCurrency'
    | 'rateFinalCurrency'
  >
> = {
  totalInitial: 'totalInitialCurrency',
  totalFinal: 'totalFinalCurrency',
  rateInitial: 'rateInitialCurrency',
  rateFinal: 'rateFinalCurrency',
};

function inputsEqual(a: RevenueGrowthInput, b: RevenueGrowthInput): boolean {
  return (
    a.totalInitial === b.totalInitial &&
    a.totalInitialCurrency === b.totalInitialCurrency &&
    a.totalFinal === b.totalFinal &&
    a.totalFinalCurrency === b.totalFinalCurrency &&
    a.rateInitial === b.rateInitial &&
    a.rateInitialCurrency === b.rateInitialCurrency &&
    a.rateFinal === b.rateFinal &&
    a.rateFinalCurrency === b.rateFinalCurrency &&
    a.periods === b.periods
  );
}

export function RevenueGrowthCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<RevenueGrowthInput>(() => defaults);
  const [input, setInput] = React.useState<RevenueGrowthInput>(() => defaults);
  const [errors, setErrors] = React.useState<RevenueGrowthFieldErrors>({});
  const [result, setResult] = React.useState<RevenueGrowthResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: RevenueGrowthInput) => {
    const validation = validateRevenueGrowthInput(next, rates);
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
    field: MoneyField,
    next: SupportedCurrency
  ) => {
    const key = CURRENCY_KEY[field];
    const prev = input[key];
    if (prev === next) return;

    if (field === 'totalInitial' || field === 'rateInitial') {
      const amountKey = field;
      const converted = convertFieldAmount(input[amountKey], prev, next);
      if (!converted.ok) {
        setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
        return;
      }
      apply({ ...input, [key]: next, [amountKey]: converted.text });
      return;
    }

    const home =
      field === 'totalFinal'
        ? input.totalInitialCurrency
        : input.rateInitialCurrency;
    if (!canConvertPair(home, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, [key]: next });
  };

  const handleLoadExample = (id: 1 | 2) => {
    if (id === 1) {
      apply({
        ...input,
        totalInitial: '100',
        totalInitialCurrency: 'PKR',
        totalFinal: '120',
        totalFinalCurrency: 'PKR',
      });
      return;
    }
    // 100 → ~161.051 over 5 periods ≈ 10%/period
    apply({
      ...input,
      rateInitial: '100',
      rateInitialCurrency: 'PKR',
      rateFinal: '161.051',
      rateFinalCurrency: 'PKR',
      periods: '5',
    });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateRevenueGrowthInput(fresh, rates);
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
        result.formattedTotalGrowth
          ? `Total growth: ${result.formattedTotalGrowth}% (${getCurrencySymbol(input.totalInitialCurrency)}${input.totalInitial} → ${getCurrencySymbol(input.totalFinalCurrency)}${input.totalFinal})`
          : null,
        result.formattedGrowthRate
          ? `Growth rate: ${result.formattedGrowthRate}%/period over ${input.periods} periods`
          : null,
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
        <RevenueGrowthForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onMoneyCurrencyChange={handleMoneyCurrencyChange}
          onLoadExample={handleLoadExample}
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
