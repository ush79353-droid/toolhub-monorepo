'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { BreastCancerRecurrenceForm } from './BreastCancerRecurrenceForm';
import {
  createDefaultInput,
  createEmptyInput,
  inputsEqual,
  type BreastCancerRecurrenceInput,
} from './types';
import { validateBreastCancerRecurrenceInput } from './validation';

export function BreastCancerRecurrenceRiskCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createDefaultInput();
  const [baseline, setBaseline] = React.useState<BreastCancerRecurrenceInput>(
    () => initial
  );
  const [input, setInput] = React.useState<BreastCancerRecurrenceInput>(
    () => initial
  );
  const [result, setResult] = React.useState(
    () => validateBreastCancerRecurrenceInput(initial).result
  );
  const [shared, setShared] = React.useState(false);

  const apply = (next: BreastCancerRecurrenceInput) => {
    const validation = validateBreastCancerRecurrenceInput(next);
    setInput(next);
    setResult(validation.result);
  };

  const handleReload = () => {
    const fresh = createDefaultInput();
    const validation = validateBreastCancerRecurrenceInput(fresh);
    setInput(fresh);
    setBaseline(fresh);
    setResult(validation.result);
    setShared(false);
  };

  const handleClear = () => {
    const empty = createEmptyInput();
    const validation = validateBreastCancerRecurrenceInput(empty);
    setInput(empty);
    setResult(validation.result);
    setShared(false);
  };

  const dirty = !inputsEqual(input, baseline);

  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href.split('?')[0]
      : '/tools/' + metadata.slug;

  // Medical privacy: share page URL only (no clinical selections).
  const summary = [
    `${metadata.title} | Omega Calculators`,
    "Educational O'Rourke 1994 local-recurrence index — not medical advice.",
    pageUrl,
  ].join('\n');

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed ? 'shadow-sm' : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
      <h2 className="text-[15px] font-semibold text-accent">Calculator</h2>
      {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
    </div>
      <div className="space-y-4 p-4 sm:p-5">
<BreastCancerRecurrenceForm
        input={input}
        result={result}
        onChange={apply}
      />
        <CalculatorActionsBar
        toolSlug={metadata.slug}
        shareUrl={pageUrl}
        shareTitle={metadata.title}
        shareText={metadata.title}
        copyText={summary}
        onReload={handleReload}
        onClear={handleClear}
        clearDisabled={!dirty && !result}
        feedbackStorageKey={`tool-feedback:${metadata.slug}`}
      />
      </div>
    </section>
  );
}
