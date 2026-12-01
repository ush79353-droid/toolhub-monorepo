'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { WindsockForm } from './WindsockForm';
import { WindsockResults } from './WindsockResults';
import {
  createBlankInput,
  createEmptyInput,
  type WindsockFieldErrors,
  type WindsockInput,
  type WindsockResult,
} from './types';
import { validateWindsockInputs } from './validation';

function inputsEqual(a: WindsockInput, b: WindsockInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function WindsockCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialValidation = validateWindsockInputs(initial);
  const [baseline, setBaseline] = React.useState<WindsockInput>(
    () => initial,
  );
  const [input, setInput] = React.useState<WindsockInput>(() =>
    initialValidation.synced
      ? { ...initial, ...initialValidation.synced }
      : initial,
  );
  const [errors, setErrors] = React.useState<WindsockFieldErrors>(
    () => initialValidation.errors,
  );
  const [result, setResult] = React.useState<WindsockResult | null>(
    () => initialValidation.result,
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: WindsockInput) => {
    const validation = validateWindsockInputs(next);
    const merged: WindsockInput = validation.synced
      ? {
          ...next,
          ...validation.synced,
          calculationSource: next.calculationSource,
          imperialUnit: next.imperialUnit,
          metricUnit: next.metricUnit,
        }
      : next;
    setInput(merged);
    setErrors(validation.errors);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    const validation = validateWindsockInputs(fresh);
    const merged = validation.synced
      ? { ...fresh, ...validation.synced }
      : fresh;
    setInput(merged);
    setBaseline(merged);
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
        'Windsock Calculator | Omega Calculators',
        '',
        `Segments ≈ ${result!.estimatedSegments}/5 | ${result!.knotsDisplay} | ${result!.mphDisplay} | ${result!.kmhDisplay} | ${result!.msDisplay} | ${result!.fpsDisplay}`,
        '',
        ...result!.formulaSteps,
        '',
        result!.interpretation,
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
            Windsock Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Segments · knots · unit convert
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <WindsockForm input={input} errors={errors} onChange={commit} />
        <WindsockResults result={result} />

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
