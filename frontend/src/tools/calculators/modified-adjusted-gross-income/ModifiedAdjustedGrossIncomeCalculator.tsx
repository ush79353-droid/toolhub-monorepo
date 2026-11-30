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
import { ModifiedAdjustedGrossIncomeForm } from './ModifiedAdjustedGrossIncomeForm';
import {
  createDefaultInput,
  MAGI_MONEY_FIELDS,
  type MagiFieldErrors,
  type MagiInput,
  type MagiMoneyFieldKey,
  type MagiResult,
} from './types';
import { validateMagiInput } from './validation';

const FX_NOTE =
  'Each field has its own currency. Math normalizes adjustments into the AGI currency; the MAGI result converts for display. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: MagiInput, b: MagiInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ModifiedAdjustedGrossIncomeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MagiInput>(() => defaults);
  const [input, setInput] = React.useState<MagiInput>(() => defaults);
  const [errors, setErrors] = React.useState<MagiFieldErrors>({});
  const [result, setResult] = React.useState<MagiResult | null>(null);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  const apply = (next: MagiInput) => {
    const validation = validateMagiInput(next, rates);
    setConversionError(null);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  React.useEffect(() => {
    setInput((current) => {
      const validation = validateMagiInput(current, rates);
      setErrors(validation.errors);
      setResult(validation.isValid ? validation.result : null);
      return current;
    });
  }, [rates]);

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

  const handleFieldCurrencyChange = (
    field: MagiMoneyFieldKey,
    next: SupportedCurrency
  ) => {
    const currencyKey = `${field}Currency` as keyof MagiInput;
    if (next === input[currencyKey]) return;
    const converted = convertFieldAmount(
      input[field],
      input[currencyKey] as SupportedCurrency,
      next
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      [currencyKey]: next,
      [field]: converted.text,
    });
  };

  const handleMagiCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.magiCurrency) return;
    if (!canConvertPair(input.agiCurrency, next)) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({ ...input, magiCurrency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateMagiInput(fresh, rates);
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
        `AGI: ${getCurrencySymbol(input.agiCurrency)}${input.agi} ${input.agiCurrency}`,
        ...MAGI_MONEY_FIELDS.filter((f) => f.key !== 'agi').map((f) => {
          const cur = input[
            `${f.key}Currency` as keyof MagiInput
          ] as SupportedCurrency;
          return `${f.key}: ${getCurrencySymbol(cur)}${input[f.key]} ${cur}`;
        }),
        `Estimated MAGI: ${getCurrencySymbol(result.magiCurrency)}${result.formattedMagi} ${result.magiCurrency}`,
        'Formula: Illustrative MAGI = AGI + sum of listed fields (FX-normalized to AGI currency)',
        'Not program-specific IRS eligibility.',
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
        <ModifiedAdjustedGrossIncomeForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onFieldCurrencyChange={handleFieldCurrencyChange}
          onMagiCurrencyChange={handleMagiCurrencyChange}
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