'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatLength, fmt } from './calculation';
import { JeansSizeForm } from './JeansSizeForm';
import { JeansSizeResults } from './JeansSizeResults';
import {
  CATEGORY_LABELS,
  METHOD_LABELS,
  createBlankInput,
  createEmptyInput,
  type JeansSizeFieldErrors,
  type JeansSizeInput,
  type JeansSizeResult,
} from './types';
import { validateJeansInputs } from './validation';

function inputsEqual(a: JeansSizeInput, b: JeansSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function JeansSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateJeansInputs(initial);
  const [baseline, setBaseline] = React.useState<JeansSizeInput>(() => initial);
  const [input, setInput] = React.useState<JeansSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<JeansSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<JeansSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: JeansSizeInput) => {
    const validation = validateJeansInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateJeansInputs(fresh);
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
        'Jeans Size Calculator | Omega Calculators',
        '',
        `Chart: ${CATEGORY_LABELS[result!.category]}`,
        `Method: ${METHOD_LABELS[result!.measurementMethod]}`,
        `Waist: ${formatLength(result!.waistCm, input.waistUnit)} (${fmt(result!.waistCm, 1)} cm)`,
        `Inseam: ${formatLength(result!.inseamCm, input.inseamUnit)}`,
        result!.combinedSize
          ? `Recommended: ${result!.combinedSize}`
          : 'Recommended: outside chart',
        result!.internationalSize
          ? `International: ${result!.internationalSize}`
          : '',
        `US/UK/EU: ${result!.usSize ?? '—'} / ${result!.ukSize ?? '—'} / ${result!.euSize ?? '—'}`,
        '',
        result!.explanation,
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
            Jeans Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Waist · inseam · W×L
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <JeansSizeForm input={input} errors={errors} onChange={commit} />
        <JeansSizeResults
          result={result}
          displayUnit={input.waistUnit}
          showChart={input.showChart}
          onToggleChart={() =>
            commit({ ...input, showChart: !input.showChart })
          }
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
