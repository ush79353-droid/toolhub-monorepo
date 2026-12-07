'use client';

import type {
  CellDilutionFieldErrors,
  CellDilutionInput,
  CellDilutionResult,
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

interface Props {
  input: CellDilutionInput;
  errors: CellDilutionFieldErrors;
  result: CellDilutionResult | null;
  onChange: (input: CellDilutionInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

export function CellDilutionForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CellDilutionInput>) =>
    onChange({ ...input, ...patch });

  const display = (
    field: keyof CellDilutionInput,
    solved: number | undefined,
    unit: string,
  ) => {
    const filled = input[field].trim() !== '';
    if (filled) return null;
    if (result && result.solvedField === field) {
      return (
        <p className="mt-1 text-xs text-muted-foreground">
          Solved: {solved?.toPrecision(6)} {unit}
        </p>
      );
    }
    return null;
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        Enter any three of C₁, V₁, C₂, V₂ (cells/mL and mL). Uses C₁×V₁=C₂×V₂.
      </p>

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="cd-c1">
            Initial concentration
          </label>
          <div className={shellClass}>
            <input
              id="cd-c1"
              className={inputClass}
              inputMode="decimal"
              value={input.initialConcentration}
              onChange={(e) => set({ initialConcentration: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cells/mL
            </span>
          </div>
          <FieldError message={errors.initialConcentration} />
          {display(
            'initialConcentration',
            result?.initialConcentration,
            'cells/mL',
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="cd-v1">
            Volume for suspension
          </label>
          <div className={shellClass}>
            <input
              id="cd-v1"
              className={inputClass}
              inputMode="decimal"
              value={input.volumeForSuspension}
              onChange={(e) => set({ volumeForSuspension: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              mL
            </span>
          </div>
          <FieldError message={errors.volumeForSuspension} />
          {display('volumeForSuspension', result?.volumeForSuspension, 'mL')}
        </div>

        <div>
          <label className={labelClass} htmlFor="cd-c2">
            Final concentration
          </label>
          <div className={shellClass}>
            <input
              id="cd-c2"
              className={inputClass}
              inputMode="decimal"
              value={input.finalConcentration}
              onChange={(e) => set({ finalConcentration: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              cells/mL
            </span>
          </div>
          <FieldError message={errors.finalConcentration} />
          {display(
            'finalConcentration',
            result?.finalConcentration,
            'cells/mL',
          )}
        </div>

        <div>
          <label className={labelClass} htmlFor="cd-v2">
            Final volume
          </label>
          <div className={shellClass}>
            <input
              id="cd-v2"
              className={inputClass}
              inputMode="decimal"
              value={input.finalVolume}
              onChange={(e) => set({ finalVolume: e.target.value })}
            />
            <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
              mL
            </span>
          </div>
          <FieldError message={errors.finalVolume} />
          {display('finalVolume', result?.finalVolume, 'mL')}
        </div>

        {result ? (
          <>
            <div>
              <p className={labelClass}>Diluent volume</p>
              <div className={readClass}>
                {result.diluentVolume.toPrecision(6)} mL
              </div>
            </div>
            <div>
              <p className={labelClass}>Dilution factor</p>
              <div className={readClass}>
                {result.dilutionFactor.toPrecision(6)}×
              </div>
            </div>
          </>
        ) : null}
      </div>

      {result ? (
        <p className="text-xs leading-relaxed text-muted-foreground">
          {result.interpretation} {result.disclaimer}
        </p>
      ) : null}
    </div>
  );
}
