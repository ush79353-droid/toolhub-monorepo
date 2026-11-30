'use client';

import type { CursiveFontResult, CursiveStyleId } from './types';

interface Props {
  result: CursiveFontResult | null;
  favoriteIds: CursiveStyleId[];
  copiedId: string | null;
  onCopy: (id: CursiveStyleId, value: string) => void;
  onToggleFavorite: (id: CursiveStyleId) => void;
}

export function CursiveFontResults({
  result,
  favoriteIds,
  copiedId,
  onCopy,
  onToggleFavorite,
}: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Type text above to preview Unicode styles.
      </div>
    );
  }

  if (result.truncatedRejected) {
    return (
      <div
        className="rounded-xl border border-destructive/40 bg-destructive/5 px-4 py-6 text-center text-sm text-destructive"
        role="alert"
      >
        Input is over the character limit. Shorten your text to generate styles.
      </div>
    );
  }

  if (result.rows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        No styles match your search or filter.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {result.isSample ? (
        <p
          className="rounded-lg border border-border bg-muted/20 px-3 py-2 text-xs text-muted-foreground"
          role="status"
        >
          Showing sample previews for “Hello Omega Calculators”. Your typed text
          will replace these when you enter something.
        </p>
      ) : null}
      <p className="text-xs text-muted-foreground">
        {result.rows.length} style{result.rows.length === 1 ? '' : 's'}
        {!result.isSample
          ? ` · ${result.codePointCount.toLocaleString()} code points`
          : ''}
      </p>
      {result.rows.map((row) => {
        const isFav = favoriteIds.includes(row.id);
        return (
          <div
            key={row.id}
            className="rounded-xl border border-border bg-white px-3 py-3 sm:px-4"
          >
            <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-accent">{row.label}</h3>
                <p className="text-xs text-muted-foreground">{row.description}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  className="h-9 rounded-lg border border-border px-2.5 text-xs text-accent hover:bg-muted/20"
                  aria-pressed={isFav}
                  aria-label={
                    isFav
                      ? `Remove ${row.label} from favorites`
                      : `Favorite ${row.label}`
                  }
                  onClick={() => onToggleFavorite(row.id)}
                >
                  {isFav ? '★' : '☆'}
                </button>
                <button
                  type="button"
                  className="h-9 rounded-lg border border-accent bg-accent px-3 text-xs font-medium text-white hover:opacity-90"
                  onClick={() => onCopy(row.id, row.value)}
                  aria-label={`Copy ${row.label}`}
                >
                  {copiedId === row.id ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>
            <pre
              className="max-h-40 overflow-auto whitespace-pre-wrap break-words rounded-lg bg-muted/30 px-3 py-2 text-sm text-accent"
              tabIndex={0}
              aria-label={`${row.label} output`}
            >
              {row.value || ' '}
            </pre>
          </div>
        );
      })}
      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">
        Assistive technologies may announce decorative Unicode inconsistently.
        Keep the original plain text for accessibility-critical content.
      </p>
    </div>
  );
}
