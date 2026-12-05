'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { Hp5eForm } from './Hp5eForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createBlankInput,
  createEmptyInput,
  type Hp5eFieldErrors,
  type Hp5eInput,
  type Hp5eResult,
} from './types';
import { evaluateHp5e, syncManualRollSlots } from './validation';

function inputsEqual(a: Hp5eInput, b: Hp5eInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function HpCalculator5e({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = syncManualRollSlots(createEmptyInput());
  const initialEval = evaluateHp5e(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<Hp5eFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<Hp5eResult | null>(
    () => initialEval.result
  );

  const commit = (next: Hp5eInput) => {
    const synced = syncManualRollSlots(next);
    const evaluation = evaluateHp5e(synced);
    setInput(synced);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const evaluation = evaluateHp5e(input);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleClear = () => {
    const blank = syncManualRollSlots(createBlankInput());
    setBaseline(blank);
    commit(blank);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';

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
            HP Calculator 5e
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Class · CON · Hill Dwarf · Tough · Hit Dice
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <Hp5eForm
          input={input}
          errors={errors}
          result={result}
          onChange={commit}
        />
        {result ? (
          <>
            <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
            <p className="text-xs text-muted-foreground">{DISCLAIMER}</p>
          </>
        ) : null}
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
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
