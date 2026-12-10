'use client';

import * as React from 'react';
import { usePathname } from 'next/navigation';
import { Check, Copy, MessageSquarePlus, Share2, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { siteConfig } from '@/config/site';
import { copyTextToClipboard } from '@/tools/shared/clipboard';
import { submitToolFeedbackAction } from '@/server/feedback/actions';

export type CalculatorFeedback = 'yes' | 'no' | null;

export type CalculatorActionsBarProps = {
  /**
   * `full` = Copy/Share/Reload/Write feedback + Yes/No (default).
   * `feedback-only` = Yes/No row only (Results panels).
   */
  mode?: 'full' | 'feedback-only';
  /** Catalog slug — falls back to `/tools/:slug` or `/embed/:slug` from the URL. */
  toolSlug?: string;
  shareUrl?: string;
  shareTitle?: string;
  /** Professional result text for Web Share. Falls back to copyText. */
  shareText?: string;
  /** Professional multi-line result text for Copy result. */
  copyText?: string;
  onReload?: () => void;
  /** @deprecated Prefer `onReload`; accepted so existing callers compile. */
  onReset?: () => void;
  /** @deprecated Clear control removed; prop kept so existing callers compile. */
  onClear?: () => void;
  /** @deprecated Clear control removed; prop kept so existing callers compile. */
  clearDisabled?: boolean;
  feedbackStorageKey?: string;
  className?: string;
};

const CLIENT_KEY_STORAGE = 'omega-feedback-client-key';
const FEEDBACK_EMAIL =
  siteConfig.contact.businessEmail.trim() || siteConfig.operator.email.trim() || 'info@omegacalculators.com';

function readStoredFeedback(key: string | undefined): CalculatorFeedback {
  if (!key || typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === 'yes' || raw === 'no') return raw;
  } catch {
    // ignore
  }
  return null;
}

