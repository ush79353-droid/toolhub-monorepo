'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { StarWarsMarathonForm } from './StarWarsMarathonForm';
import { StarWarsMarathonResults } from './StarWarsMarathonResults';
import {
  PROGRESS_STORAGE_KEY,
  createBlankInput,
  createEmptyInput,
  type StarWarsMarathonFieldErrors,
  type StarWarsMarathonInput,
  type StarWarsMarathonResult,
} from './types';
import { evaluateStarWarsMarathon } from './validation';

function inputsEqual(a: StarWarsMarathonInput, b: StarWarsMarathonInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function loadProgressIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === 'string');
  } catch {
    return [];
  }
}

function saveProgressIds(ids: string[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore quota / private mode
  }
}

export function StarWarsMarathonCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateStarWarsMarathon(initial);
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<StarWarsMarathonFieldErrors>(
    () => initialEval.errors
  );
  const [result, setResult] = React.useState<StarWarsMarathonResult | null>(
    () => initialEval.result
  );

  React.useEffect(() => {
    const saved = loadProgressIds().filter((id) =>
      input.selectedIds.includes(id)
    );
    if (saved.length === 0) return;
    const next = { ...input, completedIds: saved };
    const evaluation = evaluateStarWarsMarathon(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    // one-shot hydrate from localStorage
    // eslint-disable-next-line react-hooks/exhaustive-deps -- mount only
  }, []);

  const commit = (next: StarWarsMarathonInput) => {
    const evaluation = evaluateStarWarsMarathon(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    saveProgressIds(next.completedIds);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateStarWarsMarathon(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    saveProgressIds([]);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setInput(blank);
    setErrors({});
    setResult(null);
  };

  const toggleComplete = (id: string) => {
    const completedIds = input.completedIds.includes(id)
      ? input.completedIds.filter((x) => x !== id)
      : [...input.completedIds, id];
    commit({ ...input, completedIds });
  };

  const resetProgress = () => {
    commit({ ...input, completedIds: [] });
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null
      ? formatResultSummary(
          result,
          typeof window !== 'undefined'
            ? window.location.href
            : `/tools/${metadata.slug}`
        )
      : '';

  return (
    <section
      aria-label={`${metadata.title} calculator panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Star Wars Marathon Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Watch time · orders · schedule planner
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <StarWarsMarathonForm
          input={input}
          errors={errors}
          onChange={commit}
        />
        <StarWarsMarathonResults
          result={result}
          input={input}
          onToggleComplete={toggleComplete}
          onResetProgress={resetProgress}
        />

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : `/tools/${metadata.slug}`
          }
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && input.selectedIds.length === 0}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
