'use client';

import type { PrivacyFenceFieldErrors, PrivacyFenceInput, PrivacyFenceResult } from './types';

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
  input: PrivacyFenceInput;
  errors: PrivacyFenceFieldErrors;
  result: PrivacyFenceResult | null;
  onChange: (input: PrivacyFenceInput) => void;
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
      <label className={labelClass} htmlFor={`privacy-fence-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`privacy-fence-${id}`}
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

export function PrivacyFenceForm({ input, errors, result, onChange }: Props) {
  const set = (patch: Partial<PrivacyFenceInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Estimate posts, rails, and pickets for a straight privacy fence.
        Educational only.
      </p>

      <p className="text-[13px] font-semibold text-accent">
        Number and length of posts needed
      </p>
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

      <p className="text-[13px] font-semibold text-accent">
        Number of rails needed
      </p>
      <Field
        id="railsPerSection"
        label="Rails per section"
        unit="—"
        value={input.railsPerSection}
        error={errors.railsPerSection}
        onChange={(railsPerSection) => set({ railsPerSection })}
      />

      <p className="text-[13px] font-semibold text-accent">
        Number of pickets needed
      </p>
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

      <div className="rounded-xl border border-border bg-muted/15 px-3 py-2">
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Posts</span>
          <span className="text-base font-semibold tabular-nums text-accent">
            {result ? result.posts : '—'}
          </span>
        </div>
        <div className={resultRowClass}>
          <span className="text-sm text-muted-foreground">Sections</span>
          <span className="tabular-nums text-accent">
            {result ? result.sections : '—'}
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
