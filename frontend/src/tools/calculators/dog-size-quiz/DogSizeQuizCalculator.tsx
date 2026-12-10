'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { DogSizeQuizForm } from './DogSizeQuizForm';
import {
  createDefaultInput,
  createEmptyInput,
  type DogSizeQuizInput,
  type DogSizeQuizResult,
} from './types';
import { validateDogSizeQuizInput } from './validation';

export function DogSizeQuizCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [input, setInput] = React.useState<DogSizeQuizInput>(() => defaults);
  const [result, setResult] = React.useState<DogSizeQuizResult>(() =>
    validateDogSizeQuizInput(defaults).result,
  );

  const apply = (next: DogSizeQuizInput) => {
    setInput(next);
    setResult(validateDogSizeQuizInput(next).result);
  };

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
            Dog growth and safety — five questions.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <DogSizeQuizForm input={input} result={result} onChange={apply} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareText={summary}
          copyText={summary}
          onReset={() => apply(createEmptyInput())}
        />
      </div>
    </section>
  );
}
