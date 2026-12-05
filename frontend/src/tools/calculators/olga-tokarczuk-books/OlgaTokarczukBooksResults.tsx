'use client';

import { formatReadingDuration } from './calculation';
import type { OlgaReadingResult } from './types';

interface Props {
  result: OlgaReadingResult | null;
}

export function OlgaTokarczukBooksResults({ result }: Props) {
  if (!result) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 px-4 py-6 text-center text-sm text-muted-foreground"
        aria-live="polite"
      >
        Enter a valid schedule to see recommended books.
      </div>
    );
  }

  return (
    <div className="space-y-3" aria-live="polite">
      <div className="rounded-xl border border-accent/30 bg-accent/5 px-4 py-4">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Recommended books
        </p>
        <p className="mt-1 text-xl font-semibold text-accent">
          {result.primaryLabel}
        </p>
        <p className="mt-1 text-sm text-muted-foreground">
          {result.totalPages} pages · available{' '}
          {formatReadingDuration(result.availableReadingMinutes)}
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[18rem] text-left text-sm">
          <caption className="sr-only">
            Recommended Olga Tokarczuk books with page counts and reading time
          </caption>
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">Title</th>
              <th className="px-3 py-2 font-medium">Pages</th>
              <th className="px-3 py-2 font-medium">How long</th>
            </tr>
          </thead>
          <tbody>
            {result.books.length === 0 ? (
              <tr className="border-t border-border">
                <td
                  colSpan={3}
                  className="px-3 py-4 text-center text-muted-foreground"
                >
                  No books are available for this selection.
                </td>
              </tr>
            ) : (
              result.books.map((row) => (
                <tr key={row.book.id} className="border-t border-border">
                  <td className="px-3 py-2 text-accent">
                    <span className="font-medium">{row.book.title}</span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {row.book.originalTitle} · {row.book.publicationYear}
                    </span>
                  </td>
                  <td className="px-3 py-2 tabular-nums">{row.book.pages}</td>
                  <td className="px-3 py-2">{row.formattedDuration}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <ul className="space-y-1 text-xs text-muted-foreground sm:text-sm">
        {result.secondaryLines.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      <p className="text-xs text-muted-foreground">{result.modelNote}</p>
      <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
    </div>
  );
}
