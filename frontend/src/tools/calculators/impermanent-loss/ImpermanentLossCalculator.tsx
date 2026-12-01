'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { convertDraftMoneyFields } from '@/tools/shared/convert-currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { type SupportedCurrency } from '@/tools/shared/currency';
import { ImpermanentLossForm } from './ImpermanentLossForm';
import { ImpermanentLossResults } from './ImpermanentLossResults';
import { describeResult } from './calculation';
import {
  createDefaultInput,
  type ImpermanentLossFieldErrors,
  type ImpermanentLossInput,
  type ImpermanentLossResult,
} from './types';
import { validateImpermanentLossInput } from './validation';

const FIAT_MONEY_FIELDS = [
  'initialDeposit',
  'initialPriceA',
  'futurePriceA',
  'initialPriceB',
  'futurePriceB',
] as const;

const CURRENCY_CONVERSION_NOTE =
  'Changing currency converts the fiat deposit and token prices (same quote currency) using stored exchange rates. Token quantities, weights, and impermanent loss % are unchanged.';

export function ImpermanentLossCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const [input, setInput] = React.useState<ImpermanentLossInput>(() => createDefaultInput());
  const [errors, setErrors] = React.useState<ImpermanentLossFieldErrors>({});
  const [result, setResult] = React.useState<ImpermanentLossResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [conversionError, setConversionError] = React.useState<string | null>(null);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
  }, []);

  const currencyNote = ratesStatus.available
    ? CURRENCY_CONVERSION_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  const run = (next: ImpermanentLossInput) => {
    const validation = validateImpermanentLossInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleChange = (next: ImpermanentLossInput) => {
    setConversionError(null);
    setInput(next);
    run(next);
  };

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.currency) return;
    if (!rates.available) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    const converted = convertDraftMoneyFields(
      {
        initialDeposit: input.initialDeposit,
        initialPriceA: input.initialPriceA,
        futurePriceA: input.futurePriceA,
        initialPriceB: input.initialPriceB,
        futurePriceB: input.futurePriceB,
      },
      FIAT_MONEY_FIELDS,
      input.currency,
      currency,
      rates.rates
    );
    if (!converted.ok) {
      setConversionError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setConversionError(null);
    const next: ImpermanentLossInput = {
      ...input,
      ...converted.values,
      currency,
    };
    setInput(next);
    run(next);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
    setConversionError(null);
  };

  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Asset weights: ${input.weights}`,
        `Initial deposit: ${input.initialDeposit} ${input.currency}`,
        `Token A: ${input.initialPriceA} → ${input.futurePriceA}`,
        `Token B: ${input.initialPriceB} → ${input.futurePriceB}`,
        describeResult(result),
        'Assumes a constant-weight AMM without trading fees or rewards.',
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
            Constant-weight AMM impermanent loss (no fees). {currencyNote}
          </p>
        </div>
        {headerActions ? <div className="flex items-center gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {conversionError ? (
          <p className="text-xs text-rose-600" role="alert">
            {conversionError}
          </p>
        ) : null}
        {ratesStatus.warning && !conversionError ? (
          <p className="text-xs text-amber-700">{ratesStatus.warning}</p>
        ) : null}
        <ImpermanentLossForm
          input={input}
          errors={errors}
          result={result}
          onChange={handleChange}
          onCurrencyChange={handleCurrencyChange}
          onReset={handleReset}
        />
        <ImpermanentLossResults />
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            variant="outline"
            className="h-9 px-3 text-xs font-medium"
            disabled={!summary}
            onClick={async () => {
              if (!summary) return;
              if (await copyTextToClipboard(summary)) {
                setCopied(true);
                window.setTimeout(() => setCopied(false), 2000);
              }
            }}
          >
            {copied ? 'Copied' : 'Copy results'}
          </Button>
          {canShare ? (
            <Button
              type="button"
              variant="outline"
              className="h-9 px-3 text-xs font-medium"
              disabled={!summary}
              onClick={async () => {
                if (!summary) return;
                try {
                  await navigator.share({ title: metadata.title, text: summary });
                  setShared(true);
                  window.setTimeout(() => setShared(false), 2000);
                } catch {
                  // dismissed
                }
              }}
            >
              {shared ? 'Shared' : 'Share'}
            </Button>
          ) : null}
        </div>
            <CalculatorActionsBar mode="feedback-only" toolSlug={metadata.slug} feedbackStorageKey={`tool-feedback:${metadata.slug}`} />
</div>
    </section>
  );
}