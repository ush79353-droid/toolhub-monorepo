'use client';

import {
  emptyStream,
  type GirFieldErrors,
  type GirInput,
  type GirMode,
  type GirResult,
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
  input: GirInput;
  errors: GirFieldErrors;
  result: GirResult | null;
  onChange: (input: GirInput) => void;
}

export function GirForm({ input, errors, result, onChange }: FormProps) {
  const setMode = (mode: GirMode) => {
    if (mode === input.mode) return;
    if (mode === 'single') {
      onChange({
        ...input,
        mode,
        streams: [input.streams[0], emptyStream(), emptyStream()],
      });
    } else {
      onChange({ ...input, mode });
    }
  };

  const setStream = (
    index: 0 | 1 | 2,
    patch: Partial<GirInput['streams'][0]>,
  ) => {
    const streams = [...input.streams] as GirInput['streams'];
    streams[index] = { ...streams[index], ...patch };
    onChange({ ...input, streams });
  };

  const streamCount = input.mode === 'single' ? 1 : 3;

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <section className={sectionClass} aria-label="Weight">
        <div>
          <label className={labelClass} htmlFor="gir-weight">
            Weight
          </label>
          <div className="relative">
            <input
              id="gir-weight"
              type="number"
              inputMode="decimal"
              min={0}
              step="any"
              className={inputClass}
              value={input.weightKgRaw}
              onChange={(e) =>
                onChange({ ...input, weightKgRaw: e.target.value })
              }
            />
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              kg
            </span>
          </div>
          {errors.weightKgRaw ? (
            <p className="mt-1 text-xs text-destructive">{errors.weightKgRaw}</p>
          ) : null}
        </div>
      </section>

      <section className={sectionClass} aria-label="Dextrose mode">
        <fieldset>
          <legend className={labelClass}>Dextrose infusions</legend>
          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="gir-mode"
                className="h-4 w-4 accent-primary"
                checked={input.mode === 'single'}
                onChange={() => setMode('single')}
              />
              Single concentration
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-sm">
              <input
                type="radio"
                name="gir-mode"
                className="h-4 w-4 accent-primary"
                checked={input.mode === 'mix'}
                onChange={() => setMode('mix')}
              />
              A mix of different concentrations
            </label>
          </div>
        </fieldset>
      </section>

      {Array.from({ length: streamCount }, (_, i) => {
        const idx = i as 0 | 1 | 2;
        const s = input.streams[idx];
        const concErr = errors[`stream${idx}Conc` as keyof GirFieldErrors];
        const rateErr = errors[`stream${idx}Rate` as keyof GirFieldErrors];
        return (
          <section
            key={idx}
            className={sectionClass}
            aria-label={`Dextrose stream ${idx + 1}`}
          >
            <h3 className="text-sm font-semibold text-accent">#{idx + 1}</h3>
            <div>
              <label className={labelClass} htmlFor={`gir-conc-${idx}`}>
                Dextrose concentration
              </label>
              <div className="relative">
                <input
                  id={`gir-conc-${idx}`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={s.concentrationPercentRaw}
                  onChange={(e) =>
                    setStream(idx, {
                      concentrationPercentRaw: e.target.value,
                    })
                  }
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  %
                </span>
              </div>
              {concErr ? (
                <p className="mt-1 text-xs text-destructive">{concErr}</p>
              ) : null}
            </div>
            <div>
              <label className={labelClass} htmlFor={`gir-rate-${idx}`}>
                IV rate
              </label>
              <div className="relative">
                <input
                  id={`gir-rate-${idx}`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  className={inputClass}
                  value={s.rateMlHrRaw}
                  onChange={(e) =>
                    setStream(idx, { rateMlHrRaw: e.target.value })
                  }
                />
                <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
                  mL/hr
                </span>
              </div>
              {rateErr ? (
                <p className="mt-1 text-xs text-destructive">{rateErr}</p>
              ) : null}
            </div>
          </section>
        );
      })}

      <section className={sectionClass} aria-label="Results">
        <div>
          <label className={labelClass} htmlFor="gir-out">
            GIR
          </label>
          <div className="relative">
            <div id="gir-out" className={resultBox} aria-live="polite">
              {result ? result.girMgPerKgPerMin : ''}
            </div>
            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-xs text-muted-foreground">
              mg/kg/min
            </span>
          </div>
        </div>
      </section>
    </form>
  );
}
