'use client';

import * as React from 'react';
import { Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { SupportedCurrency } from '@/tools/shared/currency';
import { PensionForm } from './PensionForm';
import { PensionResults } from './PensionResults';
import {
  createDefaultInput,
  createEmptyInput,
  type PensionFieldErrors,
  type PensionInput,
  type PensionResult,
} from './types';
import { validatePensionInput } from './validation';

function inputsEqual(a: PensionInput, b: PensionInput): boolean {
  return (
    a.retirementAge === b.retirementAge &&
    a.lumpSum === b.lumpSum &&
    a.investmentReturn === b.investmentReturn &&
    a.monthlyPension === b.monthlyPension &&
    a.cola === b.cola &&
    a.currency === b.currency
  );
}

export function PensionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [baseline, setBaseline] = React.useState<PensionInput>(() => defaults);
  const [input, setInput] = React.useState<PensionInput>(() => defaults);
  const [errors, setErrors] = React.useState<PensionFieldErrors>({});
  const [result, setResult] = React.useState<PensionResult | null>(() =>
    validatePensionInput(defaults).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: PensionInput) => {
    const validation = validatePensionInput(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleCurrencyChange = (next: SupportedCurrency) => {
    if (next === input.currency) return;
    apply({ ...input, currency: next });
  };

  const handleCalculate = () => {
    const validation = validatePensionInput(input);
    setErrors(validation.errors);
    setResult(validation.result);
    if (validation.result) {
      document
        .getElementById('pension-results')
        ?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validatePensionInput(fresh);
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
  const shareable = result != null;

  const summary = shareable
    ? [
        `${metadata.title} | Omega Calculators`,
        `Retirement age: ${result!.retirementAge}`,
        `Lump sum: ${result!.formattedLumpSum}`,
        `Return: ${result!.annualReturnPercent}% / yr`,
        `Monthly pension: ${result!.formattedMonthlyPension}`,
        `COLA: ${result!.colaPercent}% / yr`,
        `Depletion break-even: ${result!.breakEvenLabel}`,
        '',
        result!.summaryMessage,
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
            Lump sum vs COLA-adjusted monthly pension comparison.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <PensionForm
          input={input}
          errors={errors}
          onChange={apply}
          onCurrencyChange={handleCurrencyChange}
        />

        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            className="h-11 rounded-xl px-4 text-sm font-semibold"
            onClick={handleCalculate}
          >
            <Play className="mr-1.5 h-4 w-4" aria-hidden />
            Calculate
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-11 rounded-xl px-4 text-sm font-semibold text-accent"
            onClick={handleClear}
            disabled={!dirty && !result}
          >
            Clear
          </Button>
        </div>

        <PensionResults result={result} />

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
