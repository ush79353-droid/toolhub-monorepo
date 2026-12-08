'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { VoltageDropForm } from './VoltageDropForm';
import { VoltageDropResults } from './VoltageDropResults';
import {
  DISCLAIMER,
  GUIDANCE_NOTE,
  MODEL_NOTE,
  createDefaultInput,
  type VoltageDropFieldErrors,
  type VoltageDropInput,
  type VoltageDropResult,
} from './types';
import {
  clearVoltageDropCalculator,
  evaluateVoltageDrop,
  resetVoltageDropCalculator,
} from './validation';

function inputsEqual(a: VoltageDropInput, b: VoltageDropInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function VoltageDropCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const initialEval = evaluateVoltageDrop(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<VoltageDropFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<VoltageDropResult | null>(
    () => initialEval.result,
  );

  const commit = (next: VoltageDropInput) => {
    const evaluation = evaluateVoltageDrop(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = resetVoltageDropCalculator(input.mode);
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = clearVoltageDropCalculator(input.mode);
    setBaseline(blank);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result?.summaryText ?? '';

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
            Voltage Drop Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            NEC · estimated · custom impedance
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        <VoltageDropForm
          input={input}
          errors={errors}
          onChange={commit}
          onClear={handleClear}
        />
        {result ? <VoltageDropResults result={result} /> : null}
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
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
