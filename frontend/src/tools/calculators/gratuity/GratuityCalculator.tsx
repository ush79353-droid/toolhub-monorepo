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
import { GratuityForm } from './GratuityForm';
import {
  createDefaultInput,
  type GratuityFieldErrors,
  type GratuityInput,
  type GratuityResult,
} from './types';
import { validateGratuityInput } from './validation';

const FX_NOTE =
  'Final salary + D.A. and total gratuity each have their own currency. The 15/26 estimate runs in the salary currency; the result converts for display. Years and months are never FX-converted. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: GratuityInput, b: GratuityInput): boolean {
  return (
    a.salary === b.salary &&
    a.salaryCurrency === b.salaryCurrency &&
    a.years === b.years &&
    a.months === b.months &&
    a.gratuityCurrency === b.gratuityCurrency
  );
}

export function GratuityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<GratuityInput>(() => defaults);
  const [input, setInput] = React.useState<GratuityInput>(() => defaults);
  const [errors, setErrors] = React.useState<GratuityFieldErrors>({});
  const [result, setResult] = React.useState<GratuityResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: GratuityInput) => {
    const validation = validateGratuityInput(next, rates);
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

  const handleSalaryCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.salaryCurrency) return;
    const converted = convertFieldAmount(
      input.salary,
      input.salaryCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      salaryCurrency: next,
      salary: converted.text,
    });
  };

  const handleGratuityCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.gratuityCurrency) return;
    if (!canConvertPair(input.salaryCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, gratuityCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateGratuityInput(fresh, rates);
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
        input.salary.trim()
          ? `Final salary + D.A.: ${getCurrencySymbol(input.salaryCurrency)}${input.salary} ${input.salaryCurrency}`
          : null,
        `Service: ${input.years} yrs ${input.months} mos (eligible years ${result.eligibleYears})`,
        result.qualifies
          ? null
          : 'Under 5-year ordinary service gate; estimate shows 0.',
        `Total gratuity: ${getCurrencySymbol(result.gratuityCurrency)}${result.formattedGratuity} ${result.gratuityCurrency}`,
        'Indian Act 15/26 formula estimate; not a legal entitlement.',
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
        <GratuityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onSalaryCurrencyChange={handleSalaryCurrencyChange}
          onGratuityCurrencyChange={handleGratuityCurrencyChange}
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
