'use client';

import type {
  FenceEstimateFieldErrors,
  FenceEstimateInput,
  FenceEstimateResult,
  FenceEstimateStyle,
  PostFootingShape,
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
  input: FenceEstimateInput;
  errors: FenceEstimateFieldErrors;
  result: FenceEstimateResult | null;
  onChange: (input: FenceEstimateInput) => void;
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
      <label className={labelClass} htmlFor={`fe-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`fe-${id}`}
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

export function FenceEstimateForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<FenceEstimateInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Material estimate for posts, rails, pickets, and concrete footing. Not a
        contractor quote.
      </p>

      <div>
        <label className={labelClass} htmlFor="fe-style">
          Fence style
        </label>
        <div className={shellClass}>
          <select
            id="fe-style"
            className={`${inputClass} appearance-none`}
            value={input.style}
            onChange={(e) =>
              set({ style: e.target.value as FenceEstimateStyle })
            }
          >
            <option value="picket">Picket</option>
            <option value="privacy">Privacy</option>
          </select>
        </div>
      </div>

      <Field
        id="lengthM"
        label="Fence length"
        unit="m"
        value={input.lengthM}
        error={errors.lengthM}
        onChange={(lengthM) => set({ lengthM })}
      />
      <Field
        id="postSpacingM"
        label="Post spacing"
        unit="m"
        value={input.postSpacingM}
        error={errors.postSpacingM}
        onChange={(postSpacingM) => set({ postSpacingM })}
      />
      <Field
        id="heightM"
        label="Fence height"
        unit="m"
        value={input.heightM}
        error={errors.heightM}
        onChange={(heightM) => set({ heightM })}
      />
      <Field
        id="railsPerSection"
        label="Rails per section"
        unit="—"
        value={input.railsPerSection}
        error={errors.railsPerSection}
        onChange={(railsPerSection) => set({ railsPerSection })}
      />
      <Field
        id="picketWidthCm"
        label="Picket width"
        unit="cm"
        value={input.picketWidthCm}
        error={errors.picketWidthCm}
        onChange={(picketWidthCm) => set({ picketWidthCm })}
      />
      <Field
        id="picketSpacingCm"
        label="Picket spacing"
        unit="cm"
        value={input.picketSpacingCm}
        error={errors.picketSpacingCm}
        onChange={(picketSpacingCm) => set({ picketSpacingCm })}
      />

      <div>
        <label className={labelClass} htmlFor="fe-footing">
          Post footing shape
        </label>
        <div className={shellClass}>
          <select
            id="fe-footing"
            className={`${inputClass} appearance-none`}
            value={input.footingShape}
            onChange={(e) =>
              set({ footingShape: e.target.value as PostFootingShape })
            }
          >
            <option value="cuboid">Cuboid</option>
            <option value="cylindrical">Cylindrical</option>
          </select>
        </div>
      </div>
      {input.footingShape === 'cuboid' ? (
        <>
          <Field
            id="postWidthCm"
            label="Post width"
            unit="cm"
            value={input.postWidthCm}
            error={errors.postWidthCm}
            onChange={(postWidthCm) => set({ postWidthCm })}
          />
          <Field
            id="postThicknessCm"
            label="Post thickness"
            unit="cm"
            value={input.postThicknessCm}
            error={errors.postThicknessCm}
            onChange={(postThicknessCm) => set({ postThicknessCm })}
          />
        </>
      ) : (
        <Field
          id="postDiameterCm"
          label="Post diameter"
          unit="cm"
          value={input.postDiameterCm}
          error={errors.postDiameterCm}
          onChange={(postDiameterCm) => set({ postDiameterCm })}
        />
      )}

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Posts / sections</span>
          <span className="tabular-nums font-semibold text-accent">
            {result ? `${result.posts} / ${result.sections}` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Post length</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.postLengthM} m` : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Rails</span>
          <span className="tabular-nums text-accent">
            {result ? result.rails : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Pickets</span>
          <span className="tabular-nums text-accent">
            {result ? result.pickets : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Concrete volume</span>
          <span className="tabular-nums text-accent">
            {result ? `${result.concreteVolumeM3} m³` : '—'}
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
