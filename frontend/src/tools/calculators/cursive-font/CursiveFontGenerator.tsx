'use client';

import * as React from 'react';
import { Share2, ThumbsDown, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { ToolComponentProps } from '@/tools/types';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import {
  formatCopyAllStyles,
  formatResultSummary,
} from './calculation';
import { CursiveFontForm } from './CursiveFontForm';
import { CursiveFontResults } from './CursiveFontResults';
import {
  createBlankInput,
  createEmptyInput,
  type CursiveFontFieldErrors,
  type CursiveFontInput,
  type CursiveFontResult,
  type CursiveStyleId,
} from './types';
import { evaluateCursiveFont } from './validation';

const FAV_KEY = 'omega-cursive-font-favorites';

function inputsEqual(a: CursiveFontInput, b: CursiveFontInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

function loadFavorites(): CursiveStyleId[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAV_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is CursiveStyleId => typeof x === 'string');
  } catch {
    return [];
  }
}

function saveFavorites(ids: CursiveStyleId[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(FAV_KEY, JSON.stringify(ids));
  } catch {
    // ignore quota
  }
}

export function CursiveFontGenerator({
  metadata,
  className = '',
  presentation = 'default',
  headerActions,
}: ToolComponentProps) {
  const isEmbed = presentation === 'embed';
  const initial = createEmptyInput();
  const [baseline, setBaseline] = React.useState(() => initial);
  const [input, setInput] = React.useState(() => initial);
  const [errors, setErrors] = React.useState<CursiveFontFieldErrors>({});
  const [result, setResult] = React.useState<CursiveFontResult | null>(null);
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [feedback, setFeedback] = React.useState<'yes' | 'no' | null>(null);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    setCanShare(typeof navigator.share === 'function');
    const favs = loadFavorites();
    const withFavs = { ...createEmptyInput(), favoriteIds: favs };
    setInput(withFavs);
    setBaseline(withFavs);
    const evaluation = evaluateCursiveFont(withFavs);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setHydrated(true);
  }, []);

  const commit = (next: CursiveFontInput) => {
    const evaluation = evaluateCursiveFont(next);
    setInput(next);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
  };

  const handleReload = () => {
    const fresh = { ...createEmptyInput(), favoriteIds: input.favoriteIds };
    setInput(fresh);
    setBaseline(fresh);
    const evaluation = evaluateCursiveFont(fresh);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setShared(false);
    setFeedback(null);
  };

  const handleClear = () => {
    const blank = { ...createBlankInput(), favoriteIds: input.favoriteIds };
    setInput(blank);
    const evaluation = evaluateCursiveFont(blank);
    setErrors(evaluation.errors);
    setResult(evaluation.result);
    setCopiedId(null);
    setShared(false);
    setFeedback(null);
  };

  const handleToggleFavorite = (id: CursiveStyleId) => {
    const nextIds = input.favoriteIds.includes(id)
      ? input.favoriteIds.filter((x) => x !== id)
      : [...input.favoriteIds, id];
    saveFavorites(nextIds);
    commit({ ...input, favoriteIds: nextIds });
  };

  const handleCopyStyle = async (id: CursiveStyleId, value: string) => {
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
            : `/tools/${metadata.slug}`
        )
      : '';

  const handleShare = async () => {
    if (!summary) return;
    if (canShare) {
      try {
        await navigator.share({ title: metadata.title, text: summary });
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
        return;
      } catch {
        // fall through
      }
    }
    if (await copyTextToClipboard(summary)) {
      setCopiedId('share');
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleCopyOriginal = async () => {
    const text = input.text || (result?.isSample ? 'Hello Omega Calculators' : '');
    if (!text) return;
    if (await copyTextToClipboard(input.text || text)) {
      setCopiedId('original');
      window.setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleCopyAll = async () => {
    if (!result || result.truncatedRejected) return;
    const blob = formatCopyAllStyles(result, input.text);
    if (await copyTextToClipboard(blob)) {
      setCopiedId('all');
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
            Cursive Font Generator
          </h2>
          <p className="text-xs font-normal text-muted-foreground">
            Unicode script · italic · decorative
          </p>
        </div>
        {headerActions ? (
          <div className="flex items-center gap-2">{headerActions}</div>
        ) : null}
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <CursiveFontForm
          input={input}
          errors={errors}
          codePointCount={[...input.text].length}
          onChange={commit}
        />
        {hydrated ? (
          <CursiveFontResults
            result={result}
            favoriteIds={input.favoriteIds}
            copiedId={copiedId}
            onCopy={(id, value) => void handleCopyStyle(id, value)}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : null}

        <div className="grid grid-cols-2 gap-3 border-t border-border pt-4 sm:grid-cols-4">
          <button
            type="button"
            onClick={() => void handleCopyOriginal()}
            disabled={!input.text && !result?.isSample}
            className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3 text-center transition-colors hover:bg-muted/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="text-xs font-semibold text-accent">
              {copiedId === 'original' ? 'Copied!' : 'Copy original'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => void handleCopyAll()}
            disabled={!result || result.truncatedRejected}
            className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3 text-center transition-colors hover:bg-muted/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <span className="text-xs font-semibold text-accent">
              {copiedId === 'all' ? 'Copied!' : 'Copy all styles'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => void handleShare()}
            disabled={!summary}
            className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3 text-center transition-colors hover:bg-muted/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Share2 className="h-4 w-4 text-rose-500" />
            <span className="text-xs font-semibold text-accent">
              {shared || copiedId === 'share' ? 'Shared' : 'Share'}
            </span>
          </button>
          <div className="flex flex-col gap-2">
            <Button
              type="button"
              variant="outline"
              className="h-9 w-full justify-center text-xs"
              onClick={handleReload}
            >
              Reset
            </Button>
            <Button
              type="button"
              variant="outline"
              className="h-9 w-full justify-center text-xs"
              onClick={handleClear}
              disabled={!dirty && !input.text}
            >
              Clear
            </Button>
          </div>
        </div>

        {!isEmbed ? (
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs text-muted-foreground">
            <span>Was this tool helpful?</span>
            <div className="flex gap-2">
              <button
                type="button"
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 ${
                  feedback === 'yes'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border'
                }`}
                onClick={() => setFeedback('yes')}
              >
                <ThumbsUp className="h-3.5 w-3.5" /> Yes
              </button>
              <button
                type="button"
                className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 ${
                  feedback === 'no'
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border'
                }`}
                onClick={() => setFeedback('no')}
              >
                <ThumbsDown className="h-3.5 w-3.5" /> No
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
