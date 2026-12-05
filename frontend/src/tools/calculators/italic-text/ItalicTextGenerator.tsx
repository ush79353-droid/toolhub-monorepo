'use client';

import * as React from 'react';
import type { ToolComponentProps } from '@/tools/types';
import { CalculatorActionsBar } from '@/tools/shared/CalculatorActionsBar';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { formatCopyAll, formatResultSummary } from './calculation';
import { ItalicTextForm } from './ItalicTextForm';
import { ItalicTextResults } from './ItalicTextResults';
import {
  createBlankInput,
  createEmptyInput,
  type ItalicStyleId,
  type ItalicTextFieldErrors,
  type ItalicTextInput,
  type ItalicTextResult,
} from './types';
import { evaluateItalicText } from './validation';

const FAV_KEY = 'omega-italic-text-favorites';

function inputsEqual(a: ItalicTextInput, b: ItalicTextInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function loadFavorites(): ItalicStyleId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAV_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is ItalicStyleId => typeof x === 'string');
  } catch {
    return [];
  }
}

function saveFavorites(ids: ItalicStyleId[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FAV_KEY, JSON.stringify(ids));
  } catch {
    // ignore quota
  }
}

export function ItalicTextGenerator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<ItalicTextFieldErrors>({});
  const [result, setResult] = React.useState<ItalicTextResult | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    const favs = loadFavorites();
    const withFavs = { ...createEmptyInput(), favoriteIds: favs };
    setInput(withFavs);
    setBaseline(withFavs);
    const evaluation = evaluateItalicText(withFavs);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setHydrated(true);
  }, []);

  const commit = (next: ItalicTextInput) => {
    const evaluation = evaluateItalicText(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = { ...createEmptyInput(), favoriteIds: input.favoriteIds };
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateItalicText(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
  };

  const handleClear = () => {
    const blank = { ...createBlankInput(), favoriteIds: input.favoriteIds };
    setInput(blank);
    const evaluation = evaluateItalicText(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
  };

  const handleToggleFavorite = (id: ItalicStyleId) => {
    const nextIds = input.favoriteIds.includes(id)
      ? input.favoriteIds.filter((x) => x !== id)
      : [...input.favoriteIds, id];
    saveFavorites(nextIds);
    commit({ ...input, favoriteIds: nextIds });
  };

  const handleCopyStyle = async (id: ItalicStyleId, value: string) => {
    if (await copyTextToClipboard(value)) {
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleCopyAll = async () => {
    if (!result || result.rows.length === 0) return;
    if (await copyTextToClipboard(formatCopyAll(result.rows))) {
      setCopiedId('all');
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
            Italic Text Generator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Unicode italic · script · copy &amp; paste
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <ItalicTextForm
          input={input}
          errors={errors}
          codePointCount={[...input.text].length}
          onChange={commit}
        />
        {hydrated ? (
          <ItalicTextResults
            result={result}
            favoriteIds={input.favoriteIds}
            showDetails={input.showDetails}
            copiedId={copiedId}
            onCopy={(id, value) => void handleCopyStyle(id, value)}
            onCopyAll={() => void handleCopyAll()}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : null}

        <CalculatorActionsBar
          toolSlug={metadata.slug}
          shareUrl={
            typeof window !== 'undefined'
              ? window.location.href
              : '/tools/' + metadata.slug
          }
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
