'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { CommuteForm } from './CommuteForm';
import { CommuteResults } from './CommuteResults';
import {
  createEmptyInput,
  createExampleInput,
  type CommuteFieldErrors,
  type CommuteInput,
  type CommuteResult,
} from './types';
import { validateCommuteInputs } from './validation';

function inputsEqual(a: CommuteInput, b: CommuteInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CommuteCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<CommuteInput>(() => initial);
  const [input, setInput] = React.useState<CommuteInput>(() => initial);
  const [errors, setErrors] = React.useState<CommuteFieldErrors>({});
  const [result, setResult] = React.useState<CommuteResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: CommuteInput) => {
    const validation = validateCommuteInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    setInput(createEmptyInput());
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        metadata.title,
        '',
        result!.formattedPrimary,
        result!.primaryLabel,
        `Distance: ${result!.oneWayKm.toFixed(2)} km one-way`,
        `Monthly distance: ${result!.monthlyDistanceKm.toFixed(2)} km`,
        result!.monthlyCarCostPerPerson != null
          ? `Car / person / month: ${formatCurrencyValue(result!.monthlyCarCostPerPerson, result!.currency)}`
          : null,
        result!.monthlyPublicTransportCost != null
          ? `Transit / month: ${formatCurrencyValue(result!.monthlyPublicTransportCost, result!.currency)}`
          : null,
        result!.monthlySavings != null
          ? `Monthly savings: ${formatCurrencyValue(result!.monthlySavings, result!.currency)}`
          : null,
        result!.comparisonNote,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ]
        .filter((line): line is string => line != null)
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
            Commute Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Car vs public transport commuting costs
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CommuteForm
          input={input}
          errors={errors}
          onChange={commit}
          onLoadExample={() => commit(createExampleInput())}
        />
        <CommuteResults result={result} />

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
