'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatLength, fmt } from './calculation';
import { HatSizeForm } from './HatSizeForm';
import { HatSizeResults } from './HatSizeResults';
import {
  CATEGORY_LABELS,
  createBlankInput,
  createEmptyInput,
  type HatSizeFieldErrors,
  type HatSizeInput,
  type HatSizeResult,
} from './types';
import { validateHeadCircumference } from './validation';

function inputsEqual(a: HatSizeInput, b: HatSizeInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HatSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateHeadCircumference(initial);
  const [baseline, setBaseline] = React.useState<HatSizeInput>(() => initial);
  const [input, setInput] = React.useState<HatSizeInput>(() => initial);
  const [errors, setErrors] = React.useState<HatSizeFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<HatSizeResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: HatSizeInput) => {
    const validation = validateHeadCircumference(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateHeadCircumference(fresh);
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
        'Hat Size Calculator | Omega Calculators',
        '',
        `Category: ${CATEGORY_LABELS[result!.category]}`,
        `Head: ${formatLength(result!.headCircumferenceCm, input.unit)} (${fmt(result!.headCircumferenceCm, 1)} cm)`,
        `Recommended: ${result!.recommendation}`,
        ...(result!.category === 'adult'
          ? [
              `International: ${result!.international ?? '—'}`,
              `US: ${result!.us ?? '—'}`,
              `UK: ${result!.uk ?? '—'}`,
              `EU: ${result!.eu ?? '—'}`,
            ]
          : [
              `Child size: ${result!.childSizeLabel ?? '—'}`,
              `Approx. age: ${result!.childAge ?? '—'}`,
            ]),
        '',
        result!.explanation,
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
            Hat Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Head circumference · US/UK/EU
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HatSizeForm input={input} errors={errors} onChange={commit} />
        <HatSizeResults
          result={result}
          displayUnit={input.unit}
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
