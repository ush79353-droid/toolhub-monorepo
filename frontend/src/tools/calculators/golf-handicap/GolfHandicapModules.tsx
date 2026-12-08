'use client';

import { Button } from '@/components/ui/button';
import { MAX_ROUNDS } from './types';
import type {
  CourseFieldErrors,
  CourseHandicapInput,
  CourseHandicapResult,
  HandicapIndexInput,
  HandicapIndexResult,
  IndexFieldErrors,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-10 w-full min-w-[4.5rem] rounded-lg border border-border bg-white px-2 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const panelClass =
  'space-y-4 rounded-xl border border-border bg-muted/35 p-4 sm:p-5';
const outClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const btnGreen = 'bg-emerald-600 text-white hover:bg-emerald-700';
const h2 = 'text-base font-semibold text-sky-800';

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function CourseHandicapModule({
  input,
  errors,
  result,
  onChange,
  onCalculate,
  onClear,
}: {
  input: CourseHandicapInput;
  errors: CourseFieldErrors;
  result: CourseHandicapResult | null;
  onChange: (next: CourseHandicapInput) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const set = (patch: Partial<CourseHandicapInput>) =>
    onChange({ ...input, ...patch });

  return (
    <section className="space-y-3">
      <h2 className={h2}>Handicap of Course Calculator</h2>
      <p className="text-sm text-muted-foreground">
        Find the course handicap for a specific golf course from your Handicap
        Index, course rating, slope, and par.
      </p>
      <div className={panelClass}>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="gh-hi">
              Index of Your Handicap
            </label>
            <input
              id="gh-hi"
              type="number"
              step="0.1"
              className={inputClass}
              value={input.handicapIndex}
              placeholder="10"
              onChange={(e) => set({ handicapIndex: e.target.value })}
            />
            <FieldError message={errors.handicapIndex} />
          </div>
          <div>
            <label className={labelClass} htmlFor="gh-cr">
              Rating of Course
            </label>
            <input
              id="gh-cr"
              type="number"
              step="0.1"
              className={inputClass}
              value={input.courseRating}
              placeholder="70"
              onChange={(e) => set({ courseRating: e.target.value })}
            />
            <FieldError message={errors.courseRating} />
          </div>
          <div>
            <label className={labelClass} htmlFor="gh-slope">
              Rating of Course Slope
            </label>
            <input
              id="gh-slope"
              type="number"
              step="1"
              className={inputClass}
              value={input.slopeRating}
              placeholder="121"
              onChange={(e) => set({ slopeRating: e.target.value })}
            />
            <FieldError message={errors.slopeRating} />
          </div>
          <div>
            <label className={labelClass} htmlFor="gh-par">
              Course Par Score
            </label>
            <input
              id="gh-par"
              type="number"
              step="1"
              className={inputClass}
              value={input.par}
              placeholder="72"
              onChange={(e) => set({ par: e.target.value })}
            />
            <FieldError message={errors.par} />
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" className={btnGreen} onClick={onCalculate}>
            Calculate
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear
          </Button>
        </div>
        {result ? (
          <div className={outClass}>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Course Handicap
            </p>
            <p className="text-3xl font-semibold tabular-nums">
              {result.courseHandicap}
            </p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              <li>Handicap Index: {result.handicapIndex}</li>
              <li>Course Rating: {result.courseRating}</li>
              <li>Slope Rating: {result.slopeRating}</li>
              <li>Par: {result.par}</li>
              <li className="font-mono">{result.formula}</li>
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function HandicapIndexModule({
  input,
  errors,
  result,
  onChange,
  onAdd,
  onRemove,
  onCalculate,
  onClear,
}: {
  input: HandicapIndexInput;
  errors: IndexFieldErrors;
  result: HandicapIndexResult | null;
  onChange: (next: HandicapIndexInput) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onCalculate: () => void;
  onClear: () => void;
}) {
  const patchRound = (
    id: string,
    field: keyof HandicapIndexInput['rounds'][number],
    value: string,
  ) => {
    onChange({
      rounds: input.rounds.map((r) =>
        r.id === id ? { ...r, [field]: value } : r,
      ),
    });
  };

  return (
    <section className="space-y-3">
      <h2 className={h2}>Index of Handicap Calculator</h2>
      <p className="text-sm text-muted-foreground">
        Compute a Handicap Index from up to {MAX_ROUNDS} recent rounds using
        WHS score differentials and the lowest-differential table.
      </p>
      <div className={panelClass}>
        {errors.form ? <FieldError message={errors.form} /> : null}
        {errors.rounds ? <FieldError message={errors.rounds} /> : null}

        <div className="overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[44rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs">
                <th className="bg-muted/40 px-2 py-2">Round</th>
                <th className="bg-sky-50 px-2 py-2">Course Rating</th>
                <th className="bg-emerald-50 px-2 py-2">Slope</th>
                <th className="bg-amber-50 px-2 py-2">18-Hole Score</th>
                <th className="bg-violet-50 px-2 py-2">9-Hole Score</th>
                <th className="bg-emerald-50/80 px-2 py-2">PCC</th>
                <th className="bg-muted/40 px-2 py-2"> </th>
              </tr>
            </thead>
            <tbody>
              {input.rounds.map((r, i) => (
                <tr key={r.id} className="border-b border-border/70">
                  <td className="px-2 py-1.5 tabular-nums text-muted-foreground">
                    {i + 1}
                  </td>
                  <td className="bg-sky-50/40 px-1 py-1">
                    <input
                      className={inputClass}
                      type="number"
                      step="0.1"
                      value={r.courseRating}
                      aria-label={`Round ${i + 1} course rating`}
                      onChange={(e) =>
                        patchRound(r.id, 'courseRating', e.target.value)
                      }
                    />
                  </td>
                  <td className="bg-emerald-50/40 px-1 py-1">
                    <input
                      className={inputClass}
                      type="number"
                      step="1"
                      value={r.slopeRating}
                      aria-label={`Round ${i + 1} slope`}
                      onChange={(e) =>
                        patchRound(r.id, 'slopeRating', e.target.value)
                      }
                    />
                  </td>
                  <td className="bg-amber-50/40 px-1 py-1">
                    <input
                      className={inputClass}
                      type="number"
                      step="1"
                      value={r.score18}
                      aria-label={`Round ${i + 1} 18-hole score`}
                      onChange={(e) =>
                        patchRound(r.id, 'score18', e.target.value)
                      }
                    />
                  </td>
                  <td className="bg-violet-50/40 px-1 py-1">
                    <input
                      className={inputClass}
                      type="number"
                      step="1"
                      value={r.score9}
                      aria-label={`Round ${i + 1} 9-hole score`}
                      onChange={(e) =>
                        patchRound(r.id, 'score9', e.target.value)
                      }
                    />
                  </td>
                  <td className="bg-emerald-50/30 px-1 py-1">
                    <input
                      className={inputClass}
                      type="number"
                      step="1"
                      value={r.pcc}
                      aria-label={`Round ${i + 1} PCC`}
                      onChange={(e) => patchRound(r.id, 'pcc', e.target.value)}
                    />
                  </td>
                  <td className="px-1 py-1">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      aria-label={`Remove round ${i + 1}`}
                      onClick={() => onRemove(r.id)}
                    >
                      ✕
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={input.rounds.length >= MAX_ROUNDS}
            onClick={onAdd}
          >
            + Add Round
          </Button>
          {input.rounds.length >= MAX_ROUNDS ? (
            <span className="text-xs text-muted-foreground">
              Maximum of {MAX_ROUNDS} rounds reached.
            </span>
          ) : null}
        </div>

        <div className="flex flex-wrap gap-2">
          <Button type="button" className={btnGreen} onClick={onCalculate}>
            Calculate Handicap Index
          </Button>
          <Button type="button" variant="outline" onClick={onClear}>
            Clear All
          </Button>
        </div>

        {result ? (
          <div className="space-y-3">
            <div className={outClass}>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Your Handicap Index
              </p>
              <p className="text-3xl font-semibold tabular-nums">
                {Number.isFinite(result.handicapIndex)
                  ? result.handicapIndex.toFixed(1)
                  : '—'}
              </p>
              <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
                <li>Eligible differentials: {result.eligibleCount}</li>
                <li>Differentials used: {result.usedCount}</li>
                <li>WHS initial adjustment: {result.adjustment}</li>
              </ul>
              {result.warnings.length ? (
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-amber-800">
                  {result.warnings.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
              ) : null}
            </div>

            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[20rem] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-border text-left">
                    <th className="px-3 py-2">Round</th>
                    <th className="px-3 py-2">Score Differential</th>
                    <th className="px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {result.differentials.map((row) => (
                    <tr
                      key={`${row.roundLabel}-${row.status}-${row.detail}`}
                      className="border-b border-border/70"
                    >
                      <td className="px-3 py-1.5">{row.roundLabel}</td>
                      <td className="px-3 py-1.5 tabular-nums">
                        {row.differential == null
                          ? '—'
                          : row.differential.toFixed(1)}
                      </td>
                      <td className="px-3 py-1.5 text-xs text-muted-foreground">
                        {row.status} · {row.detail}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
