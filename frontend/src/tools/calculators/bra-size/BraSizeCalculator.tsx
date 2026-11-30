'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatBraSize, fmt } from './calculation';
import { BraSizeForm } from './BraSizeForm';
import { BraSizeResults } from './BraSizeResults';
import {
  createBlankInput,
  createEmptyInput,
  type BraFieldErrors,
  type BraInput,
  type BraResult,
} from './types';
import { validateBraInputs } from './validation';

function inputsEqual(a: BraInput, b: BraInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BraSizeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateBraInputs(initial);
  const [baseline, setBaseline] = React.useState<BraInput>(() => initial);
  const [input, setInput] = React.useState<BraInput>(() => initial);
  const [errors, setErrors] = React.useState<BraFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<BraResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: BraInput) => {
    const validation = validateBraInputs(next);
    setInput(next);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const validation = validateBraInputs(fresh);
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
  const shareable =
    result != null && result.estimatedSize.fullSize !== '—';

  const summary = shareable
    ? [
        'Bra Size Calculator | Omega Calculators',
        '',
        `Estimated: ${formatBraSize(result!.estimatedSize)}`,
        `Underbust ${fmt(result!.underbustCm, 1)} cm · Bust ${fmt(result!.bustCm, 1)} cm · Δ ${fmt(result!.measurementDifferenceCm, 1)} cm`,
        result!.sisterSizes.smallerBand
          ? `Sister smaller band: ${formatBraSize(result!.sisterSizes.smallerBand)}`
          : null,
        result!.sisterSizes.largerBand
          ? `Sister larger band: ${formatBraSize(result!.sisterSizes.largerBand)}`
          : null,
        '',
        ...result!.formulaSteps,
        '',
        result!.disclaimer,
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
            Bra Size Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Band · cup · sister sizes
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BraSizeForm input={input} errors={errors} onChange={commit} />
        <BraSizeResults result={result} />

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
