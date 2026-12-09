'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { DiamondProblemForm } from './DiamondProblemForm';
import {
  createBlankInput,
  createDefaultInput,
  type DiamondProblemFieldErrors,
  type DiamondProblemInput,
  type DiamondProblemResult,
} from './types';
import { evaluateDiamondProblem } from './validation';

export function DiamondProblemCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const initial = evaluateDiamondProblem(defaults);

  const [baseline, setBaseline] = React.useState(defaults);
  const [input, setInput] = React.useState<DiamondProblemInput>(defaults);
  const [errors, setErrors] = React.useState<DiamondProblemFieldErrors>(
    initial.errors,
  );
  const [result, setResult] = React.useState<DiamondProblemResult | null>(
    initial.result,
  );
  const [incomplete, setIncomplete] = React.useState(initial.incomplete);

  const apply = (next: DiamondProblemInput) => {
    const e = evaluateDiamondProblem(next);
    setInput(next);
    setErrors(e.errors);
    setResult(e.result);
    setIncomplete(e.incomplete);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary = result
    ? formatResultSummary(result, pageUrl)
    : metadata.title;
  const dirty = JSON.stringify(input) !== JSON.stringify(baseline);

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
            Diamond problem
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            factors · product · sum
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DiamondProblemForm
          input={input}
          errors={errors}
          result={result}
          incomplete={incomplete}
          onChange={apply}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          onReload={() => {
            const fresh = createDefaultInput();
            setBaseline(fresh);
            apply(fresh);
          }}
          onClear={() => {
            const blank = createBlankInput();
            blank.mode = input.mode;
            blank.knownSecondary = input.knownSecondary;
            setBaseline(blank);
            apply(blank);
          }}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
