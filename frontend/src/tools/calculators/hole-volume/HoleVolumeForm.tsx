'use client';

import type {
  HoleShape,
  HoleVolumeFieldErrors,
  HoleVolumeInput,
  HoleVolumeResult,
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
const readClass =
  'flex h-11 items-center justify-between rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent';

interface Props {
  input: HoleVolumeInput;
  errors: HoleVolumeFieldErrors;
  result: HoleVolumeResult | null;
  onChange: (input: HoleVolumeInput) => void;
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
      <label className={labelClass} htmlFor={`hv-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`hv-${id}`}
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

export function HoleVolumeForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<HoleVolumeInput>) =>
    onChange({ ...input, ...patch });

  const setRadius = (circRadiusCm: string) => {
    const n = Number(circRadiusCm.trim());
    if (Number.isFinite(n) && circRadiusCm.trim() !== '') {
      set({ circRadiusCm, circDiameterCm: String(2 * n) });
      return;
    }
    set({ circRadiusCm, circDiameterCm: '' });
  };

  const setDiameter = (circDiameterCm: string) => {
    const n = Number(circDiameterCm.trim());
    if (Number.isFinite(n) && circDiameterCm.trim() !== '') {
      set({ circDiameterCm, circRadiusCm: String(n / 2) });
      return;
    }
    set({ circDiameterCm, circRadiusCm: '' });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Circular V=πr²h and rectangular V=L×W×h in cm → m³. Post concrete =
        hole volume × (1+waste%) × posts.
      </p>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Circular hole</p>
        <Field
          id="cd"
          label="Depth"
          unit="cm"
          value={input.circDepthCm}
          error={errors.circDepthCm}
          onChange={(circDepthCm) => set({ circDepthCm })}
        />
        <Field
          id="cr"
          label="Radius"
          unit="cm"
          value={input.circRadiusCm}
          error={errors.circRadiusCm}
          onChange={setRadius}
        />
        <Field
          id="cdiam"
          label="Diameter"
          unit="cm"
          value={input.circDiameterCm}
          error={errors.circDiameterCm}
          onChange={setDiameter}
        />
        <div>
          <p className={labelClass}>Volume</p>
          <div className={readClass}>
            <span>
              {result?.circVolumeM3 == null
                ? '—'
                : result.circVolumeM3.toFixed(6)}
            </span>
            <span className="text-xs text-muted-foreground">m³</span>
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">Rectangular hole</p>
        <Field
          id="rd"
          label="Depth"
          unit="cm"
          value={input.rectDepthCm}
          error={errors.rectDepthCm}
          onChange={(rectDepthCm) => set({ rectDepthCm })}
        />
        <Field
          id="rl"
          label="Length"
          unit="cm"
          value={input.rectLengthCm}
          error={errors.rectLengthCm}
          onChange={(rectLengthCm) => set({ rectLengthCm })}
        />
        <Field
          id="rw"
          label="Width"
          unit="cm"
          value={input.rectWidthCm}
          error={errors.rectWidthCm}
          onChange={(rectWidthCm) => set({ rectWidthCm })}
        />
        <div>
          <p className={labelClass}>Volume</p>
          <div className={readClass}>
            <span>
              {result?.rectVolumeM3 == null
                ? '—'
                : result.rectVolumeM3.toFixed(6)}
            </span>
            <span className="text-xs text-muted-foreground">m³</span>
          </div>
        </div>
      </div>

      <details className={sectionClass}>
        <summary className="cursor-pointer text-sm font-semibold text-accent">
          Volume of concrete for a post
        </summary>
        <div className="mt-3 space-y-3">
          <fieldset>
            <legend className={labelClass}>Hole shape for posts</legend>
            <div className="flex gap-4">
              {(
                [
                  ['circular', 'Circular'],
                  ['rectangular', 'Rectangular'],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={value}
                  className="flex cursor-pointer items-center gap-2 text-sm text-accent"
                >
                  <input
                    type="radio"
                    name="hv-post-shape"
                    checked={input.postShape === value}
                    onChange={() => set({ postShape: value as HoleShape })}
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <Field
            id="waste"
            label="Waste"
            unit="%"
            value={input.wastePct}
            error={errors.wastePct}
            onChange={(wastePct) => set({ wastePct })}
          />
          <Field
            id="posts"
            label="Number of posts"
            unit="—"
            value={input.postCount}
            error={errors.postCount}
            onChange={(postCount) => set({ postCount })}
          />
          <div>
            <p className={labelClass}>Concrete volume</p>
            <div className={readClass}>
              <span>
                {result?.concreteVolumeM3 == null
                  ? '—'
                  : result.concreteVolumeM3.toFixed(6)}
              </span>
              <span className="text-xs text-muted-foreground">m³</span>
            </div>
          </div>
        </div>
      </details>

      {result ? (
        <p className="text-xs text-muted-foreground">{result.interpretation}</p>
      ) : null}
      {errors.form ? (
        <p className="text-xs text-rose-600" role="alert">
          {errors.form}
        </p>
      ) : null}
    </div>
  );
}
