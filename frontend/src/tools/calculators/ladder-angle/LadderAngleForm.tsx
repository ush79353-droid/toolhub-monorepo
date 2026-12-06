'use client';

import type {
  LadderAngleFieldErrors,
  LadderAngleInput,
  LadderAngleResult,
  LadderSetup,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: LadderAngleInput;
  errors: LadderAngleFieldErrors;
  result: LadderAngleResult | null;
  onChange: (input: LadderAngleInput) => void;
}

export function LadderAngleForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<LadderAngleInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Solve ladder reach, bottom distance, working length, and ground angle.
        Enter any two values. Educational only.
      </p>

      <fieldset className="space-y-2">
        <legend className={labelClass}>Ladder setup</legend>
        {(
          [
            ['wall', 'Leaning against wall/structure'],
            ['roof', 'Leaning against roof/edge'],
          ] as const
        ).map(([value, label]) => (
          <label
            key={value}
            className="flex items-center gap-2 text-sm text-accent"
          >
            <input
              type="radio"
              name="la-setup"
              checked={input.setup === value}
              onChange={() => set({ setup: value as LadderSetup })}
            />
            {label}
          </label>
        ))}
      </fieldset>

      <div>
        <label className={labelClass} htmlFor="la-r">
          Ladder reach (R)
        </label>
        <div className={shellClass}>
          <input
            id="la-r"
            className={inputClass}
            inputMode="decimal"
            value={input.reachM}
            onChange={(e) => set({ reachM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.reachM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.reachM}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="la-b">
          Ladder bottom (B)
        </label>
        <div className={shellClass}>
          <input
            id="la-b"
            className={inputClass}
            inputMode="decimal"
            value={input.bottomM}
            onChange={(e) => set({ bottomM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.bottomM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.bottomM}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="la-l">
          Ladder working length (L)
        </label>
        <div className={shellClass}>
          <input
            id="la-l"
            className={inputClass}
            inputMode="decimal"
            value={input.lengthM}
            onChange={(e) => set({ lengthM: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>m</span>
        </div>
        {errors.lengthM ? (
          <p className="mt-1 text-xs text-rose-600">{errors.lengthM}</p>
        ) : null}
      </div>
      <div>
        <label className={labelClass} htmlFor="la-a">
          Ladder angle (α)
        </label>
        <div className={shellClass}>
          <input
            id="la-a"
            className={inputClass}
            inputMode="decimal"
            value={input.angleDeg}
            onChange={(e) => set({ angleDeg: e.target.value })}
            autoComplete="off"
          />
          <span className={unitClass}>°</span>
        </div>
        {errors.angleDeg ? (
          <p className="mt-1 text-xs text-rose-600">{errors.angleDeg}</p>
        ) : null}
      </div>

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Solved reach</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.reachM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Solved bottom</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.bottomM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Solved length</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.lengthM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Solved angle</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? `${result.angleDeg}°` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            4:1 rule bottom (R/4)
          </span>
          <span className="tabular-nums text-accent">
            {result ? `${result.fourToOneBottomM} m` : '—'}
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