function writeStoredFeedback(key: string | undefined, value: CalculatorFeedback) {
  if (!key || typeof window === 'undefined') return;
  try {
    if (value == null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

function getOrCreateClientKey(): string {
  try {
    const existing = window.localStorage.getItem(CLIENT_KEY_STORAGE);
    if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) return existing;
    const fresh =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/-/g, '')
        : `k${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
    window.localStorage.setItem(CLIENT_KEY_STORAGE, fresh);
    return fresh;
  } catch {
    return `k${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
  }
}

function slugFromPath(pathname: string | null): string | null {
  if (!pathname) return null;
  const m = pathname.match(/\/(?:tools|embed)\/([^/?#]+)/);
  return m?.[1] ? decodeURIComponent(m[1]) : null;
}

/**
 * Shared Copy / Share / Reload / Write feedback + Yes/No strip.
 * Feedback votes persist via Server Action → Express → Mongo when a slug is known.
 */
export function CalculatorActionsBar({
  mode = 'full',
  toolSlug,
  shareUrl,
  shareTitle = '',
  shareText,
  copyText,
  onReload,
  onReset,
  feedbackStorageKey,
  className = '',
}: CalculatorActionsBarProps) {
  const reload = onReload ?? onReset;
  const pathname = usePathname();
  const resolvedSlug = toolSlug || slugFromPath(pathname);
  const storageKey =
    feedbackStorageKey ||
    (resolvedSlug ? `tool-feedback:${resolvedSlug}` : undefined);

  const [copied, setCopied] = React.useState(false);
  const [shared, setShared] = React.useState(false);
  const [canShare, setCanShare] = React.useState(false);
  const [feedback, setFeedback] = React.useState<CalculatorFeedback>(null);
  const [feedbackBusy, setFeedbackBusy] = React.useState(false);
  const [feedbackError, setFeedbackError] = React.useState<string | null>(null);
  const [writeFeedbackOpen, setWriteFeedbackOpen] = React.useState(false);
  const writeFeedbackRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setCanShare(typeof navigator !== 'undefined' && typeof navigator.share === 'function');
    setFeedback(readStoredFeedback(storageKey));
  }, [storageKey]);

  React.useEffect(() => {
    if (!writeFeedbackOpen) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setWriteFeedbackOpen(false);
    }
    function onPointerDown(event: MouseEvent) {
      if (!writeFeedbackRef.current?.contains(event.target as Node)) {
        setWriteFeedbackOpen(false);
      }
    }

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, [writeFeedbackOpen]);

  const livePageUrl = () => {
    if (typeof window !== 'undefined' && window.location?.href) {
      return window.location.href;
    }
    if (shareUrl && shareUrl.trim()) return shareUrl.trim();
    if (resolvedSlug) return `/tools/${resolvedSlug}`;
    return '';
  };

  const resultPayload = () => {
    const body = (copyText ?? shareText ?? '').trim();
    return body;
  };

  const handleCopy = async () => {
    const text = resultPayload();
    if (!text) return;
    const ok = await copyTextToClipboard(text);
    if (!ok) return;
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    const text = resultPayload();
    const url = livePageUrl();
    if (!text && !url) return;
    if (canShare) {
      try {
        await navigator.share({
          title: shareTitle || resolvedSlug || 'Omega Calculators',
          text: text || undefined,
          url: url || undefined,
        });
        setShared(true);
        window.setTimeout(() => setShared(false), 2000);
        return;
      } catch {
        // fall through — copy result text
      }
    }
    await handleCopy();
  };

  const handleFeedback = (value: 'yes' | 'no') => {
    const next = feedback === value ? null : value;
    const previous = feedback;
    setFeedback(next);
    writeStoredFeedback(storageKey, next);
    setFeedbackError(null);

    if (!resolvedSlug) return;

    setFeedbackBusy(true);
    const clientKey = getOrCreateClientKey();
    void submitToolFeedbackAction({ slug: resolvedSlug, vote: next, clientKey })
      .then((result) => {
        if (!result.success) {
          setFeedback(previous);
          writeStoredFeedback(storageKey, previous);
          setFeedbackError(result.error || 'Could not save feedback.');
          return;
        }
        if (result.data?.myVote !== undefined) {
          setFeedback(result.data.myVote);
          writeStoredFeedback(storageKey, result.data.myVote);
        }
      })
      .finally(() => setFeedbackBusy(false));
  };

  const feedbackRow = (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
      <p className="text-sm text-muted-foreground">Did we solve your problem today?</p>
      <div className="flex gap-2" role="group" aria-label="Feedback">
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={feedback === 'yes'}
          disabled={feedbackBusy}
          className={`rounded-lg text-xs ${
            feedback === 'yes' ? 'border-primary bg-primary/10 text-accent' : ''
          }`}
          onClick={() => handleFeedback('yes')}
        >
          <ThumbsUp className="mr-1.5 h-3.5 w-3.5" aria-hidden />
          Yes
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-pressed={feedback === 'no'}
          disabled={feedbackBusy}
          className={`rounded-lg text-xs ${
            feedback === 'no' ? 'border-primary bg-primary/10 text-accent' : ''
          }`}
          onClick={() => handleFeedback('no')}
        >
          <ThumbsDown className="mr-1.5 h-3.5 w-3.5" aria-hidden />
          No
        </Button>
      </div>
    </div>
  );

  if (mode === 'feedback-only') {
    return (
      <div className={className}>
        {feedbackRow}
        {feedbackError ? (
          <p className="mt-2 text-xs text-rose-600" role="status">
            {feedbackError}
          </p>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="grid grid-cols-[auto_auto_1fr] gap-3 border-t border-border pt-4">
        <button
          type="button"
          onClick={() => void handleCopy()}
          aria-label={copied ? 'Result copied' : 'Copy result'}
          disabled={!resultPayload()}
          className="flex min-w-[4.75rem] flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3.5 text-center transition-colors hover:bg-muted/20 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white shadow-xs">
            {copied ? (
              <Check className="h-4 w-4" aria-hidden />
            ) : (
              <Copy className="h-4 w-4" aria-hidden />
            )}
          </div>
          <span className="text-xs font-semibold text-accent">
            {copied ? 'Copied!' : 'Copy result'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => void handleShare()}
          aria-label={shared ? 'Shared' : 'Share result'}
          disabled={!resultPayload() && !livePageUrl()}
          className="flex min-w-[4.75rem] flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-white p-3.5 text-center transition-colors hover:bg-muted/20 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-rose-500 text-white shadow-xs">
            <Share2 className="h-4 w-4" aria-hidden />
          </div>
          <span className="text-xs font-semibold text-accent">
            {shared ? 'Shared' : 'Share result'}
          </span>
        </button>

        <div className="flex min-w-0 flex-col gap-2">
          <Button
            type="button"
            variant="secondary"
            className="h-10 w-full justify-center rounded-xl border border-border/60 bg-secondary text-xs font-semibold text-accent hover:bg-secondary/80"
            onClick={reload}
            disabled={!reload}
          >
            Reload calculator
          </Button>
          <Button
            type="button"
            variant="outline"
            className="h-10 w-full justify-center rounded-xl border-border bg-white text-xs font-semibold text-accent hover:bg-muted/20"
            onClick={() => setWriteFeedbackOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={writeFeedbackOpen}
          >
            <MessageSquarePlus className="mr-1.5 h-3.5 w-3.5" aria-hidden />
            Write feedback
          </Button>
        </div>
      </div>

      {feedbackRow}
      {feedbackError ? (
        <p className="text-xs text-rose-600" role="status">
          {feedbackError}
        </p>
      ) : null}

      {writeFeedbackOpen ? (
        <div
          ref={writeFeedbackRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="write-feedback-title"
          className="fixed bottom-5 left-5 z-[60] w-[min(22rem,calc(100vw-2.5rem))] rounded-2xl border border-border bg-white p-4 shadow-[0_18px_40px_-20px_rgba(22,60,67,0.45)] sm:bottom-6 sm:left-6"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p id="write-feedback-title" className="text-sm font-semibold text-accent">
                Share your feedback
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                We would be grateful to hear from you. Please send your feedback to{' '}
                <a
                  href={`mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent('Omega Calculators feedback')}`}
                  className="font-medium text-primary underline-offset-2 hover:underline"
                >
                  {FEEDBACK_EMAIL}
                </a>
                . Every message is appreciated and carefully reviewed.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setWriteFeedbackOpen(false)}
              aria-label="Close feedback"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-accent"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <div className="mt-3 flex justify-end">
            <Button
              type="button"
              size="sm"
              className="rounded-lg text-xs"
              onClick={() => {
                window.location.href = `mailto:${FEEDBACK_EMAIL}?subject=${encodeURIComponent('Omega Calculators feedback')}`;
              }}
            >
              Open email
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
