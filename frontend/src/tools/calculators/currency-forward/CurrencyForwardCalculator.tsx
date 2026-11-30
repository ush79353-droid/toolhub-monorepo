'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CurrencyForwardForm } from './CurrencyForwardForm';
import { CurrencyForwardResults } from './CurrencyForwardResults';
import {
  createDefaultInput,
  createEmptyInput,
  type CurrencyForwardFieldErrors,
  type CurrencyForwardInput,
  type CurrencyForwardResult,
} from './types';
import { validateCurrencyForwardInput } from './validation';

function inputsEqual(
  a: CurrencyForwardInput,
  b: CurrencyForwardInput
): boolean {
  return (
    a.baseCurrency === b.baseCurrency &&
    a.quoteCurrency === b.quoteCurrency &&
    a.spotRate === b.spotRate &&
    a.annualBaseRatePercent === b.annualBaseRatePercent &&
    a.annualQuoteRatePercent === b.annualQuoteRatePercent &&
    a.contractDays === b.contractDays &&
    a.dayCountBasis === b.dayCountBasis &&
    a.compounding === b.compounding &&
    a.notionalBase === b.notionalBase &&
    a.futureSpotRate === b.futureSpotRate &&
    a.longBase === b.longBase
  );
}

export function CurrencyForwardCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<CurrencyForwardInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<CurrencyForwardInput>(
    () => defaults
  );
  const [errors, setErrors] = React.useState<CurrencyForwardFieldErrors>({});
  const [result, setResult] = React.useState<CurrencyForwardResult | null>(
    () => validateCurrencyForwardInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: CurrencyForwardInput) => {
    const validation = validateCurrencyForwardInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateCurrencyForwardInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.baseCurrency, input.quoteCurrency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        '',
        `Pair: ${input.baseCurrency}/${input.quoteCurrency}`,
        `Spot: ${result!.formattedSpotRate}`,
        `Base rate: ${input.annualBaseRatePercent}% · Quote rate: ${input.annualQuoteRatePercent}%`,
        `Days: ${input.contractDays} · Actual/${result!.dayCountBasis} · ${result!.compounding}`,
        '',
        `Forward: ${result!.formattedForwardRate}`,
        `Points: ${result!.formattedForwardPoints}`,
        `Premium: ${result!.formattedForwardPremium}`,
        `Annualized premium: ${result!.formattedAnnualizedPremium}`,
        result!.formattedSettlementPayoff
          ? `Settlement payoff: ${result!.formattedSettlementPayoff}`
          : null,
        '',
        result!.quoteConventionNote,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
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
            Theoretical FX forward from covered interest parity.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CurrencyForwardForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
        />

        <CurrencyForwardResults result={result} />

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
