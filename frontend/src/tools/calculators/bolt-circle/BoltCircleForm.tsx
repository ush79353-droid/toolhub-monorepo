'use client';

import type {
  BoltCircleFieldErrors,
  BoltCircleInput,
  BoltCircleResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: BoltCircleInput;
  errors: BoltCircleFieldErrors;
  result: BoltCircleResult | null;
  onChange: (input: BoltCircleInput) => void;
}

function Field({
  id,
  label,
  unit,
  value,
  error,
  onChange,
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={`bc-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`bc-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        <span className={unitClass}>{unit}</span>
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function BoltCircleForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<BoltCircleInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Equally spaced bolt-hole coordinates: θᵢ = A + 360°·i/n, with standard
        math angles from +x (counterclockwise).
      </p>

      <div className={sectionClass}>
        <h3 className="text-sm font-semibold text-accent">Hole parameters</h3>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="n"
            label="Number of holes (n)"
            unit="—"
            value={input.holeCount}
            error={errors.holeCount}
            onChange={(holeCount) => set({ holeCount })}
          />
          <Field
            id="a"
            label="Angle of first hole (A)"
            unit="deg"
            value={input.firstAngleDeg}
            error={errors.firstAngleDeg}
            onChange={(firstAngleDeg) => set({ firstAngleDeg })}
          />
          <Field
            id="xc"
            label="Offset from center (xₑ)"
            unit="mm"
            value={input.offsetXMm}
            error={errors.offsetXMm}
            onChange={(offsetXMm) => set({ offsetXMm })}
          />
          <Field
            id="yc"
            label="Offset from center (yₑ)"
            unit="mm"
            value={input.offsetYMm}
            error={errors.offsetYMm}
            onChange={(offsetYMm) => set({ offsetYMm })}
          />
          <Field
            id="r"
            label="Radius of bolt circle (R)"
            unit="mm"
            value={input.radiusMm}
            error={errors.radiusMm}
            onChange={(radiusMm) => set({ radiusMm })}
          />
        </div>
      </div>

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}

      {result ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Hole coordinates</h3>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[280px] text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-1.5 pr-2 font-medium">#</th>
                  <th className="py-1.5 pr-2 font-medium">Angle</th>
                  <th className="py-1.5 pr-2 font-medium">X (mm)</th>
                  <th className="py-1.5 font-medium">Y (mm)</th>
                </tr>
              </thead>
              <tbody>
                {result.holes.map((h) => (
                  <tr
                    key={h.index}
                    className="border-b border-border/50 tabular-nums text-accent"
                  >
                    <td className="py-1.5 pr-2">{h.index}</td>
                    <td className="py-1.5 pr-2">{h.angleDeg}°</td>
                    <td className="py-1.5 pr-2">{h.xMm}</td>
                    <td className="py-1.5">{h.yMm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="pt-2 text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        </div>
      ) : (
        <p className="text-xs text-muted-foreground">
          Here, you&apos;ll see the coordinates of the bolt holes…
        </p>
      )}
    </div>
  );
}
