import katex from 'katex';
import 'katex/dist/katex.min.css';

function usesTex(formula: string): boolean {
  return /\\[a-zA-Z]|[\^_]/.test(formula);
}

function renderFormula(formula: string): string | null {
  if (!usesTex(formula)) return null;
  try {
    return katex.renderToString(formula, {
      throwOnError: true,
      displayMode: true,
      output: 'htmlAndMathml',
      strict: 'ignore',
    });
  } catch {
    return null;
  }
}

/** Equation box under Verified method. TeX renders with KaTeX; a plain factor stays text. */
export function FormulaBlock({ formula, note }: { formula: string; note?: string }) {
  const lines = formula
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
  if (lines.length === 0) return null;
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-brand-softTeal/55 px-4 py-3.5 sm:px-5">
      <div className="space-y-3">
        {lines.map((line, index) => {
          const html = renderFormula(line);
          if (!html) {
            return (
              <p key={`${index}-${line}`} className="font-mono text-sm font-medium text-accent sm:text-base">
                {line}
              </p>
            );
          }
          return (
            <div
              key={`${index}-${line}`}
              className="text-accent [&_.katex-display]:my-0"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          );
        })}
      </div>
      {note?.trim() ? (
        <p className="mt-2 text-xs font-normal leading-relaxed text-muted-foreground sm:text-[13px]">{note.trim()}</p>
      ) : null}
    </div>
  );
}
