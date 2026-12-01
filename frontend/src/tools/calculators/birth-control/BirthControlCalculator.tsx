'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { convertCurrency } from '@/tools/shared/convert-currency';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { isCurrencyRateUsable } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import {
  moneyAmountToInputString,
  parseMoneyInput,
} from '@/tools/shared/money-value';
import { BirthControlForm } from './BirthControlForm';
import {
  createDefaultInput,
  type BirthControlInput,
} from './types';
import { validateBirthControlInput } from './validation';

const FX_NOTE =
  'Each money field keeps its own currency. Totals convert into the result currency with stored Phase 2 rates. Same-currency math needs no quote; missing rates block conversion; stale rates warn but still convert. Inputs stay on-device — share uses only the public page URL.';

function inputsEqual(a: BirthControlInput, b: BirthControlInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BirthControlCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = React.useMemo(() => createDefaultInput(), []);
  const [baseline] = React.useState<BirthControlInput>(() => defaults);
  const [input, setInput] = React.useState<BirthControlInput>(() => defaults);
  const [condomsOpen, setCondomsOpen] = React.useState(true);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(
    null
  );

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const validation = React.useMemo(
    () => validateBirthControlInput(input, rates),
    [input, rates]
  );
  const errors = validation.errors;
  const result = validation.isValid ? validation.result : null;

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

  const handleChange = (next: BirthControlInput) => {
    setConversionError(null);
    let working = next;
    const moneyPairs: Array<{
      amountKey: keyof BirthControlInput;
      currencyKey: keyof BirthControlInput;
    }> = [
      { amountKey: 'costPerCycle', currencyKey: 'costPerCycleCurrency' },
      { amountKey: 'longActingPrice', currencyKey: 'longActingPriceCurrency' },
      { amountKey: 'procedureCost', currencyKey: 'procedureCostCurrency' },
      { amountKey: 'pricePerPackage', currencyKey: 'pricePerPackageCurrency' },
    ];

    for (const pair of moneyPairs) {
      const prevCcy = input[pair.currencyKey] as SupportedCurrency;
      const nextCcy = next[pair.currencyKey] as SupportedCurrency;
      if (prevCcy === nextCcy) continue;
      const converted = convertFieldAmount(
        String(next[pair.amountKey]),
        prevCcy,
        nextCcy
      );
      if (!converted.ok) {
        setConversionError(
          'Currency conversion is unavailable for that pair. Rates may be missing.'
        );
        working = { ...working, [pair.currencyKey]: prevCcy };
      } else {
        working = { ...working, [pair.amountKey]: converted.text };
      }
    }

    setInput(working);
  };

  const handleReload = () => {
    setInput(defaults);
    setShared(false);
    setConversionError(null);
  };

  const handleClear = () => {
    setInput({
      ...defaults,
      costPerCycle: '',
      longActingPrice: '',
      longevity: '',
      procedureCost: '',
      amountInPackage: '',
      condomUsage: '',
      pricePerPackage: '',
      horizon: '',
    });
    setShared(false);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const dirty = !inputsEqual(input, baseline);

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
      <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
      {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
    </div>
      <div className="space-y-4 p-4 sm:p-5">
<BirthControlForm
        input={input}
        errors={errors}
        result={result}
        condomsOpen={condomsOpen}
        onToggleCondoms={() => setCondomsOpen((o) => !o)}
        onChange={handleChange}
      />

      {ratesStatus.isStale && ratesStatus.available ? (
        <p className="text-xs text-amber-700">
          Exchange rates are older than 48 hours. Conversion still uses the
          stored snapshot.
        </p>
      ) : null}
      {conversionError ? (
        <p className="text-xs text-rose-600">{conversionError}</p>
      ) : null}
      <p className="text-xs text-muted-foreground">{FX_NOTE}</p>
        <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText={metadata.title}
        copyText={pageUrl}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty && !result}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
      </div>
    </section>
  );
}
