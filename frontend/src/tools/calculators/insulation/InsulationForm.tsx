'use client';

import { INSULATION_MATERIALS } from './calculation';
import type {
  InsulationFieldErrors,
  InsulationInput,
  InsulationResult,
  MeasureSystem,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const unitClass =
  'shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground';
const resultRowClass =
  'flex items-baseline justify-between gap-3 border-b border-border/60 py-2 last:border-0';

interface Props {
  input: InsulationInput;
  errors: InsulationFieldErrors;
  result: InsulationResult | null;
  onChange: (input: InsulationInput) => void;
}

export function InsulationForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<InsulationInput>) =>
    onChange({ ...input, ...patch });
  const thickUnit = input.system === 'metric' ? 'cm' : 'in';

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Sum layer R-values from material R-per-inch × thickness. Educational
        estimate only.
      </p>

      <div>
        <p className={labelClass}>Preferred measurement system</p>
        <div className="flex gap-4 text-sm text-accent">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="ins-sys"
              checked={input.system === 'metric'}
              onChange={() => set({ system: 'metric' as MeasureSystem })}
            />
            Metric system
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="ins-sys"
              checked={input.system === 'imperial'}
              onChange={() => set({ system: 'imperial' as MeasureSystem })}
            />
            Imperial system
          </label>
        </div>
      </div>

      {(
        [
          {
            title: 'First layer of material',
            matKey: 'layer1Material' as const,
            thKey: 'layer1Thickness' as const,
          },
          {
            title: 'Second layer of material',
            matKey: 'layer2Material' as const,
            thKey: 'layer2Thickness' as const,
          },
        ] as const
      ).map((layer) => (
        <div key={layer.matKey} className="space-y-3">
          <p className="text-[13px] font-semibold text-accent">{layer.title}</p>
          <div>
            <label className={labelClass} htmlFor={layer.matKey}>
              Material
            </label>
            <select
              id={layer.matKey}
              className={selectClass}
              value={input[layer.matKey]}
              onChange={(e) => set({ [layer.matKey]: e.target.value })}
            >
              <option value="">Select</option>
              {INSULATION_MATERIALS.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.label}
                </option>
              ))}
            </select>
            {errors[layer.matKey] ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors[layer.matKey]}
              </p>
            ) : null}
          </div>
          <div>
            <label className={labelClass} htmlFor={layer.thKey}>
              Thickness of layer
            </label>
            <div className={shellClass}>
              <input
                id={layer.thKey}
                className={inputClass}
                inputMode="decimal"
                value={input[layer.thKey]}
                onChange={(e) => set({ [layer.thKey]: e.target.value })}
                aria-invalid={Boolean(errors[layer.thKey])}
                autoComplete="off"
              />
              <span className={unitClass}>{thickUnit}</span>
            </div>
            {errors[layer.thKey] ? (
              <p className="mt-1 text-xs text-rose-600">
                {errors[layer.thKey]}
              </p>
            ) : null}
          </div>
        </div>
      ))}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <p className="mb-1 text-[13px] font-semibold text-accent">
          Total thickness and R-value
        </p>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Total thickness</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result
              ? `${result.displayThickness} ${result.thicknessUnit}`
              : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">
            {result?.rLabel ?? 'R-value'}
          </span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.displayR : '—'}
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
