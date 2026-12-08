'use client';

import { Button } from '@/components/ui/button';
import { LovePercentageRing } from './LovePercentageRing';
import { EXAMPLE_SCORES, GUIDANCE_NOTE, type LoveFieldErrors, type LoveInput, type LoveResult } from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-4 text-sm text-accent';

interface Props {
  input: LoveInput;
  errors: LoveFieldErrors;
  result: LoveResult | null;
  onChange: (next: LoveInput) => void;
  onCalculate: () => void;
  onReset: () => void;
}

export function LoveForm({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onReset,
}: Props) {
  const set = (patch: Partial<LoveInput>) => onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={panelClass}>
        <h3 className="text-base font-semibold text-sky-800">
          Check Your Love Compatibility
        </h3>
        <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>
        {errors.form ? (
          <p className="text-xs text-destructive" role="alert">
            {errors.form}
          </p>
        ) : null}

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            onCalculate();
          }}
          noValidate
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass} htmlFor="love-name1">
                Name of Person 1
              </label>
              <input
                id="love-name1"
                type="text"
                autoComplete="off"
                className={inputClass}
                value={input.name1}
                placeholder="Enter first person's name"
                onChange={(e) => set({ name1: e.target.value })}
              />
              {errors.name1 ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.name1}
                </p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor="love-name2">
                Name of Person 2
              </label>
              <input
                id="love-name2"
                type="text"
                autoComplete="off"
                className={inputClass}
                value={input.name2}
                placeholder="Enter second person's name"
                onChange={(e) => set({ name2: e.target.value })}
              />
              {errors.name2 ? (
                <p className="mt-1 text-xs text-destructive" role="alert">
                  {errors.name2}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button type="submit" className="bg-sky-700 text-white hover:bg-sky-800">
              Calculate Love %
            </Button>
            <Button type="button" variant="outline" onClick={onReset}>
              Reset
            </Button>
          </div>
        </form>
      </div>

      {result ? (
        <div className={outClass} id="love-results" aria-live="polite">
          <h3 className="text-center text-base font-semibold text-sky-800">
            Your Love Compatibility
          </h3>
          <div className="mt-4">
            <LovePercentageRing score={result.score} />
          </div>
          <p className="mt-3 text-center text-xl font-semibold">
            {result.headline}
          </p>
          <p className="mt-1 text-center text-muted-foreground">
            {result.name1} &amp; {result.name2}
          </p>
          <p className="mt-3 text-center text-sm">{result.message}</p>
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Compatibility: {result.score}%
          </p>
          <div className="mt-4 flex justify-center">
            <Button type="button" variant="outline" onClick={onCalculate}>
              Calculate Again
            </Button>
          </div>
        </div>
      ) : null}

      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[16rem] border-collapse text-sm">
          <caption className="bg-sky-800 px-3 py-2 text-left text-sm font-semibold text-white">
            How Accurate Is This Love Calculator? See the Examples
          </caption>
          <thead>
            <tr className="border-b border-border bg-sky-700 text-left text-white">
              <th className="px-3 py-2 font-semibold">Names</th>
              <th className="px-3 py-2 font-semibold">Scores</th>
            </tr>
          </thead>
          <tbody>
            {EXAMPLE_SCORES.map((row, i) => (
              <tr
                key={row.names}
                className={
                  i % 2 === 0 ? 'bg-white' : 'bg-muted/30'
                }
              >
                <td className="border-b border-border/70 px-3 py-2">
                  {row.names}
                </td>
                <td className="border-b border-border/70 px-3 py-2 tabular-nums">
                  {row.score}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="px-3 py-2 text-xs text-muted-foreground">
          Example values are fictional illustrations for layout — not scientific
          evidence and not computed from real relationships.
        </p>
      </div>
    </div>
  );
}
