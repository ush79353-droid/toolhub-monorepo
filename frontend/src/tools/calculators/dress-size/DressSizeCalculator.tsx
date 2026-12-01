'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatMeasure } from './calculation';
import { DressSizeForm } from './DressSizeForm';
import { DressSizeResults } from './DressSizeResults';
import {
  createBlankInput,
  createEmptyInput,
  labelForSystem,
  type DressSizeFieldErrors,
  type DressSizeInput,
  type DressSizeResult,
} from './types';
import { validateDressMeasurements } from './validation';

function inputsEqual(a: DressSizeInput, b: DressSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function DressSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateDressMeasurements(initial);
  const [baseline, setBaseline] = React.useState<DressSizeInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<DressSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<DressSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<DressSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: DressSizeInput) => {
    const validation = validateDressMeasurements(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateDressMeasurements(fresh);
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
        'Dress Size Calculator | Omega Calculators',
        '',
        `Bust: ${formatMeasure(result!.bustCm, input.unit)}`,
        `Waist: ${formatMeasure(result!.waistCm, input.unit)}`,
        `Hips: ${formatMeasure(result!.hipsCm, input.unit)}`,
        result!.recommended
          ? `Recommended: ${labelForSystem(result!.recommended, input.preferredSystem)} (US ${result!.recommended.usSize} / UK ${result!.recommended.ukSize} / EU ${result!.recommended.euSize} / ${result!.recommended.internationalSize})`
          : 'Recommended: outside chart range',
        '',
        result!.fitGuidance,
        '',
        result!.chartSource,
        '',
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
            Dress Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Bust · waist · hips
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DressSizeForm input={input} errors={errors} onChange={commit} />
        <DressSizeResults
          result={result}
          preferredSystem={input.preferredSystem}
          displayUnit={input.unit}
        />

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
