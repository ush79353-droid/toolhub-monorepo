'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMoney, fmt } from './calculation';
import { DataUsageForm } from './DataUsageForm';
import { DataUsageResults } from './DataUsageResults';
import {
  createBlankInput,
  createEmptyInput,
  type DataUsageFieldErrors,
  type DataUsageInput,
  type DataUsageResult,
} from './types';
import { validateDataUsageInputs } from './validation';

function inputsEqual(a: DataUsageInput, b: DataUsageInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function DataUsageCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateDataUsageInputs(initial);
  const [baseline, setBaseline] = React.useState<DataUsageInput>(() => initial);
  const [input, setInput] = React.useState<DataUsageInput>(() => initial);
  const [errors, setErrors] = React.useState<DataUsageFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<DataUsageResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: DataUsageInput) => {
    const validation = validateDataUsageInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateDataUsageInputs(fresh);
    setErrors(validation.errors);
    setResult(validation.result);
    setCopied(false);
    setShared(false);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
    setCopied(false);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);
  const shareable = result != null;

  const summary = shareable
    ? [
        'Data Usage Calculator | Omega Calculators',
        '',
        `Monthly: ${fmt(result!.monthlyGB, 2)} GB`,
        `Daily avg: ${fmt(result!.dailyAverageGB, 2)} GB`,
        `Weekly avg: ${fmt(result!.weeklyAverageGB, 1)} GB`,
        `Yearly est.: ${fmt(result!.annualEstimateGB, 0)} GB`,
        ...result!.breakdown.map(
          (b) => `${b.label}: ${fmt(b.monthlyGB, 2)} GB (${fmt(b.percent, 0)}%)`,
        ),
        result!.estimatedMonthlyCost != null
          ? `Est. cost: ${formatMoney(result!.estimatedMonthlyCost, result!.currency)}`
          : '',
        '',
        'Estimates only — actual usage varies by bitrate and app settings.',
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
            Data Usage Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Streaming · gaming · plan cost
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DataUsageForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <DataUsageResults result={result} />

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
