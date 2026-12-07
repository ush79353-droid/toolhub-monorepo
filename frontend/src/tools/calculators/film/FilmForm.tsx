'use client';

import {
  FILM_FORMATS,
  FPS_PRESETS,
  GUIDANCE_NOTE,
  MODE_OPTIONS,
  type CalcMode,
  type FilmFieldErrors,
  type FilmFormatId,
  type FilmInput,
  type FilmResult,
  type LengthUnit,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const resultInputClass =
  'h-11 w-full rounded-lg border border-border bg-muted/30 px-3 text-sm tabular-nums text-accent outline-none';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: FilmInput;
  errors: FilmFieldErrors;
  result: FilmResult | null;
  onChange: (next: FilmInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function FilmForm({ input, errors, result, onChange }: Props) {
  const patch = (partial: Partial<FilmInput>) =>
    onChange({ ...input, ...partial });

  const formatNote = FILM_FORMATS.find((f) => f.id === input.formatId)?.note;

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="film-mode">
          Calculation mode
        </label>
        <select
          id="film-mode"
          className={selectClass}
          value={input.mode}
          onChange={(e) => patch({ mode: e.target.value as CalcMode })}
        >
          {MODE_OPTIONS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="film-format">
          Film format
        </label>
        <select
          id="film-format"
          className={selectClass}
          value={input.formatId}
          onChange={(e) =>
            patch({ formatId: e.target.value as FilmFormatId })
          }
        >
          {FILM_FORMATS.map((f) => (
            <option key={f.id} value={f.id}>
              {f.label}
            </option>
          ))}
        </select>
        {formatNote ? (
          <p className="mt-1 text-xs text-muted-foreground">{formatNote}</p>
        ) : null}
        {result ? (
          <p className="mt-2 text-xs text-muted-foreground">
            {Number(result.framesPerFoot.toPrecision(6))} frames/ft ·{' '}
            {Number(result.framesPerMeter.toPrecision(6))} frames/m
          </p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="film-fps">
          Frame rate (fps)
        </label>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <input
            id="film-fps"
            className={inputClass}
            value={input.fps}
            onChange={(e) => patch({ fps: e.target.value })}
            inputMode="decimal"
          />
          <select
            className={selectClass}
            aria-label="FPS presets"
            value=""
            onChange={(e) => {
              if (e.target.value) patch({ fps: e.target.value });
            }}
          >
            <option value="">Presets</option>
            {FPS_PRESETS.map((fps) => (
              <option key={fps} value={String(fps)}>
                {fps} fps
              </option>
            ))}
          </select>
        </div>
        <FieldError message={errors.fps} />
      </div>

      {input.mode === 'length' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="film-len">
            Film length
          </label>
          <div className="grid grid-cols-[1fr_5.5rem] gap-2">
            <input
              id="film-len"
              className={inputClass}
              value={input.length}
              onChange={(e) => patch({ length: e.target.value })}
              inputMode="decimal"
            />
            <select
              className={selectClass}
              value={input.lengthUnit}
              onChange={(e) =>
                patch({ lengthUnit: e.target.value as LengthUnit })
              }
              aria-label="Length unit"
            >
              <option value="ft">ft</option>
              <option value="m">m</option>
            </select>
          </div>
          <FieldError message={errors.length} />
          <FieldError message={errors.lengthUnit} />
        </div>
      ) : null}

      {input.mode === 'frames' ? (
        <div className={sectionClass}>
          <label className={labelClass} htmlFor="film-frames">
            Frames
          </label>
          <input
            id="film-frames"
            className={inputClass}
            value={input.frames}
            onChange={(e) => patch({ frames: e.target.value })}
            inputMode="decimal"
          />
          <FieldError message={errors.frames} />
        </div>
      ) : null}

      {input.mode === 'runtime' ? (
        <div className={sectionClass}>
          <p className={labelClass}>Run-time</p>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="film-h">
                Hours
              </label>
              <input
                id="film-h"
                className={inputClass}
                value={input.hours}
                onChange={(e) => patch({ hours: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.hours} />
            </div>
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="film-m">
                Minutes
              </label>
              <input
                id="film-m"
                className={inputClass}
                value={input.minutes}
                onChange={(e) => patch({ minutes: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.minutes} />
            </div>
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="film-s">
                Seconds
              </label>
              <input
                id="film-s"
                className={inputClass}
                value={input.seconds}
                onChange={(e) => patch({ seconds: e.target.value })}
                inputMode="decimal"
              />
              <FieldError message={errors.seconds} />
            </div>
          </div>
        </div>
      ) : null}

      <div className={`${outClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">Results</p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">Film length (ft)</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result ? Number(result.lengthFt.toPrecision(8)).toLocaleString() : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Film length (m)</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result ? Number(result.lengthM.toPrecision(8)).toLocaleString() : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total frames</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={
                result ? Number(result.frames.toPrecision(10)).toLocaleString() : ''
              }
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Run-time</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result?.runtimeLabel ?? ''}
            />
          </div>
        </div>
      </div>

      <div className={`${outClass} space-y-3`}>
        <p className="text-[13px] font-semibold text-accent">
          Number of required rolls
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs text-muted-foreground">1000 ft rolls</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? String(result.rolls1000) : ''}
            />
            {result ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Purchase {result.purchased1000Ft.toLocaleString()} ft · leftover{' '}
                {Number(result.remaining1000Ft.toPrecision(6)).toLocaleString()}{' '}
                ft
              </p>
            ) : null}
          </div>
          <div>
            <p className="text-xs text-muted-foreground">400 ft rolls</p>
            <input
              className={resultInputClass}
              readOnly
              disabled
              value={result ? String(result.rolls400) : ''}
            />
            {result ? (
              <p className="mt-1 text-xs text-muted-foreground">
                Purchase {result.purchased400Ft.toLocaleString()} ft · leftover{' '}
                {Number(result.remaining400Ft.toPrecision(6)).toLocaleString()}{' '}
                ft
              </p>
            ) : null}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Roll counts use ceiling — partial rolls count as full purchased rolls.
          Consumed length may be less than purchased length.
        </p>
        {result?.explanation ? (
          <p className="text-sm text-accent">{result.explanation}</p>
        ) : null}
      </div>
    </div>
  );
}
