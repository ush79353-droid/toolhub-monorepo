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
import { DepreciationForm } from './DepreciationForm';
import {
  createDefaultInput,
  inputsEqual,
  type DepreciationFieldErrors,
  type DepreciationInput,
  type DepreciationResult,
} from './types';
import { validateDepreciationInput } from './validation';

const FX_NOTE =
  'Original cost, salvage value, depreciation expense, and end book value each have their own currency. Cost and salvage normalize before calculating; results convert for display. Lifetime, selected years, and declining-balance rate never convert.';

export function DepreciationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<DepreciationInput>(() => defaults);
  const [input, setInput] = React.useState<DepreciationInput>(() => defaults);
  const [errors, setErrors] = React.useState<DepreciationFieldErrors>({});
  const [result, setResult] = React.useState<DepreciationResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  const apply = (next: DepreciationInput) => {
    setConversionError(null);
    setInput(next);
    const validation = validateDepreciationInput(next, rates);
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

  const handleOriginalCostCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.originalCostCurrency) return;
    const converted = convertFieldAmount(
      input.originalCost,
      input.originalCostCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      originalCost: converted.text,
      originalCostCurrency: next,
    });
  };

  const handleSalvageCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.salvageValueCurrency) return;
    const converted = convertFieldAmount(
      input.salvageValue,
      input.salvageValueCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      salvageValue: converted.text,
      salvageValueCurrency: next,
    });
  };

  const handleExpenseCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.expenseCurrency) return;
    apply({ ...input, expenseCurrency: next });
  };

  const handleEndBookCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.endBookCurrency) return;
    apply({ ...input, endBookCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateDepreciationInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
    setConversionError(null);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const ratesWarning =
    ratesStatus.available && ratesStatus.isStale ? ratesStatus.warning : null;

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Method: ${input.method}`,
        `Original cost: ${getCurrencySymbol(input.originalCostCurrency)}${input.originalCost}`,
        `Salvage: ${getCurrencySymbol(input.salvageValueCurrency)}${input.salvageValue}`,
        `Lifetime: ${input.lifetimeYears} yrs`,
        `After: ${input.endBookAfterYears} yrs`,
        `Depreciation expense: ${getCurrencySymbol(input.expenseCurrency)}${result.formattedDepreciationExpense}`,
        `End book value: ${getCurrencySymbol(input.endBookCurrency)}${result.formattedEndBookValue}`,
        result.summaryText,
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
            Straight line · declining balance · SYD · independent FX
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{currencyNote}</p>

        <DepreciationForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onOriginalCostCurrencyChange={handleOriginalCostCurrencyChange}
          onSalvageCurrencyChange={handleSalvageCurrencyChange}
          onExpenseCurrencyChange={handleExpenseCurrencyChange}
          onEndBookCurrencyChange={handleEndBookCurrencyChange}
          conversionError={conversionError}
          ratesWarning={ratesWarning}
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
