'use client';

import type { ItalicStyleId, ItalicTextResult } from './types';

interface Props {
  result: ItalicTextResult | null;
  favoriteIds: ItalicStyleId[];
  showDetails: boolean;
  copiedId: string | null;
  onCopy: (id: ItalicStyleId, value: string) => void;
  onCopyAll: () => void;
  onToggleFavorite: (id: ItalicStyleId) => void;
}

export function ItalicTextResults({
  result,
  favoriteIds,
  showDetails,
  copiedId,
  onCopy,
  onCopyAll,
  onToggleFavorite,
}: Props) {
  if (!result) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground">
        Type text above to preview Unicode italic styles.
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
        {result.codePointCount === 0
          ? 'Enter text to see italic and script Unicode styles.'
          : 'No styles match your search or favorites filter.'}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          {result.rows.length} style{result.rows.length === 1 ? '' : 's'} ·{' '}
          {result.codePointCount.toLocaleString()} code points
        </p>
        <button
          type="button"
          className="h-9 rounded-lg border border-accent bg-accent px-3 text-xs font-medium text-white hover:opacity-90"
          onClick={onCopyAll}
          aria-label="Copy all italic styles"
        >
          {copiedId === 'all' ? 'Copied all!' : 'Copy all styles'}
        </button>
      </div>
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
                {showDetails ? (
                  <p className="text-xs text-muted-foreground">
                    {row.description}
                  </p>
                ) : null}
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
    </div>
  );
}
