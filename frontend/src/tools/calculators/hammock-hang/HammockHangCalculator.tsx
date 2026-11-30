'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary } from './calculation';
import { HammockHangForm } from './HammockHangForm';
import { HammockHangResults } from './HammockHangResults';
import {
  createBlankInput,
  createEmptyInput,
  type HammockHangFieldErrors,
  type HammockHangInput,
  type HammockHangResult,
} from './types';
import { evaluateHammockHang } from './validation';

function inputsEqual(a: HammockHangInput, b: HammockHangInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HammockHangCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateHammockHang(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<HammockHangFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<HammockHangResult | null>(
    () => initialEval.result
  );
  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);

  const commit = (next: HammockHangInput) => {
    const evaluation = evaluateHammockHang(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateHammockHang(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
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
    ? formatResultSummary(
        result,
        input.resultLengthUnit,
        input.forceUnit,
        typeof window !== 'undefined'
          ? window.location.href
          : '/tools/' + metadata.slug
      )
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
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Hammock Hang Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Height · angle · static tension
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HammockHangForm input={input} errors={errors} onChange={commit} />
        <HammockHangResults
          result={result}
          lengthUnit={input.resultLengthUnit}
          forceUnit={input.forceUnit}
          showTensionCompare={input.tensionCompareOpen}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !input.anchorDistance}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
