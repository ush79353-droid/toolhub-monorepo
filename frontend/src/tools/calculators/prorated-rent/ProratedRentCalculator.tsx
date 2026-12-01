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
import { ProratedRentForm } from './ProratedRentForm';
import {
  createDefaultInput,
  type ProratedRentFieldErrors,
  type ProratedRentInput,
  type ProratedRentResult,
} from './types';
import { validateProratedRentInput } from './validation';

const FX_NOTE =
  'Monthly rent and prorated rent use independent currencies with real FX. Changing currency never changes chargeable days.';

function inputsEqual(a: ProratedRentInput, b: ProratedRentInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function ProratedRentCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultInput();
  const initial = validateProratedRentInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<ProratedRentInput>(() => defaults);
  const [input, setInput] = React.useState<ProratedRentInput>(() => defaults);
  const [errors, setErrors] = React.useState<ProratedRentFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<ProratedRentResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  // Re-run when FX snapshot arrives/changes so result currency converts without edits.
  React.useEffect(() => {
    const validation = validateProratedRentInput(input, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
    // ponytail: input intentionally omitted — keystroke path validates in apply()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- rates snapshot only
  }, [rates]);

  const apply = (next: ProratedRentInput) => {
    setInput(next);
    const validation = validateProratedRentInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultInput();
    const validation = validateProratedRentInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const currencyNote = ratesStatus.available ? FX_NOTE : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Status: ${input.moveStatus === 'moving-in' ? 'Moving in' : 'Moving out'}`,
        `Moving date: ${input.movingDate}`,
        `Basic monthly rent: ${getCurrencySymbol(input.monthlyRentCurrency)}${input.monthlyRent}`,
        `Chargeable days: ${result.chargeableDays} of ${result.daysInMonth}`,
        `Prorated rent: ${getCurrencySymbol(input.proratedRentCurrency)}${result.formattedProratedRent}`,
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
        <ProratedRentForm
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
