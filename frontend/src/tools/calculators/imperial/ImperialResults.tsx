'use client';

import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatImperial } from './calculation';
import { fieldsForCategory } from './types';
import type { ImperialResult } from './types';

interface ImperialResultsProps {
  result: ImperialResult | null;
  invalid: boolean;
  toolSlug?: string;
  onReload: () => void;
  onClear: () => void;
  /** Eyebrow above the primary result line. */
  resultHeading?: string;
}

export function ImperialResults({
  result,
  invalid,
  toolSlug,
  onReload,
  onClear,
  resultHeading = 'Imperial conversion',
}: ImperialResultsProps) {
  if (invalid) {
    return (
      <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
        Enter a valid value for the selected measurement category.
      </p>
    );
  }

  if (!result) {
    return (
      <div className="space-y-4">
        <p className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-sm text-muted-foreground">
          Results appear after you enter a value. Choose a category, then edit any unit field.
        </p>
        <CalculatorActionsBar
          toolSlug={toolSlug}
          onReload={onReload}
          onClear={onClear}
          clearDisabled={false}
          feedbackStorageKey={toolSlug ? `tool-feedback:${toolSlug}` : undefined}
        />
      </div>
    );
  }

  const source = fieldsForCategory(result.category).find((f) => f.key === result.sourceKey);
  const preview = fieldsForCategory(result.category)
    .filter((f) => f.section !== 'other')
    .slice(0, 4);

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl border border-border bg-brand-softTeal/40 px-4 py-4 sm:px-5"
        aria-live="polite"
      >
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          {resultHeading}
        </p>
        <p className="mt-1 font-mono text-lg font-semibold tabular-nums text-accent sm:text-xl">
          {formatImperial(result.values[result.sourceKey]!, result.category)}{' '}
          {source?.symbol ?? result.sourceKey}
        </p>
        <ul className="mt-3 space-y-1 text-sm tabular-nums text-muted-foreground">
          {preview.map((field) => (
            <li key={field.key}>
              {formatImperial(result.values[field.key]!, result.category)} {field.symbol}
            </li>
          ))}
        </ul>
      </div>

      <CalculatorActionsBar
        toolSlug={toolSlug}
        onReload={onReload}
        onClear={onClear}
        clearDisabled={false}
        feedbackStorageKey={toolSlug ? `tool-feedback:${toolSlug}` : undefined}
      />
    </div>
  );
}
