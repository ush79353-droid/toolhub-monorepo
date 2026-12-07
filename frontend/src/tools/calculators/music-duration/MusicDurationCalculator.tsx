'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { formatResultSummary } from './calculation';
import { MusicDurationForm } from './MusicDurationForm';
import {
  DISCLAIMER,
  MODEL_NOTE,
  STORED_KEY,
  STORED_MAX,
  createBlankInput,
  createEmptyInput,
  type MusicDurationFieldErrors,
  type MusicDurationInput,
  type MusicDurationResult,
  type StoredDurationEntry,
} from './types';
import { evaluateMusicDuration } from './validation';

function inputsEqual(a: MusicDurationInput, b: MusicDurationInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function readStored(): StoredDurationEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as StoredDurationEntry[];
    return Array.isArray(parsed) ? parsed.slice(0, STORED_MAX) : [];
  } catch {
    return [];
  }
}

function writeStored(entries: readonly StoredDurationEntry[]) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORED_KEY, JSON.stringify(entries.slice(0, STORED_MAX)));
}

export function MusicDurationCalculator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const initialEval = evaluateMusicDuration(initial);

  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<MusicDurationFieldErrors>(
    () => initialEval.errors,
  );
  const [result, setResult] = React.useState<MusicDurationResult | null>(
    () => initialEval.result,
  );
  const [stored, setStored] = React.useState<StoredDurationEntry[]>([]);
  const [storedOpen, setStoredOpen] = React.useState(false);

  React.useEffect(() => {
    setStored(readStored());
  }, []);

  const commit = (next: MusicDurationInput) => {
    const evaluation = evaluateMusicDuration(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = createEmptyInput();
    setBaseline(fresh);
    commit(fresh);
  };

  const handleClear = () => {
    const blank = createBlankInput();
    setBaseline(blank);
    commit(blank);
  };

  const handleStoreCurrent = () => {
    if (!result) return;
    const entry: StoredDurationEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      createdAt: new Date().toISOString(),
      bpm: result.bpm,
      timeSignatureLabel: result.timeSignatureLabel,
      measures: result.measures,
      beatUnitLabel: result.beatUnitLabel,
      phrase: result.parts.phrase,
      totalSeconds: result.totalSeconds,
    };
    const next = [entry, ...stored].slice(0, STORED_MAX);
    setStored(next);
    writeStored(next);
    setStoredOpen(true);
  };

  const handleRemoveStored = (id: string) => {
    const next = stored.filter((e) => e.id !== id);
    setStored(next);
    writeStored(next);
  };

  const handleClearStored = () => {
    setStored([]);
    writeStored([]);
  };

  const dirty = !inputsEqual(input, baseline);
  const pageUrl =
    typeof window !== 'undefined'
      ? window.location.href
      : `/tools/${metadata.slug}`;
  const summary =
    result != null ? formatResultSummary(result, pageUrl) : '';
  const copyText = result?.summaryText ?? '';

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
            Music Duration Calculator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Tempo · measures · time signature → running time
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <MusicDurationForm
          input={input}
          errors={errors}
          result={result}
          stored={stored}
          storedOpen={storedOpen}
          onChange={commit}
          onToggleStored={() => setStoredOpen((o) => !o)}
          onStoreCurrent={handleStoreCurrent}
          onRemoveStored={handleRemoveStored}
          onClearStored={handleClearStored}
        />
        {result ? (
          <p className="text-xs text-muted-foreground">{MODEL_NOTE}</p>
        ) : null}
        <p className="text-xs leading-relaxed text-muted-foreground">
          {DISCLAIMER}
        </p>
        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={pageUrl}
          shareTitle={metadata.title}
          shareText={summary || metadata.title}
          copyText={copyText || summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
