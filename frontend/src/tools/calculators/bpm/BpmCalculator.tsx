'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  formatResultSummary,
  registerTap,
  resetTapState,
  trimNum,
} from './calculation';
import { BpmForm } from './BpmForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  createEmptyTapState,
  type BpmFieldErrors,
  type BpmInput,
  type BpmResult,
  type TapTempoState,
} from './types';
import { evaluateBpm } from './validation';

function inputsEqual(a: BpmInput, b: BpmInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function BpmCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateBpm(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<BpmFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<BpmResult | null>(
    () => initialEval.result
  );
  const [tap, setTap] = React.useState<TapTempoState>(() =>
    createEmptyTapState()
  );
  const derivedCountRef = React.useRef<number | null>(null);

  const commit = (next: BpmInput) => {
    const evaluation = evaluateBpm(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    derivedCountRef.current = evaluation.derivedBpmFromCount;
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    setTap(resetTapState());
    commit(fresh);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    setTap(resetTapState());
    commit(blank);
  };

  const handleTap = () => {
    const now =
      typeof performance !== 'undefined' && performance.now
        ? performance.now()
        : Date.now();
    setTap((prev) => registerTap(prev, now));
  };

  const handleTapReset = () => setTap(resetTapState());

  const handleApplyTapBpm = () => {
    if (tap.bpm == null) return;
    commit({ ...input, bpm: trimNum(tap.bpm, 4) });
  };

  const handleApplyCountBpm = () => {
    const evaluation = evaluateBpm(input);
    if (evaluation.derivedBpmFromCount == null) {
      setErrors(evaluation.errors);
      return;
    }
    commit({
      ...input,
      bpm: trimNum(evaluation.derivedBpmFromCount, 4),
    });
  };

  const dirty = !inputsEqual(input, baseline) || tap.tapCount > 0;
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';
  const copyText = result?.summaryText ?? '';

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
            BPM Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Tap tempo · beat &amp; note durations
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BpmForm
          input={input}
          errors={errors}
          result={result}
          tap={tap}
          onChange={commit}
          onTap={handleTap}
          onTapReset={handleTapReset}
          onApplyTapBpm={handleApplyTapBpm}
          onApplyCountBpm={handleApplyCountBpm}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={copyText || summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
