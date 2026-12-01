'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol, type SupportedCurrency } from '@/tools/shared/currency';
import { ReceivablesTurnoverRatioForm } from './ReceivablesTurnoverRatioForm';
import { ReceivablesTurnoverRatioResults } from './ReceivablesTurnoverRatioResults';
import {
  createDefaultInput,
  type ReceivablesTurnoverFieldErrors,
  type ReceivablesTurnoverInput,
  type ReceivablesTurnoverResult,
} from './types';
import { validateReceivablesTurnoverInput } from './validation';

function inputsEqual(
  a: ReceivablesTurnoverInput,
  b: ReceivablesTurnoverInput
): boolean {
  return (
    a.netCreditSales === b.netCreditSales &&
    a.openingAccountsReceivable === b.openingAccountsReceivable &&
    a.closingAccountsReceivable === b.closingAccountsReceivable &&
    a.currency === b.currency
  );
}

export function ReceivablesTurnoverRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<ReceivablesTurnoverInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<ReceivablesTurnoverInput>(
    () => defaults
  );
  const [errors, setErrors] =
    React.useState<ReceivablesTurnoverFieldErrors>({});
  const [result, setResult] =
    React.useState<ReceivablesTurnoverResult | null>(null);
  const [shared, setShared] = React.useState(false);

  const apply = (next: ReceivablesTurnoverInput) => {
    const validation = validateReceivablesTurnoverInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateReceivablesTurnoverInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = Boolean(result);
  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Avg AR: ${symbol}${result!.formattedAverageAR}`,
        result!.status === 'undefinedTurnover'
          ? 'Turnover: undefined'
          : result!.formattedTurnoverRatio
            ? `Turnover: ${result!.formattedTurnoverRatio} times`
            : 'Turnover: unavailable',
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
            Net credit sales ÷ average accounts receivable.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ReceivablesTurnoverRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <ReceivablesTurnoverRatioResults result={result} />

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
