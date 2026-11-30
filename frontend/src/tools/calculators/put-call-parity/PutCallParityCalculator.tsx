'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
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
import { PutCallParityForm } from './PutCallParityForm';
import { PutCallParityResults } from './PutCallParityResults';
import {
  createDefaultInput,
  createEmptyInput,
  createExampleInput,
  type PutCallParityFieldErrors,
  type PutCallParityInput,
  type PutCallParityResult,
} from './types';
import {
  applyPvHelperToInput,
  validatePutCallParityInput,
} from './validation';

const FX_NOTE =
  'Call, put, PV(K), and spot each have an independent currency. Amounts convert into a canonical currency before solving C + PV(K) = P + S; the solved field converts for display. Helper rates and times never convert. Missing rates block conversion; stale rates warn but still convert.';

function inputsEqual(a: PutCallParityInput, b: PutCallParityInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function PutCallParityCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PutCallParityInput>(
    () => defaults,
  );
  const [input, setInput] = React.useState<PutCallParityInput>(() => defaults);
  const [errors, setErrors] = React.useState<PutCallParityFieldErrors>({});
  const [result, setResult] = React.useState<PutCallParityResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null,
  );

  const apply = (next: PutCallParityInput) => {
    const validation = validatePutCallParityInput(next, rates);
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
    to: SupportedCurrency,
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
    field: 'call' | 'put' | 'pvStrike' | 'spot' | 'helperStrike',
    next: SupportedCurrency,
  ) => {
    const map = {
      call: {
        amountKey: 'callPrice' as const,
        currencyKey: 'callCurrency' as const,
      },
      put: {
        amountKey: 'putPrice' as const,
        currencyKey: 'putCurrency' as const,
      },
      pvStrike: {
        amountKey: 'pvStrike' as const,
        currencyKey: 'pvStrikeCurrency' as const,
      },
      spot: {
        amountKey: 'spotPrice' as const,
        currencyKey: 'spotCurrency' as const,
      },
      helperStrike: {
        amountKey: 'helperStrike' as const,
        currencyKey: 'helperStrikeCurrency' as const,
      },
    };
    const keys = map[field];
    const prev = input[keys.currencyKey];
    if (prev === next) return;
    const converted = convertFieldAmount(input[keys.amountKey], prev, next);
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    apply({
      ...input,
      [keys.currencyKey]: next,
      [keys.amountKey]: converted.text,
    });
  };

  const handleApplyPvHelper = () => {
    const applied = applyPvHelperToInput(input, rates);
    if (!applied.ok) {
      setErrors({ ...errors, ...applied.errors });
      if (applied.errors.form) setConversionError(applied.errors.form);
      return;
    }
    apply(applied.input);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setConversionError(null);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setConversionError(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'Put-Call Parity Calculator',
        '',
        `Solved: ${result!.formattedSolved}`,
        `Call: ${result!.formattedCall}`,
        `Put: ${result!.formattedPut}`,
        `PV(K): ${result!.formattedPvStrike}`,
        `Spot: ${result!.formattedSpot}`,
        '',
        result!.parityCheck,
        '',
        result!.formulaBreakdown,
        '',
        FX_NOTE,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ].join('\n')
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Put–call parity
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Enter three values; solve the fourth with independent FX.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {!ratesStatus.available ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            {CURRENCY_CONVERSION_UNAVAILABLE_NOTE}
          </p>
        ) : null}
        {ratesStatus.available && ratesStatus.isStale ? (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
            Stored FX rates are older than 48 hours; conversion still uses the
            last saved rates.
          </p>
        ) : null}
        {conversionError ? (
          <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700">
            {conversionError}
          </p>
        ) : null}

        <PutCallParityForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onMoneyCurrencyChange={handleMoneyCurrencyChange}
          onApplyPvHelper={handleApplyPvHelper}
          onLoadExample={() => apply(createExampleInput())}
        />
        <PutCallParityResults result={result} />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !result}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
