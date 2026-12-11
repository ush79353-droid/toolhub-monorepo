'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { QuizFfmiForm } from './QuizFfmiForm';
import {
  createDefaultInput,
  createEmptyInput,
  hasQuizChanges,
  type QuizFfmiInput,
  type QuizFfmiResult,
} from './types';
import { formatResultSummary } from './calculation';
import { validateQuizFfmiInput } from './validation';

export function QuizFfmiCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [input, setInput] = React.useState<QuizFfmiInput>(() => defaults);
  const [result, setResult] = React.useState<QuizFfmiResult>(() =>
    validateQuizFfmiInput(defaults).result,
  );
  const dirty = hasQuizChanges(input);

  const apply = (next: QuizFfmiInput) => {
    setInput(next);
    setResult(validateQuizFfmiInput(next).result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setResult(validateQuizFfmiInput(fresh).result);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setResult(validateQuizFfmiInput(fresh).result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

  const summary = React.useMemo(
    () => formatResultSummary(metadata.title, result, pageUrl),
    [metadata.title, pageUrl, result],
  );

  return (
    <section
      aria-label={`${metadata.title} quiz panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Quiz</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Educational FFMI quiz; not a body-composition calculator. Answer all
            eight questions in order to see your score. No currency conversion.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <QuizFfmiForm input={input} result={result} onChange={apply} />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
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
