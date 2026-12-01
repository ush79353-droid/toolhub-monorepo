'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { getCurrencySymbol } from '@/tools/shared/currency';
import { CURRENCY_CONVERSION_UNAVAILABLE_NOTE } from '@/tools/shared/currency-rates';
import { useCurrencyRatesStatus } from '@/tools/shared/CurrencyRatesProvider';
import { RentSplitForm } from './RentSplitForm';
import {
  createDefaultInput,
  type RentSplitFieldErrors,
  type RentSplitInput,
  type RentSplitResult,
} from './types';
import { validateRentSplitInput } from './validation';

const FX_NOTE =
  'Changing currency converts total rent with stored FX rates. Bedroom people counts are never converted.';

function inputsEqual(a: RentSplitInput, b: RentSplitInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function RentSplitCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateRentSplitInput(defaults);
  const [baseline, setBaseline] = React.useState<RentSplitInput>(() => defaults);
  const [input, setInput] = React.useState<RentSplitInput>(() => defaults);
  const [errors, setErrors] = React.useState<RentSplitFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<RentSplitResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: RentSplitInput) => {
    setInput(next);
    const validation = validateRentSplitInput(next);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateRentSplitInput(fresh);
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
  const symbol = getCurrencySymbol(input.currency);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Total rent: ${symbol}${input.totalRent} ${input.currency}`,
        `Bedrooms: ${input.bedroomCount}`,
        ...result.bedrooms.map(
          (b) =>
            `Bedroom ${b.bedroom}: ${b.people} person(s) → ${symbol}${b.formattedShare}`
        ),
        `Total people: ${result.totalPeople}`,
        `Per-person rent: ${symbol}${result.formattedPerPersonRent}`,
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
        <RentSplitForm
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
