'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { HammingDistanceForm } from './HammingDistanceForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  createEmptyInput,
  type HammingDistanceFieldErrors,
  type HammingDistanceInput,
  type HammingDistanceResult,
} from './types';
import {
  applyHammingEdit,
  clearHammingCalculator,
  evaluateHammingDistance,
  resetHammingCalculator,
} from './validation';

function inputsEqual(
  a: HammingDistanceInput,
  b: HammingDistanceInput,
): boolean {
  return (
    a.inputSystem === b.inputSystem &&
    a.message1 === b.message1 &&
    a.message2 === b.message2
  );
}

export function HammingDistanceCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateHammingDistance(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<HammingDistanceFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<HammingDistanceResult | null>(
    () => initialEval.result,
  );
  const [incomplete, setIncomplete] = React.useState(
    () => initialEval.incomplete,
  );

  const commit = (next: HammingDistanceInput) => {
    const evaluation = evaluateHammingDistance(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setIncomplete(evaluation.incomplete);
  };

  const handleEdit = (patch: Partial<HammingDistanceInput>) => {
    commit(applyHammingEdit(input, patch));
  };

  const handleReload = () => {
    const fresh = resetHammingCalculator();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = clearHammingCalculator(input.inputSystem);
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
            Hamming Distance Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Count differing bit positions
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <HammingDistanceForm
          input={input}
          errors={errors}
          result={result}
          incomplete={incomplete}
          onEdit={handleEdit}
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
