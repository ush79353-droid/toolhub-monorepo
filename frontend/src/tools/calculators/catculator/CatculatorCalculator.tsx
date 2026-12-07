'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { CatculatorForm } from './CatculatorForm';
import {
  createDefaultInput,
  createEmptyInput,
  hasCatculatorChanges,
  type CatculatorInput,
  type CatculatorResult,
} from './types';
import { validateCatculatorInput } from './validation';

export function CatculatorCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const defaults = createDefaultInput();
  const [input, setInput] = React.useState(() => defaults);
  const [result, setResult] = React.useState<CatculatorResult>(() =>
    validateCatculatorInput(defaults).result,
  );

  const apply = (next: CatculatorInput) => {
    setInput(next);
    setResult(validateCatculatorInput(next).result);
  };

  const pageUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/tools/${metadata.slug}`
      : `/tools/${metadata.slug}`;

  const summary = [
    `${metadata.title} | Omega Calculators`,
    result.complete
      ? `${result.headline} (${result.scores
          .map((s) => `${s.label} ${s.percent}%`)
          .join(', ')})`
      : 'Answer all five questions to see your cat type.',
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
          <h2 className="text-[15px] font-semibold text-accent">Catculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Playful cat personality quiz — five questions.
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CatculatorForm input={input} result={result} onChange={apply} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={() => apply(createDefaultInput())}
          onClear={() => apply(createEmptyInput())}
          clearDisabled={!hasCatculatorChanges(input)}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
