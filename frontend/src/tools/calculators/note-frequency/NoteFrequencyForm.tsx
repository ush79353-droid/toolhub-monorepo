'use client';

import {
  GUIDANCE_NOTE,
  NOTES,
  OCTAVES,
  PRECISION_OPTIONS,
  WAVELENGTH_UNITS,
  type NoteFrequencyFieldErrors,
  type NoteFrequencyInput,
  type NoteFrequencyResult,
  type NoteId,
  type OctaveOption,
  type PrecisionOption,
  type WavelengthUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: NoteFrequencyInput;
  errors: NoteFrequencyFieldErrors;
  result: NoteFrequencyResult | null;
  onChange: (next: NoteFrequencyInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function NoteFrequencyForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<NoteFrequencyInput>) => {
    onChange({ ...input, ...partial });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="nf-note">
            Note name
          </label>
          <select
            id="nf-note"
            className={selectClass}
            value={input.note}
            onChange={(e) => patch({ note: e.target.value as NoteId })}
            aria-invalid={Boolean(errors.note)}
          >
            {NOTES.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.note} />
        </div>

        <div>
          <label className={labelClass} htmlFor="nf-octave">
            Octave
          </label>
          <select
            id="nf-octave"
            className={selectClass}
            value={input.octave}
            onChange={(e) =>
              patch({ octave: Number(e.target.value) as OctaveOption })
            }
            aria-invalid={Boolean(errors.octave)}
          >
            {OCTAVES.map((o) => (
              <option key={o} value={o}>
                {o === 4 ? `${o} (1-line)` : String(o)}
              </option>
            ))}
          </select>
          <FieldError message={errors.octave} />
        </div>

        <div>
          <label className={labelClass} htmlFor="nf-precision">
            Round results to
          </label>
          <select
            id="nf-precision"
            className={selectClass}
            value={input.precision}
            onChange={(e) =>
              patch({
                precision: Number(e.target.value) as PrecisionOption,
              })
            }
            aria-invalid={Boolean(errors.precision)}
          >
            {PRECISION_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {p === 1 ? '1 decimal place' : `${p} decimal places`}
              </option>
            ))}
          </select>
          <FieldError message={errors.precision} />
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">Results</h3>
        {result ? (
          <>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Frequency
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-accent">
                {result.frequencyLabel}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {result.scientificName} · MIDI {result.midi}
              </p>
            </div>
            <div className="border-t border-primary/15 pt-3">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Wavelength
                  </p>
                  <p className="mt-1 font-mono text-lg font-semibold text-accent">
                    {result.wavelengthLabel}
                  </p>
                </div>
                <div className="min-w-[8.5rem]">
                  <label className="sr-only" htmlFor="nf-wl-unit">
                    Wavelength unit
                  </label>
                  <select
                    id="nf-wl-unit"
                    className={selectClass}
                    value={input.wavelengthUnit}
                    onChange={(e) =>
                      patch({
                        wavelengthUnit: e.target.value as WavelengthUnit,
                      })
                    }
                    aria-invalid={Boolean(errors.wavelengthUnit)}
                  >
                    {WAVELENGTH_UNITS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <FieldError message={errors.wavelengthUnit} />
              <p className="mt-2 text-xs text-muted-foreground">
                Using v = {result.speedOfSoundMs} m/s (~20 °C).
              </p>
            </div>
          </>
        ) : (
          <p className="text-sm text-muted-foreground">
            Enter a valid note and octave to see frequency and wavelength.
          </p>
        )}
      </div>
    </div>
  );
}
