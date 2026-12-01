'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import {
  formatFractionalInches,
  fmt,
  convertFromInches,
} from './calculation';
import { BlindSizeForm } from './BlindSizeForm';
import { BlindSizeResults } from './BlindSizeResults';
import {
  MOUNT_LABELS,
  createBlankInput,
  createEmptyInput,
  type BlindSizeFieldErrors,
  type BlindSizeInput,
  type BlindSizeResult,
} from './types';
import { validateBlindMeasurements } from './validation';

function inputsEqual(a: BlindSizeInput, b: BlindSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BlindSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateBlindMeasurements(initial);
  const [baseline, setBaseline] = React.useState<BlindSizeInput>(() => initial);
  const [input, setInput] = React.useState<BlindSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<BlindSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<BlindSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: BlindSizeInput) => {
    const validation = validateBlindMeasurements(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateBlindMeasurements(fresh);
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
        'Blind Size Calculator | Omega Calculators',
        '',
        `Mount: ${MOUNT_LABELS[result!.mountType]}`,
        `Order: ${formatFractionalInches(result!.orderingWidthIn)} × ${formatFractionalInches(result!.orderingHeightIn)} in`,
        `Metric: ${fmt(convertFromInches(result!.orderingWidthIn, 'cm'), 2)} × ${fmt(convertFromInches(result!.orderingHeightIn, 'cm'), 2)} cm`,
        result!.mountType === 'inside'
          ? `Wmin ${fmt(result!.measuredWidthIn, 3)} in · Hmax ${fmt(result!.measuredHeightIn, 3)} in · ΔW ${fmt(result!.widthVariationIn, 3)} · ΔH ${fmt(result!.heightVariationIn, 3)}`
          : `Opening ${fmt(result!.measuredWidthIn, 3)} × ${fmt(result!.measuredHeightIn, 3)} in`,
        '',
        'Confirm manufacturer ordering rules before purchase.',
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
            Blind Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Inside / outside · three-point measure
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BlindSizeForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        <BlindSizeResults result={result} />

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
