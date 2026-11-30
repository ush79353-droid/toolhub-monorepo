'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatResultSummary } from './calculation';
import { BoldTextForm } from './BoldTextForm';
import { BoldTextResults } from './BoldTextResults';
import {
  createBlankInput,
  createEmptyInput,
  type BoldTextFieldErrors,
  type BoldTextInput,
  type BoldTextResult,
  type BoldTextStyleId,
} from './types';
import { evaluateBoldText } from './validation';

const FAV_KEY = 'omega-bold-text-favorites';

function inputsEqual(a: BoldTextInput, b: BoldTextInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function loadFavorites(): BoldTextStyleId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAV_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is BoldTextStyleId => typeof x === 'string');
  } catch {
    return [];
  }
}

function saveFavorites(ids: BoldTextStyleId[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FAV_KEY, JSON.stringify(ids));
  } catch {
    // ignore quota
  }
}

export function BoldTextGenerator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<BoldTextFieldErrors>({});
  const [result, setResult] = React.useState<BoldTextResult | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [shared, setShared] = React.useState(false);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const favs = loadFavorites();
    const withFavs = { ...createEmptyInput(), favoriteIds: favs };
    setInput(withFavs);
    setBaseline(withFavs);
    const evaluation = evaluateBoldText(withFavs);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setHydrated(true);
  }, []);

  const commit = (next: BoldTextInput) => {
    const evaluation = evaluateBoldText(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = { ...createEmptyInput(), favoriteIds: input.favoriteIds };
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateBoldText(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setShared(false);
  };

  const handleClear = () => {
    const blank = { ...createBlankInput(), favoriteIds: input.favoriteIds };
    setInput(blank);
    const evaluation = evaluateBoldText(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setShared(false);
  };

  const handleToggleFavorite = (id: BoldTextStyleId) => {
    const nextIds = input.favoriteIds.includes(id)
      ? input.favoriteIds.filter((x) => x !== id)
      : [...input.favoriteIds, id];
    saveFavorites(nextIds);
    commit({ ...input, favoriteIds: nextIds });
  };

  const handleCopyStyle = async (id: BoldTextStyleId, value: string) => {
    if (await copyTextToClipboard(value)) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const dirty = !inputsEqual(input, baseline);
  const summary =
    result != null && !result.truncatedRejected
      ? formatResultSummary(
          result,
          input.text,
          typeof window !== 'undefined'
            ? window.location.href
            : '/tools/' + metadata.slug
        )
      : '';

  const handleCopyOriginal = async () => {
    if (!input.text) return;
    if (await copyTextToClipboard(input.text)) {
      setCopiedId('original');
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  return (
    <section
      aria-label={`${metadata.title} tool panel`}
      className={`overflow-hidden rounded-2xl border border-border bg-white ${
        isEmbed
          ? 'shadow-sm'
          : 'shadow-[0_12px_40px_-16px_rgba(22,60,67,0.28)]'
      } ${className}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/45 px-4 py-3 sm:px-5">
        <div>
          <h2 className="text-[15px] font-semibold text-accent">
            Bold Text Generator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Unicode styles · copy &amp; paste
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <BoldTextForm
          input={input}
          errors={errors}
          codePointCount={[...input.text].length}
          onChange={commit}
        />
        {hydrated ? (
          <BoldTextResults
            result={result}
            favoriteIds={input.favoriteIds}
            copiedId={copiedId}
            onCopy={(id, value) => void handleCopyStyle(id, value)}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : null}

                <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={typeof window !== 'undefined' ? window.location.href : '/tools/' + metadata.slug}
          shareTitle={metadata.title}
          shareText={metadata.title}
          copyText={summary}
          onReload={handleReload}
          onClear={handleClear}
          clearDisabled={!dirty && !input.text}
          feedbackStorageKey={`tool-feedback:${metadata.slug}`}
        />
      </div>
    </section>
  );
}
