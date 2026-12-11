'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  buildResult,
  defaultAbsolute,
  formatResultSummary,
  millionToNumber,
} from './calculation';
import {
  NumberToMillionForm,
  defaultDraft,
  emptyDraft,
  type NumberToMillionDraft,
} from './NumberToMillionForm';
import { NumberToMillionResults } from './NumberToMillionResults';
import type {
  DecimalValue,
  NumberMillionFieldErrors,
  NumberMillionResult,
} from './types';
import { parseFieldInput } from './validation';

function draftFromAbsolute(
  absolute: DecimalValue,
  sourceField: NumberToMillionDraft['sourceField'],
  preserveRaw?: Partial<Pick<NumberToMillionDraft, 'number' | 'million'>>
): NumberToMillionDraft {
  const result = buildResult(absolute);
  return {
    sourceField,
    number: preserveRaw?.number ?? result.numberDisplay,
    million: preserveRaw?.million ?? result.millionDisplay,
  };
}

function inputRawForDraft(draft: NumberToMillionDraft): string {
  return draft.sourceField === 'number' ? draft.number : draft.million;
}

export function NumberToMillionConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<NumberToMillionDraft>(defaultDraft);
  const [errors, setErrors] = React.useState<NumberMillionFieldErrors>({});
  const [result, setResult] = React.useState<NumberMillionResult | null>(() =>
    buildResult(defaultAbsolute())
  );

  const evaluate = React.useCallback((next: NumberToMillionDraft) => {
    const field = next.sourceField;
    const raw = field === 'number' ? next.number : next.million;
    const parsed = parseFieldInput(raw, field);

    if (parsed.blank) {
      setErrors({});
      setResult(null);
      setDraft(field === 'number' ? { ...next, million: '' } : { ...next, number: '' });
      return;
    }
    if (parsed.error || !parsed.value) {
      setErrors({ [field]: parsed.error ?? 'Enter a valid number.' });
      setResult(null);
      setDraft(next);
      return;
    }

    const absolute =
      field === 'million' ? millionToNumber(parsed.value) : parsed.value;

    const nextResult = buildResult(absolute);
    setErrors({});
    setResult(nextResult);
    setDraft(
      draftFromAbsolute(absolute, field, {
        number: field === 'number' ? next.number : nextResult.numberDisplay,
        million: field === 'million' ? next.million : nextResult.millionDisplay,
      })
    );
  }, []);

  const applyExample = React.useCallback(
    (id: 1 | 2 | 3 | 4 | 5) => {
      const examples: Record<1 | 2 | 3 | 4 | 5, NumberToMillionDraft> = {
        1: { sourceField: 'number', number: '1000000', million: '' },
        2: { sourceField: 'number', number: '3500000', million: '' },
        3: { sourceField: 'number', number: '500000', million: '' },
        4: { sourceField: 'million', number: '', million: '2.5' },
        5: { sourceField: 'number', number: '12345678', million: '' },
      };
      evaluate(examples[id]);
    },
    [evaluate]
  );

  const invalid = Object.keys(errors).length > 0;
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    invalid || !result
      ? ''
      : formatResultSummary(
          metadata.title,
          result,
          pageUrl,
          draft.sourceField,
          inputRawForDraft(draft),
        );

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
            Short scale · 1 million = 10⁶
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <NumberToMillionForm
          draft={draft}
          errors={errors}
          onDraftChange={evaluate}
          onSubmit={(event) => {
            event.preventDefault();
            evaluate(draft);
          }}
          onReload={() => {
            setDraft(defaultDraft());
            setErrors({});
            setResult(buildResult(defaultAbsolute()));
          }}
          onReset={() => {
            setDraft(emptyDraft());
            setErrors({});
            setResult(null);
          }}
          onApplyExample={applyExample}
        />
        <NumberToMillionResults result={result} invalid={invalid} />
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary}
          copyText={summary}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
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