'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import {
  useCurrencyRates,
  useCurrencyRatesStatus,
} from '@/tools/shared/CurrencyRatesProvider';
import { InterestCoverageRatioForm } from './InterestCoverageRatioForm';
import {
  createDefaultInput,
  type InterestCoverageRatioFieldErrors,
  type InterestCoverageRatioInput,
  type InterestCoverageRatioResult,
} from './types';
import { validateInterestCoverageRatioInput } from './validation';

const FX_NOTE =
  'EBIT and interest expense each have their own currency. Amounts normalize into the EBIT currency before dividing. Changing a currency converts that amount so the coverage ratio stays the same.';

function inputsEqual(
  a: InterestCoverageRatioInput,
  b: InterestCoverageRatioInput
): boolean {
  return (
    a.ebit === b.ebit &&
    a.ebitCurrency === b.ebitCurrency &&
    a.interestExpense === b.interestExpense &&
    a.interestExpenseCurrency === b.interestExpenseCurrency
  );
}

export function InterestCoverageRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateInterestCoverageRatioInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<InterestCoverageRatioInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<InterestCoverageRatioInput>(() => defaults);
  const [errors, setErrors] = React.useState<InterestCoverageRatioFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<InterestCoverageRatioResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: InterestCoverageRatioInput) => {
    setInput(next);
    const validation = validateInterestCoverageRatioInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateInterestCoverageRatioInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available
    ? FX_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `EBIT: ${getCurrencySymbol(input.ebitCurrency)}${input.ebit}`,
        `Interest expense: ${getCurrencySymbol(input.interestExpenseCurrency)}${input.interestExpense}`,
        `Interest coverage ratio: ${result.formattedCoverageRatio}`,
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
          <p className="text-xs font-normal text-muted-foreground">{currencyNote}</p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <InterestCoverageRatioForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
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
