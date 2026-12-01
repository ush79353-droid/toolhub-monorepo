'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { QuizProteinCreatinineRatioForm } from './QuizProteinCreatinineRatioForm';
import {
  createDefaultInput,
  createEmptyInput,
  hasQuizChanges,
  type QuizProteinCreatinineRatioInput,
  type QuizProteinCreatinineRatioResult,
} from './types';
import { validateQuizProteinCreatinineRatioInput } from './validation';

export function QuizProteinCreatinineRatioCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [input, setInput] = React.useState<QuizProteinCreatinineRatioInput>(
    () => defaults,
  );
  const [result, setResult] = React.useState<QuizProteinCreatinineRatioResult>(
    () => validateQuizProteinCreatinineRatioInput(defaults).result,
  );
  const [shared, setShared] = React.useState(false);

  const dirty = hasQuizChanges(input);

  const apply = (next: QuizProteinCreatinineRatioInput) => {
    setInput(next);
    setResult(validateQuizProteinCreatinineRatioInput(next).result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    setInput(fresh);
    setResult(validateQuizProteinCreatinineRatioInput(fresh).result);
    setShared(false);
  };

  const handleClear = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setResult(validateQuizProteinCreatinineRatioInput(fresh).result);
    setShared(false);
  };

  // Educational privacy: share public page URL only — never quiz answers.
  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : '/tools/' + metadata.slug;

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
            Educational PCR quiz; not the numeric ratio calculator. Answer all
            five questions to see your score. No currency conversion.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <QuizProteinCreatinineRatioForm
          input={input}
          result={result}
          onChange={apply}
        />

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={pageUrl}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
