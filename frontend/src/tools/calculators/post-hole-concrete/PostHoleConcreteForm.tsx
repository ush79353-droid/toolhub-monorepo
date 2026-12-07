'use client';

import type {
  PostHoleConcreteFieldErrors,
  PostHoleConcreteInput,
  PostHoleConcreteResult,
  PostShape,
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
  input: PostHoleConcreteInput;
  errors: PostHoleConcreteFieldErrors;
  result: PostHoleConcreteResult | null;
  onChange: (input: PostHoleConcreteInput) => void;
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
      <label className={labelClass} htmlFor={`phc-${id}`}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={`phc-${id}`}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        {unit ? <span className={unitClass}>{unit}</span> : null}
      </div>
      {error ? <p className="mt-1 text-xs text-rose-600">{error}</p> : null}
    </div>
  );
}

export function PostHoleConcreteForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<PostHoleConcreteInput>) =>
    onChange({ ...input, ...patch });

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Omni post-hole mix: dig a hole 3× the post section, subtract buried
        post volume. Width/thickness/diameter in cm; depth in m.
      </p>

      <fieldset className={sectionClass}>
        <legend className="text-sm font-semibold text-accent">
          Concrete volume per post
        </legend>
        <div className="mb-3 flex gap-4">
          {(
            [
              ['cuboid', 'Cuboid'],
              ['cylindrical', 'Cylindrical'],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-accent"
            >
              <input
                type="radio"
                name="phc-shape"
                checked={input.shape === value}
                onChange={() => set({ shape: value as PostShape })}
              />
              {label}
            </label>
          ))}
        </div>

        {input.shape === 'cuboid' ? (
          <>
            <Field
              id="w"
              label="Post width"
              unit="cm"
              value={input.widthCm}
              error={errors.widthCm}
              onChange={(widthCm) => set({ widthCm })}
            />
            <Field
              id="t"
              label="Post thickness"
              unit="cm"
              value={input.thicknessCm}
              error={errors.thicknessCm}
              onChange={(thicknessCm) => set({ thicknessCm })}
            />
          </>
        ) : (
          <Field
            id="d"
            label="Post diameter"
            unit="cm"
            value={input.diameterCm}
            error={errors.diameterCm}
            onChange={(diameterCm) => set({ diameterCm })}
          />
        )}
        <Field
          id="depth"
          label="Post depth"
          unit="m"
          value={input.depthM}
          error={errors.depthM}
          onChange={(depthM) => set({ depthM })}
        />
        <div>
          <p className={labelClass}>Concrete volume for one post</p>
          <div className={readClass}>
            <span>
              {result ? result.concretePerPostM3.toFixed(6) : '—'}
            </span>
            <span className="text-xs text-muted-foreground">m³</span>
          </div>
        </div>
      </fieldset>

      <div className={sectionClass}>
        <p className="text-sm font-semibold text-accent">
          Total concrete volume for all the posts
        </p>
        <Field
          id="n"
          label="Number of posts"
          unit=""
          value={input.postCount}
          error={errors.postCount}
          onChange={(postCount) => set({ postCount })}
        />
        <div>
          <p className={labelClass}>Concrete volume for all the posts</p>
          <div className={readClass}>
            <span>
              {result ? result.concreteTotalM3.toFixed(6) : '—'}
            </span>
            <span className="text-xs text-muted-foreground">m³</span>
          </div>
        </div>
      </div>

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
