'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import type { SupportedCurrency } from '@/tools/shared/currency';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { formatResultSummary } from './calculation';
import { StreamingRoyaltiesForm } from './StreamingRoyaltiesForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type StreamingRoyaltiesFieldErrors,
  type StreamingRoyaltiesInput,
  type StreamingRoyaltiesResult,
} from './types';
import { evaluateStreamingRoyalties } from './validation';

const FX_NOTE =
  'Royalty rates are modeled in USD, then converted with stored exchange rates when you change currency.';

function inputsEqual(
  a: StreamingRoyaltiesInput,
  b: StreamingRoyaltiesInput
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function StreamingRoyaltiesCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const ratesSnap = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const rates = ratesSnap.available ? ratesSnap.rates : null;

  const initial = createEmptyInput();
  const initialEval = evaluateStreamingRoyalties(initial, rates);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<StreamingRoyaltiesFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<StreamingRoyaltiesResult | null>(
    () => initialEval.result
  );
  const [currencyError, setCurrencyError] = React.useState<string | null>(null);

  const commit = (next: StreamingRoyaltiesInput) => {
    const evaluation = evaluateStreamingRoyalties(next, rates);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  // Re-run when FX rates become available
  React.useEffect(() => {
    const evaluation = evaluateStreamingRoyalties(input, rates);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when rates map availability changes
  }, [ratesSnap.available]);

  const handleCurrencyChange = (currency: SupportedCurrency) => {
    if (currency === input.currency) return;
    if (currency !== 'USD' && !ratesStatus.available) {
      setCurrencyError(CURRENCY_CONVERSION_UNAVAILABLE_NOTE);
      return;
    }
    setCurrencyError(null);
    commit({ ...input, currency });
  };

  const handleReload = () => {
    const evaluation = evaluateStreamingRoyalties(input, rates);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    setCurrencyError(null);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';

  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Streaming Services&apos; Royalties Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Platform · listening · estimated royalties
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <StreamingRoyaltiesForm
          input={input}
          errors={errors}
          result={result}
          currencyNote={currencyNote}
          onChange={(next) => {
            setCurrencyError(null);
            commit(next);
          }}
          onCurrencyChange={handleCurrencyChange}
        />
        {currencyError ? (
          <p className="text-xs text-amber-800" role="alert">
            {currencyError}
          </p>
        ) : null}
        {result ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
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
