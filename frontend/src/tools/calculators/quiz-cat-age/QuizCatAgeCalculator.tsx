'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { QuizCatAgeForm } from './QuizCatAgeForm';
import {
  createDefaultInput,
  createEmptyInput,
  hasQuizChanges,
  type QuizCatAgeInput,
  type QuizCatAgeResult,
} from './types';
import { validateQuizCatAgeInput } from './validation';

export function QuizCatAgeCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [input, setInput] = React.useState<QuizCatAgeInput>(() => defaults);
  const [result, setResult] = React.useState<QuizCatAgeResult>(() =>
    validateQuizCatAgeInput(defaults).result,
  );

  const apply = (next: QuizCatAgeInput) => {
    setInput(next);
    setResult(validateQuizCatAgeInput(next).result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setResult(validateQuizCatAgeInput(fresh).result);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setResult(validateQuizCatAgeInput(fresh).result);
  };

  const dirty = hasQuizChanges(input);
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    result.complete
      ? `Score ${result.formattedScore}`
      : 'Answer all five questions to see your score.',
    pageUrl,
  ].join('\n');

  return (
    <section
      aria-label={`${metadata.title} quiz panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Quiz</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Cat age and needs — five questions.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <QuizCatAgeForm input={input} result={result} onChange={apply} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={metadata.title}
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
