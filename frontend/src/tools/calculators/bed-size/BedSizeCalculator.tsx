'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatBedDimensions, formatMeasurement } from './calculation';
import { BedSizeForm } from './BedSizeForm';
import { BedSizeResults } from './BedSizeResults';
import {
  REGION_LABELS,
  createBlankInput,
  createEmptyInput,
  type BedSizeFieldErrors,
  type BedSizeInput,
  type BedSizeResult,
} from './types';
import { validateBedInputs } from './validation';

function inputsEqual(a: BedSizeInput, b: BedSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BedSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateBedInputs(initial);
  const [baseline, setBaseline] = React.useState<BedSizeInput>(() => initial);
  const [input, setInput] = React.useState<BedSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<BedSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<BedSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: BedSizeInput) => {
    const validation = validateBedInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateBedInputs(fresh);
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
  const u = result?.heightUnit ?? input.heightUnit;

  const summary = shareable
    ? [
        'Bed Size Calculator | Omega Calculators',
        '',
        `Region: ${REGION_LABELS[result!.region]}`,
        `Height: ${formatMeasurement(result!.effectiveHeightCm, u)}`,
        `Sleepers: ${result!.sleeperCount}`,
        `Min length: ${formatMeasurement(result!.minimumLengthCm, u)}`,
        result!.recommended
          ? `Recommended: ${result!.recommended.name} — ${formatBedDimensions(result!.recommended, u)}`
          : 'Recommended: no matching standard size',
        result!.widthPerSleeperCm != null
          ? `Width per sleeper: ${formatMeasurement(result!.widthPerSleeperCm, u)}`
          : '',
        '',
        'Nominal chart sizes; verify with the manufacturer.',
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
            Bed Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Height · region · mattress size
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BedSizeForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <BedSizeResults result={result} />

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
