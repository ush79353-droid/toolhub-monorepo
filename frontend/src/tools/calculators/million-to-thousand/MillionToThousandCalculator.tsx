'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import {
  absoluteFromMillions,
  absoluteFromThousands,
  buildResult,
  defaultAbsolute,
  formatResultSummary,
} from './calculation';
import {
  MillionToThousandForm,
  defaultDraft,
  emptyDraft,
  type MillionToThousandDraft,
} from './MillionToThousandForm';
import { MillionToThousandResults } from './MillionToThousandResults';
import type {
  DecimalValue,
  MillionThousandFieldErrors,
  MillionThousandResult,
} from './types';
import { parseFieldInput } from './validation';

function draftFromAbsolute(
  absolute: DecimalValue,
  sourceField: MillionToThousandDraft['sourceField'],
  preserveRaw?: Partial<Pick<MillionToThousandDraft, 'millions' | 'thousands' | 'decimal'>>
): MillionToThousandDraft {
  const result = buildResult(absolute);
  return {
    sourceField,
    millions: preserveRaw?.millions ?? result.millionsDisplay,
    thousands: preserveRaw?.thousands ?? result.thousandsDisplay,
    decimal: preserveRaw?.decimal ?? result.decimalDisplay,
  };
}

function inputRawForDraft(draft: MillionToThousandDraft): string {
  if (draft.sourceField === 'millions') return draft.millions;
  if (draft.sourceField === 'thousands') return draft.thousands;
  return draft.decimal;
}

export function MillionToThousandConverter({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const [draft, setDraft] = React.useState<MillionToThousandDraft>(defaultDraft);
  const [errors, setErrors] = React.useState<MillionThousandFieldErrors>({});
  const [result, setResult] = React.useState<MillionThousandResult | null>(() =>
    buildResult(defaultAbsolute())
  );

  const evaluate = React.useCallback((next: MillionToThousandDraft) => {
    const field = next.sourceField;
    const raw =
      field === 'millions'
        ? next.millions
        : field === 'thousands'
          ? next.thousands
          : next.decimal;

    const parsed = parseFieldInput(raw, field);
    if (parsed.blank) {
      setErrors({});
      setResult(null);
      if (field === 'millions') {
        setDraft({ ...next, thousands: '', decimal: '' });
      } else if (field === 'thousands') {
        setDraft({ ...next, millions: '', decimal: '' });
      } else {
        setDraft({ ...next, millions: '', thousands: '' });
      }
      return;
    }
    if (parsed.error || !parsed.value) {
      setErrors({ [field]: parsed.error ?? 'Enter a valid number.' });
      setResult(null);
      setDraft(next);
      return;
    }

    const absolute =
      field === 'millions'
        ? absoluteFromMillions(parsed.value)
        : field === 'thousands'
          ? absoluteFromThousands(parsed.value)
          : parsed.value;

    const nextResult = buildResult(absolute);
    setErrors({});
    setResult(nextResult);
    setDraft(
      draftFromAbsolute(absolute, field, {
        millions: field === 'millions' ? next.millions : nextResult.millionsDisplay,
        thousands: field === 'thousands' ? next.thousands : nextResult.thousandsDisplay,
        decimal: field === 'decimal' ? next.decimal : nextResult.decimalDisplay,
      })
    );
  }, []);

  const applyExample = React.useCallback(
    (id: 1 | 2 | 3 | 4 | 5) => {
      const examples: Record<1 | 2 | 3 | 4 | 5, MillionToThousandDraft> = {
        1: { sourceField: 'millions', millions: '1', thousands: '', decimal: '' },
        2: { sourceField: 'millions', millions: '2.5', thousands: '', decimal: '' },
        3: { sourceField: 'millions', millions: '0.5', thousands: '', decimal: '' },
        4: { sourceField: 'thousands', millions: '', thousands: '2500', decimal: '' },
        5: { sourceField: 'decimal', millions: '', thousands: '', decimal: '1e9' },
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
          inputRawForDraft(draft)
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
            1 million = 1,000 thousands
          </p>
        </div>
        {headerActions ? <div className="flex flex-wrap justify-end gap-2">{headerActions}</div> : null}
      </div>
      <div className="space-y-4 p-4 sm:p-5">
        <MillionToThousandForm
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
        <MillionToThousandResults result={result} invalid={invalid} />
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