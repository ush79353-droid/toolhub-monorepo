'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { fmt } from './calculation';
import { IdlingFuelForm } from './IdlingFuelForm';
import { IdlingFuelResults } from './IdlingFuelResults';
import {
  createEmptyInput,
  type IdlingFieldErrors,
  type IdlingInput,
  type IdlingResult,
} from './types';
import { validateIdlingInputs } from './validation';

function inputsEqual(a: IdlingInput, b: IdlingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function IdlingFuelConsumptionCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateIdlingInputs(initial);
  const [baseline, setBaseline] = React.useState<IdlingInput>(() => initial);
  const [input, setInput] = React.useState<IdlingInput>(() => initial);
  const [errors, setErrors] = React.useState<IdlingFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<IdlingResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: IdlingInput) => {
    const validation = validateIdlingInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateIdlingInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank: IdlingInput = {
      ...createEmptyInput(),
      engineCapacity: '',
      customConsumptionRate: '',
      idlingTime: '',
      fuelPrice: '',
      useCustomConsumption: false,
      showLongTerm: false,
      showCo2: false,
    };
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;
  const money = (n: number) =>
    result ? formatCurrencyValue(n, result.currency) : String(n);

  const summary = shareable
    ? [
        'Idling Fuel Consumption Calculator | Omega Calculators',
        '',
        `A ${input.fuelType} engine is estimated to consume ${fmt(result!.fuelConsumedLiters)} L during ${fmt(result!.totalIdlingHours, 4)} h of idling (${result!.formattedRate}), costing ${money(result!.totalIdlingCost)}.`,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
        '',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter(Boolean)
        .join('\n')
    : '';

  const handleCopy = async () => {
    if (!summary) return;
    if (await copyTextToClipboard(summary)) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Idling Fuel Consumption
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Rate · time · cost
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <IdlingFuelForm input={input} errors={errors} onChange={commit} />
        <IdlingFuelResults result={result} />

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
