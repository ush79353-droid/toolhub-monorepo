'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateGreekGematria, formatResultSummary } from './calculation';
import {
  GreekGematriaForm,
  defaultDraft,
  emptyDraft,
  type GreekGematriaDraft,
} from './GreekGematriaForm';
import { GreekGematriaResults } from './GreekGematriaResults';
import type { GreekGematriaResult } from './types';
import { normalizeGreekGematriaInput } from './validation';

export function GreekGematriaCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<GreekGematriaDraft>(defaultDraft);
  const [error, setError] = React.useState<string | undefined>();
  const [result, setResult] = React.useState<GreekGematriaResult | null>(null);

  const evaluate = React.useCallback((next: GreekGematriaDraft) => {
    const parsed = normalizeGreekGematriaInput(next.text);
    const draftNext = { ...next, text: parsed.truncated ? parsed.value : next.text };
    setDraft(draftNext);
    setError(parsed.error);

    if (parsed.blank) {
      setResult(null);
      return;
    }

    try {
      setResult(calculateGreekGematria(parsed.value));
    } catch (err) {
      setResult(null);
      setError(err instanceof Error ? err.message : 'Unable to calculate Greek gematria.');
    }
  }, []);

  const applyExample = React.useCallback(
    (id: 1 | 2 | 3 | 4 | 5) => {
      const examples: Record<1 | 2 | 3 | 4 | 5, string> = {
        1: 'ΑΛΦΑ',
        2: 'ΛΟΓΟΣ',
        3: 'ΙΗΣΟΥΣ',
        4: 'λόγος',
        5: 'σος',
      };
      evaluate({
        ...draft,
        text: examples[id],
        stepsOpen: true,
      });
    },
    [draft, evaluate]
  );

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, result, pageUrl);

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
          <p className="text-xs font-normal text-muted-foreground">
            Greek isopsephy · traditional letter values
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <GreekGematriaForm
          draft={draft}
          error={error}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReload={() => {
            setDraft(defaultDraft());
            setError(undefined);
            setResult(null);
          }}
          onReset={() => {
            setDraft(emptyDraft());
            setError(undefined);
            setResult(null);
          }}
          onApplyExample={applyExample}
        >
          <GreekGematriaResults
            result={result}
            stepsOpen={draft.stepsOpen}
            onToggleSteps={() =>
              evaluate({ ...draft, stepsOpen: !draft.stepsOpen })
            }
          />
        </GreekGematriaForm>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          onClear={() => {
            if (typeof window !== 'undefined') window.location.reload();
          }}
          clearDisabled={false}
        />
      </div>
    </section>
  );
}