'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCurrencyValue } from '@/tools/shared/currency';
import { CarpoolingForm } from './CarpoolingForm';
import { CarpoolingResults } from './CarpoolingResults';
import {
  createEmptyInput,
  createExampleInput,
  type CarpoolingFieldErrors,
  type CarpoolingInput,
  type CarpoolingResult,
} from './types';
import { validateCarpoolingInputs } from './validation';

function inputsEqual(a: CarpoolingInput, b: CarpoolingInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function CarpoolingCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState<CarpoolingInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<CarpoolingInput>(() => initial);
  const [errors, setErrors] = React.useState<CarpoolingFieldErrors>({});
  const [result, setResult] = React.useState<CarpoolingResult | null>(null);
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: CarpoolingInput) => {
    const validation = validateCarpoolingInputs(next);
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
        `Distance: ${result!.totalDistanceKm.toFixed(2)} km`,
        `Fuel used: ${result!.fuelUsedLiters.toFixed(2)} L`,
        `Fuel cost: ${formatCurrencyValue(result!.fuelCost, result!.currency)}`,
        `People: ${result!.numberOfPeople}`,
        `Total: ${formatCurrencyValue(result!.totalTripCost, result!.currency)}`,
        `Per person: ${formatCurrencyValue(result!.costPerPerson, result!.currency)}`,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
        '',
        'Omega Calculators',
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug,
      ].join('\n')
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
            Trip Cost Calculation
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Fuel expenses &amp; passenger contributions
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CarpoolingForm
          input={input}
          errors={errors}
          onChange={commit}
          onLoadExample={() => commit(createExampleInput())}
        />
        <CarpoolingResults result={result} />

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
