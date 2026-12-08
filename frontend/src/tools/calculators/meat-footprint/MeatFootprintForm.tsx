'use client';

import type {
  MeatFootprintFieldErrors,
  MeatFootprintInput,
  MeatFootprintResult,
  MeatMode,
  ResultPeriod,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const shellClass =
  'relative flex h-11 min-w-0 flex-1 items-center rounded-lg border border-border bg-white focus-within:ring-2 focus-within:ring-ring';
const inputClass =
  'h-11 w-full min-w-0 bg-transparent px-3 text-sm tabular-nums text-accent outline-none';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';
const readClass =
  'flex h-11 items-center rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: MeatFootprintInput;
  errors: MeatFootprintFieldErrors;
  result: MeatFootprintResult | null;
  onChange: (input: MeatFootprintInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Servings({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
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
        />
        <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
          /week
        </span>
      </div>
    </div>
  );
}

export function MeatFootprintForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<MeatFootprintInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <div className={sectionClass}>
        <fieldset>
          <legend className={labelClass}>I want to know…</legend>
          <div className="flex flex-col gap-2 text-sm text-accent">
            {(
              [
                ['actual', 'my actual meat footprint'],
                ['reduce', 'what happens if I eat less meat'],
              ] as const
            ).map(([id, label]) => (
              <label key={id} className="inline-flex items-center gap-2">
                <input
                  type="radio"
                  name="mf-mode"
                  checked={input.mode === id}
                  onChange={() => set({ mode: id as MeatMode })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label className={labelClass} htmlFor="mf-period">
            Result period
          </label>
          <select
            id="mf-period"
            className={selectClass}
            value={input.period}
            onChange={(e) =>
              set({ period: e.target.value as ResultPeriod })
            }
          >
            <option value="week">week</option>
            <option value="month">month</option>
            <option value="year">year</option>
          </select>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-[13px] font-medium text-accent">
          My actual meat consumption (servings/week)
        </p>
        <Servings
          id="mf-ch"
          label="Chicken / poultry"
          value={input.chickenServings}
          onChange={(v) => set({ chickenServings: v })}
        />
        <Servings
          id="mf-bf"
          label="Beef"
          value={input.beefServings}
          onChange={(v) => set({ beefServings: v })}
        />
        <Servings
          id="mf-pk"
          label="Pork"
          value={input.porkServings}
          onChange={(v) => set({ porkServings: v })}
        />
        <Servings
          id="mf-lb"
          label="Lamb"
          value={input.lambServings}
          onChange={(v) => set({ lambServings: v })}
        />
        <Servings
          id="mf-fs"
          label="Fish"
          value={input.fishServings}
          onChange={(v) => set({ fishServings: v })}
        />
      </div>

      {input.mode === 'reduce' ? (
        <div className={sectionClass}>
          <p className="text-[13px] font-medium text-accent">
            Target servings if I eat less (/week)
          </p>
          <Servings
            id="mf-ch2"
            label="Chicken / poultry"
            value={input.chickenTarget}
            onChange={(v) => set({ chickenTarget: v })}
          />
          <Servings
            id="mf-bf2"
            label="Beef"
            value={input.beefTarget}
            onChange={(v) => set({ beefTarget: v })}
          />
          <Servings
            id="mf-pk2"
            label="Pork"
            value={input.porkTarget}
            onChange={(v) => set({ porkTarget: v })}
          />
          <Servings
            id="mf-lb2"
            label="Lamb"
            value={input.lambTarget}
            onChange={(v) => set({ lambTarget: v })}
          />
          <Servings
            id="mf-fs2"
            label="Fish"
            value={input.fishTarget}
            onChange={(v) => set({ fishTarget: v })}
          />
        </div>
      ) : null}

      {result ? (
        <div className={sectionClass}>
          <div>
            <p className={labelClass}>Protein from meat</p>
            <div className={readClass}>
              <span className="flex-1">{result.proteinG}</span>
              <span className="text-xs text-muted-foreground">g/{input.period}</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Carbon footprint</p>
            <div className={readClass}>
              <span className="flex-1">{result.co2Kg}</span>
              <span className="text-xs text-muted-foreground">kg CO₂e</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Water use</p>
            <div className={readClass}>
              <span className="flex-1">{result.waterL}</span>
              <span className="text-xs text-muted-foreground">L</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Land use</p>
            <div className={readClass}>
              <span className="flex-1">{result.landUseM2}</span>
              <span className="text-xs text-muted-foreground">m²</span>
            </div>
          </div>
          <div>
            <p className={labelClass}>Feed required</p>
            <div className={readClass}>
              <span className="flex-1">{result.feedKg}</span>
              <span className="text-xs text-muted-foreground">kg</span>
            </div>
          </div>
          <p className="text-sm text-accent">{result.interpretation}</p>
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        </div>
      ) : null}

      <FieldError message={errors.form} />
    </div>
  );
}
