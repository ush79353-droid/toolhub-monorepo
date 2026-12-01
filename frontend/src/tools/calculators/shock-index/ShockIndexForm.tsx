'use client';

import type {
  ShockIndexFieldErrors,
  ShockIndexInput,
  ShockIndexResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const inputClass =
  'h-11 w-full min-w-0 rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: ShockIndexInput;
  errors: ShockIndexFieldErrors;
  result: ShockIndexResult | null;
  onChange: (input: ShockIndexInput) => void;
}

function fmt(n: number): string {
  return Number.isInteger(n) ? String(n) : String(n);
}

export function ShockIndexForm({
  input,
  errors,
  result,
  onChange,
}: FormProps) {
  const set = (patch: Partial<ShockIndexInput>) =>
    onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Educational Shock Index (HR/SBP). Modified SI needs DBP. Not a shock
        diagnosis.
      </p>

      <section className={sectionClass} aria-label="Shock index">
        <div>
          <label className={labelClass} htmlFor="si-hr">
            Heart rate (HR)
          </label>
          <div className="relative">
            <input
              id="si-hr"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.hrRaw}
              onChange={(e) => set({ hrRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              beats/minute
            </span>
          </div>
          {errors.hrRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.hrRaw}</p>
          ) : null}
        </div>
        <div>
          <label className={labelClass} htmlFor="si-sbp">
            Systolic blood pressure (SBP)
          </label>
          <div className="relative">
            <input
              id="si-sbp"
              type="number"
              inputMode="decimal"
              className={inputClass}
              value={input.sbpRaw}
              onChange={(e) => set({ sbpRaw: e.target.value })}
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mmHg
            </span>
          </div>
          {errors.sbpRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.sbpRaw}</p>
          ) : null}
        </div>
        <div>
          <p className={labelClass}>Shock Index (SI)</p>
          <div className={resultBox} aria-live="polite">
            {result ? fmt(result.si) : '—'}
          </div>
        </div>
      </section>

      <section className={sectionClass} aria-label="Modified shock index">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-medium text-primary"
          onClick={() => set({ showModified: !input.showModified })}
          aria-expanded={input.showModified}
        >
          Modified shock index
          <span aria-hidden>{input.showModified ? '▴' : '▾'}</span>
        </button>
        {input.showModified ? (
          <>
            <div>
              <label className={labelClass} htmlFor="si-dbp">
                Diastolic blood pressure (DBP)
              </label>
              <div className="relative">
                <input
                  id="si-dbp"
                  type="number"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.dbpRaw}
                  onChange={(e) => set({ dbpRaw: e.target.value })}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  mmHg
                </span>
              </div>
              {errors.dbpRaw ? (
                <p className="mt-1 text-xs text-destructive">{errors.dbpRaw}</p>
              ) : null}
            </div>
            <div>
              <p className={labelClass}>Mean arterial pressure (MAP)</p>
              <div className={resultBox} aria-live="polite">
                {result?.map != null ? `${fmt(result.map)} mmHg` : '—'}
              </div>
            </div>
            <div>
              <p className={labelClass}>Modified shock index (MSI)</p>
              <div className={resultBox} aria-live="polite">
                {result?.msi != null ? fmt(result.msi) : '—'}
              </div>
            </div>
          </>
        ) : null}
      </section>

      <section className={sectionClass} aria-label="Age shock index">
        <button
          type="button"
          className="flex w-full items-center justify-between text-left text-sm font-medium text-primary"
          onClick={() => set({ showAge: !input.showAge })}
          aria-expanded={input.showAge}
        >
          Age shock index
          <span aria-hidden>{input.showAge ? '▴' : '▾'}</span>
        </button>
        {input.showAge ? (
          <>
            <div>
              <label className={labelClass} htmlFor="si-age">
                Age
              </label>
              <div className="relative">
                <input
                  id="si-age"
                  type="number"
                  inputMode="decimal"
                  className={inputClass}
                  value={input.ageRaw}
                  onChange={(e) => set({ ageRaw: e.target.value })}
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  years
                </span>
              </div>
              {errors.ageRaw ? (
                <p className="mt-1 text-xs text-destructive">{errors.ageRaw}</p>
              ) : null}
            </div>
            <div>
              <p className={labelClass}>Age shock index</p>
              <div className={resultBox} aria-live="polite">
                {result?.ageSi != null ? fmt(result.ageSi) : '—'}
              </div>
            </div>
          </>
        ) : null}
        {result ? (
          <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
        ) : null}
      </section>
    </form>
  );
}
