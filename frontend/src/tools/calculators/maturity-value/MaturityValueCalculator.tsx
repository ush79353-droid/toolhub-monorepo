'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  getCurrencySymbol,
  type SupportedCurrency,
} from '@/tools/shared/currency';
import { formatMaturityMoney } from './calculation';
import { MaturityValueForm } from './MaturityValueForm';
import { MaturityValueResults } from './MaturityValueResults';
import {
  createDefaultInput,
  createEmptyInput,
  type MaturityValueFieldErrors,
  type MaturityValueInput,
  type MaturityValueResult,
} from './types';
import { validateMaturityValueInput } from './validation';

function inputsEqual(a: MaturityValueInput, b: MaturityValueInput): boolean {
  return (
    a.principal === b.principal &&
    a.interestRate === b.interestRate &&
    a.duration === b.duration &&
    a.durationUnit === b.durationUnit &&
    a.currency === b.currency
  );
}

export function MaturityValueCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<MaturityValueInput>(
    () => defaults
  );
  const [input, setInput] = React.useState<MaturityValueInput>(() => defaults);
  const [errors, setErrors] = React.useState<MaturityValueFieldErrors>({});
  const [result, setResult] = React.useState<MaturityValueResult | null>(() =>
    validateMaturityValueInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: MaturityValueInput) => {
    const validation = validateMaturityValueInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateMaturityValueInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput(input.currency);
    setInput(empty);
    setErrors({});
    setResult(null);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const symbol = getCurrencySymbol(input.currency);
  const shareable = result != null;

  const money = (raw: string) => {
    const n = Number(raw.replace(/,/g, ''));
    return Number.isFinite(n)
      ? `${symbol}${formatMaturityMoney(n, input.currency)}`
      : `${symbol}${raw}`;
  };

  const unitLabel =
    input.durationUnit === 'months'
      ? Number(input.duration) === 1
        ? 'Month'
        : 'Months'
      : Number(input.duration) === 1
        ? 'Year'
        : 'Years';

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Principal: ${money(input.principal)}`,
        `Annual Interest Rate: ${input.interestRate}%`,
        `Investment Duration: ${input.duration} ${unitLabel}`,
        `Maturity Value: ${result!.formattedMaturityValue}`,
        `Interest Earned: ${result!.formattedInterestEarned}`,
        '',
        `Calculator: ${typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}`,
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
            Annual compound maturity value from principal, rate, and time.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MaturityValueForm
          input={input}
          errors={errors}
          result={result}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <MaturityValueResults result={result} />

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
