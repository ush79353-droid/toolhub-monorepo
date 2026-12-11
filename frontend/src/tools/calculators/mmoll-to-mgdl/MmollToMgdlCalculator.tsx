'use client';


import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { formatMeasure, formatResultSummary } from './calculation';
import {
  MmollToMgdlForm,
  draftToInput,
  inputToDraft,
  type MmollToMgdlDraft,
} from './MmollToMgdlForm';
import { MmollToMgdlResults } from './MmollToMgdlResults';
import {
  DEFAULT_MMOLL_TO_MGDL_INPUT,
  EMPTY_MMOLL_TO_MGDL_INPUT,
  type MmollToMgdlFieldErrors,
  type MmollToMgdlResult,
} from './types';
import { validateMmollToMgdl } from './validation';

function syncDraftFromResult(draft: MmollToMgdlDraft, result: MmollToMgdlResult): MmollToMgdlDraft {
  let next = { ...draft };
  if (result.preset) {
    if (draft.presetSource === 'mmolL') {
      next = { ...next, presetMgDlDisplay: formatMeasure(result.preset.mgDl) };
    } else {
      next = { ...next, presetMmolLDisplay: formatMeasure(result.preset.mmolL) };
    }
  }
  if (result.custom) {
    if (draft.customSource === 'mmolL') {
      next = { ...next, customMgDlDisplay: formatMeasure(result.custom.mgDl) };
    } else {
      next = { ...next, customMmolLDisplay: formatMeasure(result.custom.mmolL) };
    }
  }
  return next;
}

function draftsEqual(a: MmollToMgdlDraft, b: MmollToMgdlDraft): boolean {
  return (
    a.analyte === b.analyte &&
    a.presetSource === b.presetSource &&
    a.presetMmolLDisplay === b.presetMmolLDisplay &&
    a.presetMgDlDisplay === b.presetMgDlDisplay &&
    a.customOpen === b.customOpen &&
    a.customMolarMassDisplay === b.customMolarMassDisplay &&
    a.customSource === b.customSource &&
    a.customMmolLDisplay === b.customMmolLDisplay &&
    a.customMgDlDisplay === b.customMgDlDisplay
  );
}

function draftHasValues(draft: MmollToMgdlDraft): boolean {
  return (
    draft.presetMmolLDisplay !== '' ||
    draft.presetMgDlDisplay !== '' ||
    draft.customMolarMassDisplay !== '' ||
    draft.customMmolLDisplay !== '' ||
    draft.customMgDlDisplay !== ''
  );
}

export function MmollToMgdlCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [baseline, setBaseline] = React.useState<MmollToMgdlDraft>(() =>
    inputToDraft(DEFAULT_MMOLL_TO_MGDL_INPUT)
  );
  const [draft, setDraft] = React.useState<MmollToMgdlDraft>(() =>
    inputToDraft(DEFAULT_MMOLL_TO_MGDL_INPUT)
  );
  const [errors, setErrors] = React.useState<MmollToMgdlFieldErrors>({});
  const [result, setResult] = React.useState<MmollToMgdlResult | null>(null);

  const evaluate = (next: MmollToMgdlDraft) => {
    const input = draftToInput(next);
    const validation = validateMmollToMgdl(input);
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
    const fresh = inputToDraft(DEFAULT_MMOLL_TO_MGDL_INPUT);
    setDraft(fresh);
    setBaseline(fresh);
    setErrors({});
    setResult(null);
  };

  const handleClear = () => {
    const fresh = inputToDraft(EMPTY_MMOLL_TO_MGDL_INPUT);
    setDraft(fresh);
    setErrors({});
    setResult(null);
  };

  const dirty = !draftsEqual(draft, baseline);
  const invalid = Object.keys(errors).length > 0;
  const pageUrl =
    typeof window !== 'undefined' ? window.location.href : `/tools/${metadata.slug}`;
  const summary =
    invalid || !result
      ? ''
      : formatResultSummary(metadata.title, draftToInput(draft), result, pageUrl);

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
            mmol/L ↔ mg/dL using analyte molar mass (MW ÷ 10)
          </p>
        </div>
        {headerActions ? <div className="ml-auto flex shrink-0 items-center justify-end gap-2">{headerActions}</div> : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MmollToMgdlForm draft={draft} errors={errors} result={result} onDraftChange={evaluate} />

        <MmollToMgdlResults
          result={result}
          invalid={invalid}
          isEmbed={isEmbed}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !draftHasValues(draft)}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          copyText={summary}
          shareText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={false}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
