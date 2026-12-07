'use client';

import { defaultVariationForScale } from './calculation';
import { SCALE_DEFS, variationsForScale } from './scales';
import { ScalePiano } from './ScalePiano';
import {
  DISPLAY_MODES,
  GUIDANCE_NOTE,
  ROOT_OPTIONS,
  type DisplayMode,
  type MusicScaleFieldErrors,
  type MusicScaleInput,
  type MusicScaleResult,
  type RootOptionId,
  type ScaleId,
  type ScaleVariation,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: MusicScaleInput;
  errors: MusicScaleFieldErrors;
  result: MusicScaleResult | null;
  onChange: (next: MusicScaleInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function MusicScaleForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<MusicScaleInput>) => {
    onChange({ ...input, ...partial });
  };

  const variations = variationsForScale(input.scaleId);
  const showNotes =
    !result ||
    result.display === 'everything' ||
    result.display === 'notes';
  const showIntervals =
    result &&
    (result.display === 'everything' || result.display === 'intervals');
  const showFormula =
    result &&
    (result.display === 'everything' || result.display === 'formula');

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <div>
          <label className={labelClass} htmlFor="ms-root">
            Root note
          </label>
          <select
            id="ms-root"
            className={selectClass}
            value={input.root}
            onChange={(e) =>
              patch({ root: e.target.value as RootOptionId })
            }
            aria-invalid={Boolean(errors.root)}
          >
            {ROOT_OPTIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.root} />
        </div>

        <div>
          <label className={labelClass} htmlFor="ms-scale">
            Scale type
          </label>
          <select
            id="ms-scale"
            className={selectClass}
            value={input.scaleId}
            onChange={(e) => {
              const scaleId = e.target.value as ScaleId;
              patch({
                scaleId,
                variation: defaultVariationForScale(scaleId),
              });
            }}
            aria-invalid={Boolean(errors.scaleId)}
          >
            {SCALE_DEFS.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
          <FieldError message={errors.scaleId} />
        </div>

        <div>
          <label className={labelClass} htmlFor="ms-var">
            Scale variation
          </label>
          <select
            id="ms-var"
            className={selectClass}
            value={input.variation}
            onChange={(e) =>
              patch({ variation: e.target.value as ScaleVariation })
            }
            aria-invalid={Boolean(errors.variation)}
          >
            {variations.map((v) => (
              <option key={v} value={v}>
                {v === 'ascending'
                  ? 'Ascending'
                  : v === 'descending'
                    ? 'Descending'
                    : 'Natural'}
              </option>
            ))}
          </select>
          <FieldError message={errors.variation} />
        </div>

        <div>
          <label className={labelClass} htmlFor="ms-display">
            Display
          </label>
          <select
            id="ms-display"
            className={selectClass}
            value={input.display}
            onChange={(e) =>
              patch({ display: e.target.value as DisplayMode })
            }
            aria-invalid={Boolean(errors.display)}
          >
            {DISPLAY_MODES.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
          <FieldError message={errors.display} />
        </div>
      </div>

      {result ? (
        <div className={`${outClass} space-y-3`}>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              Scale
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {result.scaleName}
            </p>
            <p className="mt-1 text-sm capitalize text-muted-foreground">
              {result.family} · {result.variation} · {result.toneCount} notes
            </p>
          </div>

          {showNotes ? (
            <div>
              <p className="text-xs text-muted-foreground">Scale notes</p>
              <p className="mt-1 text-lg font-medium text-accent">
                {result.notesPrettyJoined}
              </p>
            </div>
          ) : null}

          {showFormula ? (
            <div>
              <p className="text-xs text-muted-foreground">Scale formula</p>
              <p className="mt-1 font-medium text-accent">
                {result.formulaDegrees}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Semitones: {result.semitoneJoined}
              </p>
            </div>
          ) : null}

          {showIntervals ? (
            <div>
              <p className="text-xs text-muted-foreground">Interval pattern</p>
              <p className="mt-1 font-medium text-accent">
                {result.intervalPattern}
              </p>
            </div>
          ) : null}

          {result.display === 'everything' ? (
            <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
              {result.tones.slice(0, 7).map((t) => (
                <div key={`${t.note}-${t.semitones}`}>
                  <dt className="text-xs text-muted-foreground">
                    Degree {t.degree}
                  </dt>
                  <dd className="font-medium text-accent">
                    {t.notePretty} · {t.functionName}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          <p className="text-sm text-muted-foreground">{result.interpretation}</p>

          <ScalePiano
            pitchClasses={result.pitchClasses}
            rootPc={result.pitchClasses[0]}
          />
        </div>
      ) : null}
    </div>
  );
}
