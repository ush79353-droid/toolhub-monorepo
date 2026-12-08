'use client';

import type {
  TreeHeightFieldErrors,
  TreeHeightInput,
  TreeHeightLocation,
  TreeHeightMethod,
  TreeHeightResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';
const radioRow = 'flex flex-wrap gap-4 text-sm text-accent';

interface Props {
  input: TreeHeightInput;
  errors: TreeHeightFieldErrors;
  result: TreeHeightResult | null;
  onChange: (input: TreeHeightInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          autoComplete="off"
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          {unit}
        </span>
      </div>
    </div>
  );
}

function TrigDiagram() {
  return (
    <svg
      viewBox="0 0 220 120"
      className="mt-2 h-auto w-full max-w-sm text-accent"
      role="img"
      aria-label="Diagram of distance and angles to treetop and base"
    >
      <line x1="30" y1="100" x2="190" y2="100" stroke="currentColor" strokeWidth="1.5" />
      <line x1="170" y1="100" x2="170" y2="20" stroke="currentColor" strokeWidth="3" />
      <circle cx="50" cy="70" r="6" fill="currentColor" opacity="0.35" />
      <line x1="50" y1="70" x2="170" y2="20" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
      <line x1="50" y1="70" x2="170" y2="100" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
      <text x="95" y="95" fontSize="10" fill="currentColor">
        d
      </text>
      <text x="100" y="40" fontSize="10" fill="currentColor">
        β
      </text>
      <text x="115" y="85" fontSize="10" fill="currentColor">
        α
      </text>
    </svg>
  );
}

export function TreeHeightForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<TreeHeightInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>Method</legend>
          <div className={radioRow}>
            {(
              [
                ['trigonometry', 'Trigonometry'],
                ['shadow', 'Shadow measurement'],
              ] as const
            ).map(([value, label]) => (
              <label key={value} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="th-method"
                  checked={input.method === value}
                  onChange={() => set({ method: value as TreeHeightMethod })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        {input.method === 'trigonometry' ? (
          <>
            <fieldset>
              <legend className={labelClass}>Tree location</legend>
              <div className={radioRow}>
                {(
                  [
                    ['below', 'Below viewpoint'],
                    ['level', 'On level ground'],
                    ['elevated', 'On elevation'],
                  ] as const
                ).map(([value, label]) => (
                  <label key={value} className="inline-flex items-center gap-2">
                    <input
                      type="radio"
                      name="th-loc"
                      checked={input.location === value}
                      onChange={() =>
                        set({ location: value as TreeHeightLocation })
                      }
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <Num
              id="th-dist"
              label="Distance from the tree"
              value={input.distanceM}
              unit="m"
              onChange={(v) => set({ distanceM: v })}
            />
            <Num
              id="th-beta"
              label="Angle to treetop (β)"
              value={input.angleToTreetopDeg}
              unit="°"
              onChange={(v) => set({ angleToTreetopDeg: v })}
            />
            <Num
              id="th-alpha"
              label="Angle to tree base (α)"
              value={input.angleToBaseDeg}
              unit="°"
              onChange={(v) => set({ angleToBaseDeg: v })}
            />
            <TrigDiagram />
          </>
        ) : (
          <>
            <Num
              id="th-hh"
              label="Your height"
              value={input.humanHeightM}
              unit="m"
              onChange={(v) => set({ humanHeightM: v })}
            />
            <Num
              id="th-hs"
              label="Your shadow length"
              value={input.humanShadowM}
              unit="m"
              onChange={(v) => set({ humanShadowM: v })}
            />
            <Num
              id="th-ts"
              label="Tree shadow length"
              value={input.treeShadowM}
              unit="m"
              onChange={(v) => set({ treeShadowM: v })}
            />
          </>
        )}

        <div>
          <p className={labelClass}>Tree height</p>
          <div className={readClass}>
            {result ? `${result.heightM.toFixed(2)} m` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
