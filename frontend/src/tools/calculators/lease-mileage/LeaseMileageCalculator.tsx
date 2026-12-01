'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { convertCurrency } from '@/tools/shared/convert-currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  CURRENCY_CONVERSION_STALE_NOTE,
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
import { shareLeaseMileageText } from './calculation';
import { LeaseMileageForm } from './LeaseMileageForm';
import {
  createDefaultInput,
  inputsEqual,
  type LeaseMileageFieldErrors,
  type LeaseMileageInput,
  type LeaseMileageResult,
} from './types';
import { validateLeaseMileageInput } from './validation';

const FX_NOTE =
  'Excess fee, lease-end charge, and monthly savings each have their own currency. Charge math runs in the fee currency, then Phase 2 FX converts display outputs. km/mi convert with 1 mi = 1.609344 km. Years, months, and distance units are never FX-converted.';

export function LeaseMileageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initialValidation = validateLeaseMileageInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<LeaseMileageInput>(() => defaults);
  const [input, setInput] = React.useState<LeaseMileageInput>(() => defaults);
  const [errors, setErrors] = React.useState<LeaseMileageFieldErrors>(
    () => initialValidation.errors
  );
  const [result, setResult] = React.useState<LeaseMileageResult | null>(
    () => (initialValidation.isValid ? initialValidation.result : null)
  );
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: LeaseMileageInput) => {
    const validation = validateLeaseMileageInput(next, rates);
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

  const handleFeeCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.excessFeeCurrency) return;
    const converted = convertFieldAmount(
      input.excessFee,
      input.excessFeeCurrency,
      currency
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({
      ...input,
      excessFeeCurrency: currency,
      excessFee: converted.text,
    });
  };

  const handleChargeCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.chargeCurrency) return;
    if (!canConvertPair(input.excessFeeCurrency, currency)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({ ...input, chargeCurrency: currency });
  };

  const handleSavingsCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.savingsCurrency) return;
    if (!canConvertPair(input.excessFeeCurrency, currency)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    apply({ ...input, savingsCurrency: currency });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateLeaseMileageInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    setConversionError(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = !ratesStatus.available
    ? CURRENCY_CONVERSION_UNAVAILABLE_NOTE
    : ratesStatus.isStale
      ? `${FX_NOTE} ${CURRENCY_CONVERSION_STALE_NOTE}`
      : FX_NOTE;
  const ratesWarning = ratesStatus.warning;

  const summary =
    result?.availability === 'ok'
      ? shareLeaseMileageText({
          title: metadata.title,
          formattedExcess: result.formattedExcess,
          excessUnit: result.excessDisplayUnit,
          formattedCharge: result.formattedCharge,
          chargeCurrency: result.chargeCurrency,
          formattedSavings: result.formattedSavings,
          savingsCurrency: result.savingsCurrency,
          fxNote: currencyNote,
        })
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <LeaseMileageForm
          input={input}
          errors={errors}
          result={result}
          conversionError={conversionError}
          ratesWarning={ratesWarning}
          onChange={apply}
          onFeeCurrencyChange={handleFeeCurrencyChange}
          onChargeCurrencyChange={handleChargeCurrencyChange}
          onSavingsCurrencyChange={handleSavingsCurrencyChange}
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
