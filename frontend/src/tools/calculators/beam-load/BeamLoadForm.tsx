'use client';

import {
  resizeLoads,
  type BeamLoadFieldErrors,
  type BeamLoadInput,
  type BeamLoadResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: BeamLoadInput;
  errors: BeamLoadFieldErrors;
  result: BeamLoadResult | null;
  onChange: (input: BeamLoadInput) => void;
}

export function BeamLoadForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BeamLoadInput>) =>
    onChange({ ...input, ...patch });

  const setLoadCount = (raw: string) => {
    const n = Number(raw);
    const count = Number.isInteger(n) ? Math.min(10, Math.max(1, n)) : 1;
    set({
      loadCount: raw,
      loads: resizeLoads(input.loads, Number.isInteger(n) ? count : input.loads.length),
    });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Vertical reactions for a simply-supported beam with up to 10 point
        loads. Downward is positive; negative Fi acts upward.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelClass} htmlFor="bl-span">
            Span length L (m)
          </label>
          <div className={shellClass}>
            <input
              id="bl-span"
              className={inputClass}
              inputMode="decimal"
              value={input.span}
              onChange={(e) => set({ span: e.target.value })}
              aria-invalid={Boolean(errors.span)}
              autoComplete="off"
            />
          </div>
          {errors.span ? (
            <p className="mt-1 text-xs text-rose-600">{errors.span}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="bl-count">
            Number of loads
          </label>
          <div className={shellClass}>
            <input
              id="bl-count"
              className={inputClass}
              inputMode="numeric"
              value={input.loadCount}
              onChange={(e) => setLoadCount(e.target.value)}
              aria-invalid={Boolean(errors.loadCount)}
              autoComplete="off"
            />
          </div>
          {errors.loadCount ? (
            <p className="mt-1 text-xs text-rose-600">{errors.loadCount}</p>
          ) : null}
        </div>
      </div>

      {input.loads.map((load, index) => (
        <div
          key={index}
          className="rounded-lg border border-border bg-white p-3 space-y-3"
        >
          <p className="text-sm font-medium text-accent">Load {index + 1}</p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass} htmlFor={`bl-f-${index}`}>
                Force F{index + 1} (kN)
              </label>
              <div className={shellClass}>
                <input
                  id={`bl-f-${index}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={load.force}
                  onChange={(e) => {
                    const loads = input.loads.map((l, i) =>
                      i === index ? { ...l, force: e.target.value } : l,
                    );
                    set({ loads });
                  }}
                  autoComplete="off"
                />
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor={`bl-x-${index}`}>
                Distance x{index + 1} (m)
              </label>
              <div className={shellClass}>
                <input
                  id={`bl-x-${index}`}
                  className={inputClass}
                  inputMode="decimal"
                  value={load.distance}
                  onChange={(e) => {
                    const loads = input.loads.map((l, i) =>
                      i === index ? { ...l, distance: e.target.value } : l,
                    );
                    set({ loads });
                  }}
                  autoComplete="off"
                />
              </div>
            </div>
          </div>
          {errors.loads?.[index] ? (
            <p className="text-xs text-rose-600">{errors.loads[index]}</p>
          ) : null}
        </div>
      ))}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Reaction RA</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.raKn} kN` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Reaction RB</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.rbKn} kN` : '—'}
          </span>
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600">{errors.form}</p>
      ) : null}
      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
