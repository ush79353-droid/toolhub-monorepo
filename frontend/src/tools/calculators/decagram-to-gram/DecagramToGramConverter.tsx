'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { calculateDecagramToGram, formatMass, formatResultSummary } from './calculation';
import {
  DecagramToGramForm,
  draftToInput,
  inputToDraft,
  type DecagramToGramDraft,
} from './DecagramToGramForm';
import { DecagramToGramResults } from './DecagramToGramResults';
import {
  DEFAULT_DECAGRAM_TO_GRAM_INPUT,
  EMPTY_DECAGRAM_TO_GRAM_INPUT,
  type DecagramToGramFieldErrors,
  type DecagramToGramResult,
} from './types';
import { validateDecagramToGram } from './validation';

function syncDraftFromResult(
  draft: DecagramToGramDraft,
  result: DecagramToGramResult
): DecagramToGramDraft {
  if (draft.source === 'dag') {
    return { ...draft, g: formatMass(result.g) };
  }
  return { ...draft, dag: formatMass(result.dag) };
}

export function DecagramToGramConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<DecagramToGramDraft>(() => {
    const initial = calculateDecagramToGram(DEFAULT_DECAGRAM_TO_GRAM_INPUT);
    return {
      source: 'dag',
      dag: formatMass(initial.dag),
      g: formatMass(initial.g),
      moreOpen: false,
    };
  });
  const [errors, setErrors] = React.useState<DecagramToGramFieldErrors>({});
  const [result, setResult] = React.useState<DecagramToGramResult | null>(() =>
    calculateDecagramToGram(DEFAULT_DECAGRAM_TO_GRAM_INPUT)
  );

  const evaluate = React.useCallback(
    (next: DecagramToGramDraft) => {
      if (
        next.dag === draft.dag &&
        next.g === draft.g &&
        next.source === draft.source &&
        next.moreOpen !== draft.moreOpen
      ) {
        setDraft(next);
        return;
      }

      const parsed = draftToInput(next);
      const validation = validateDecagramToGram(parsed);
      setErrors(validation.errors);
      if (!validation.isValid) {
        setResult(null);
        setDraft(next);
        return;
      }
      const nextResult = calculateDecagramToGram(parsed);
      setResult(nextResult);
      setDraft(syncDraftFromResult(next, nextResult));
    },
    [draft]
  );

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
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
          <h2 className="text-[15px] font-semibold text-accent">Converter</h2>
          <p className="text-xs font-normal text-muted-foreground">1 dag = 10 g</p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <DecagramToGramForm
          draft={draft}
          errors={errors}
          otherUnits={result?.otherUnits ?? null}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReset={() => {
            setDraft(inputToDraft(EMPTY_DECAGRAM_TO_GRAM_INPUT));
            setErrors({});
            setResult(null);
          }}
        />
        <DecagramToGramResults
          result={result}
          invalid={Object.keys(errors).length > 0}
        />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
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