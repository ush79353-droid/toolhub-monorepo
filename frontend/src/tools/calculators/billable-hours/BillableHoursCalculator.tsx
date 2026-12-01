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
import { BillableHoursForm } from './BillableHoursForm';
import {
  createDefaultDraft,
  type BillableHoursDraft,
  type BillableHoursFieldErrors,
  type BillableHoursResult,
} from './types';
import { RATE_TIME_UNITS, BILLABLE_TIME_UNITS } from './types';
import { validateBillableHoursInput } from './validation';

function draftsEqual(a: BillableHoursDraft, b: BillableHoursDraft): boolean {
  return (
    a.rate === b.rate &&
    a.rateCurrency === b.rateCurrency &&
    a.rateUnit === b.rateUnit &&
    a.time === b.time &&
    a.timeUnit === b.timeUnit &&
    a.value === b.value &&
    a.valueCurrency === b.valueCurrency
  );
}

const BILLABLE_HOURS_CURRENCY_NOTE =
  'Billable rate and billable value use independent currencies. Amounts are normalized into the rate currency before rate × time. Time units are never converted.';

function unitLabel(
  list: readonly { value: string; label: string }[],
  value: string
): string {
  return list.find((u) => u.value === value)?.label ?? value;
}

export function BillableHoursCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const rates = useCurrencyRates();
  const ratesStatus = useCurrencyRatesStatus();
  const defaults = createDefaultDraft();
  const initial = validateBillableHoursInput(defaults, rates);
  const [baseline, setBaseline] = React.useState<BillableHoursDraft>(() => defaults);
  const [input, setInput] = React.useState<BillableHoursDraft>(() => defaults);
  const [errors, setErrors] = React.useState<BillableHoursFieldErrors>(
    () => initial.errors
  );
  const [result, setResult] = React.useState<BillableHoursResult | null>(
    () => initial.result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: BillableHoursDraft) => {
    setInput(next);
    const validation = validateBillableHoursInput(next, rates);
    setErrors(validation.errors);
    setResult(validation.isValid ? validation.result : null);
  };

  const handleReset = () => {
    const fresh = createDefaultDraft();
    const validation = validateBillableHoursInput(fresh, rates);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const currencyNote = ratesStatus.available
    ? BILLABLE_HOURS_CURRENCY_NOTE
    : CURRENCY_CONVERSION_UNAVAILABLE_NOTE;
  const dirty = !draftsEqual(input, baseline);
  const summary = result
    ? [
        `${metadata.title} | Omega Calculators`,
        `Billable rate: ${getCurrencySymbol(result.calcCurrency)}${result.formattedRate}/${unitLabel(RATE_TIME_UNITS, result.rateUnit)}`,
        `Billable time: ${result.formattedTime} ${unitLabel(BILLABLE_TIME_UNITS, result.timeUnit)}`,
        `Billable value: ${getCurrencySymbol(result.valueCurrency)}${result.formattedValue}`,
        `Solved: ${result.solvedField}`,
        result.summaryText,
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
            Rate × time · solve any one field · independent FX on money
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs leading-relaxed text-muted-foreground">{currencyNote}</p>
        <BillableHoursForm input={input} errors={errors} result={result} onChange={apply} />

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
