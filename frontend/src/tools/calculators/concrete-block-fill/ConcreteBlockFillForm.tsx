'use client';

import type {
  ConcreteBlockFillFieldErrors,
  ConcreteBlockFillInput,
  ConcreteBlockFillResult,
  WebCount,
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
const sectionClass =
  'space-y-3 rounded-xl border border-border bg-muted/15 p-3 sm:p-4';

interface Props {
  input: ConcreteBlockFillInput;
  errors: ConcreteBlockFillFieldErrors;
  result: ConcreteBlockFillResult | null;
  onChange: (input: ConcreteBlockFillInput) => void;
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
      <label className={labelClass} htmlFor={`cbf-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`cbf-${id}`}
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

function ResultRow({
  label,
  value,
  unit,
}: {
  label: string;
  value: string;
  unit?: string;
}) {
  return (
    <div className={resultRowClass}>
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="text-sm font-semibold tabular-nums text-accent">
        {value}
        {unit ? (
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function ConcreteBlockFillForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ConcreteBlockFillInput>) =>
    onChange({ ...input, ...patch });

  const applyPresetThickness = (cm: string) =>
    set({ blockThicknessCm: cm, blockWidthCm: '40', blockHeightCm: '20' });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate grout/concrete to fill hollow-block cores. Core volume =
        (w−n·wₑ)·(t−2s)·h.
      </p>

      <div className={sectionClass}>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="ww"
            label="Wall width"
            unit="m"
            value={input.wallWidthM}
            error={errors.wallWidthM}
            onChange={(wallWidthM) => set({ wallWidthM })}
          />
          <Field
            id="wh"
            label="Wall height"
            unit="m"
            value={input.wallHeightM}
            error={errors.wallHeightM}
            onChange={(wallHeightM) => set({ wallHeightM })}
          />
        </div>

        <fieldset>
          <legend className={labelClass}>Number of webs</legend>
          <div className="flex flex-col gap-1.5 text-sm">
            {(
              [
                [2, '2 (2 end webs)'],
                [3, '3 (2 end webs & 1 inner web)'],
                [4, '4 (2 end webs & 2 inner webs)'],
              ] as const
            ).map(([n, label]) => (
              <label key={n} className="flex items-center gap-2">
                <input
                  type="radio"
                  checked={input.webCount === n}
                  onChange={() => set({ webCount: n as WebCount })}
                />
                {label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="bw"
            label="Block width (w)"
            unit="cm"
            value={input.blockWidthCm}
            error={errors.blockWidthCm}
            onChange={(blockWidthCm) => set({ blockWidthCm })}
          />
          <Field
            id="bh"
            label="Block height (h)"
            unit="cm"
            value={input.blockHeightCm}
            error={errors.blockHeightCm}
            onChange={(blockHeightCm) => set({ blockHeightCm })}
          />
        </div>

        <div>
          <label className={labelClass} htmlFor="cbf-preset">
            Block size (thickness preset)
          </label>
          <select
            id="cbf-preset"
            className="h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring"
            value={input.blockThicknessCm}
            onChange={(e) => applyPresetThickness(e.target.value)}
          >
            <option value="10">4 inches (10 cm)</option>
            <option value="15">6 inches (15 cm)</option>
            <option value="20">8 inches (20 cm)</option>
            <option value="25">10 inches (25 cm)</option>
            <option value="30">12 inches (30 cm)</option>
          </select>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field
            id="t"
            label="Block thickness (t)"
            unit="cm"
            value={input.blockThicknessCm}
            error={errors.blockThicknessCm}
            onChange={(blockThicknessCm) => set({ blockThicknessCm })}
          />
          <Field
            id="we"
            label="End web thickness (wₑ)"
            unit="cm"
            value={input.endWebCm}
            error={errors.endWebCm}
            onChange={(endWebCm) => set({ endWebCm })}
          />
          <Field
            id="s"
            label="Shell thickness (s)"
            unit="cm"
            value={input.shellCm}
            error={errors.shellCm}
            onChange={(shellCm) => set({ shellCm })}
          />
          <Field
            id="waste"
            label="Wastage"
            unit="%"
            value={input.wastePct}
            error={errors.wastePct}
            onChange={(wastePct) => set({ wastePct })}
          />
        </div>

        {result ? (
          <ResultRow
            label="Volume of core per block"
            value={String(result.coreVolumeCm3)}
            unit="cm³"
          />
        ) : null}
      </div>

      {result ? (
        <div className={sectionClass}>
          <h3 className="text-sm font-semibold text-accent">Fill estimation</h3>
          <ResultRow
            label="Number of blocks needed"
            value={String(result.blocksNeeded)}
          />
          <ResultRow
            label="Fill volume"
            value={String(result.fillVolumeM3)}
            unit="m³"
          />
          <ResultRow
            label="Final volume"
            value={String(result.finalVolumeM3)}
            unit="m³"
          />
          <p className="pt-1 text-xs text-muted-foreground">
            {result.interpretation}
          </p>
        </div>
      ) : null}

      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
