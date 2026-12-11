'use client';

import * as React from 'react';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import type { ToolComponentProps } from '@/tools/types';
import { formatMeasure, formatResultSummary, fromMcg } from './calculation';
import { McgToIuForm, draftToInput, inputToDraft, type McgToIuDraft } from './McgToIuForm';
import { McgToIuResults } from './McgToIuResults';
import {
  DEFAULT_MCG_TO_IU_INPUT,
  type McgToIuFieldErrors,
  type McgToIuResult,
} from './types';
import { validateMcgToIu } from './validation';

function syncDraftFromResult(draft: McgToIuDraft, result: McgToIuResult): McgToIuDraft {
  if (draft.source === 'mass') {
    return { ...draft, iuDisplay: formatMeasure(result.iu) };
  }
  return {
    ...draft,
    massDisplay: formatMeasure(fromMcg(result.massMcg, draft.massUnit)),
  };
}

export function McgToIuConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<McgToIuDraft>(() => inputToDraft(DEFAULT_MCG_TO_IU_INPUT));
  const [errors, setErrors] = React.useState<McgToIuFieldErrors>({});
  const [result, setResult] = React.useState<McgToIuResult | null>(null);

  const evaluate = (next: McgToIuDraft) => {
    const input = draftToInput(next);
    const validation = validateMcgToIu(input);
    setErrors(validation.errors);
    if (!validation.isValid || !validation.result) {
      setDraft(next);
      setResult(null);
      return;
    }
    setResult(validation.result);
    setDraft(syncDraftFromResult(next, validation.result));
  };

  const handleReload = () => {
    const fresh = inputToDraft(DEFAULT_MCG_TO_IU_INPUT);
    setDraft(fresh);
    setErrors({});
    setResult(null);
  };

  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const summary = formatResultSummary(metadata.title, result, draft.massUnit, pageUrl);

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
            Substance-specific IU ↔ mcg (NIH ODS / FDA factors)
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <McgToIuForm draft={draft} errors={errors} result={result} onDraftChange={evaluate} />

        <McgToIuResults
          result={result}
          massUnit={draft.massUnit}
          invalid={Object.keys(errors).length > 0}
          isEmbed={isEmbed}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
