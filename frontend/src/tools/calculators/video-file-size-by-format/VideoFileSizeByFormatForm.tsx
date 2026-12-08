'use client';

import {
  formatBitrateMbps,
  formatBytesLabel,
  getFormatProfile,
} from './calculation';
import { FrameTimeDiagram } from './FrameTimeDiagram';
import {
  FORMAT_PROFILES,
  FPS_PRESETS,
  GUIDANCE_NOTE,
  type FormatProfileId,
  type FpsPresetId,
  type VideoFileSizeByFormatFieldErrors,
  type VideoFileSizeByFormatInput,
  type VideoFileSizeByFormatResult,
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
  input: VideoFileSizeByFormatInput;
  errors: VideoFileSizeByFormatFieldErrors;
  result: VideoFileSizeByFormatResult | null;
  onEdit: (patch: Partial<VideoFileSizeByFormatInput>) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

export function VideoFileSizeByFormatForm({
  input,
  errors,
  result,
  onEdit,
}: Props) {
  const profile = getFormatProfile(input.formatId);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="vfs-format">
          Format
        </label>
        <select
          id="vfs-format"
          className={selectClass}
          value={input.formatId}
          onChange={(e) =>
            onEdit({ formatId: e.target.value as FormatProfileId })
          }
        >
          {FORMAT_PROFILES.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        {profile ? (
          <p className="mt-2 text-xs text-muted-foreground">{profile.note}</p>
        ) : null}
      </div>

      <div className={sectionClass}>
        <label className="flex items-start gap-2 text-sm text-accent">
          <input
            type="checkbox"
            className="mt-1"
            checked={input.showFrameTime}
            onChange={(e) => onEdit({ showFrameTime: e.target.checked })}
          />
          <span>Draw related frame time</span>
        </label>
        {input.showFrameTime ? (
          <FrameTimeDiagram
            fps={result?.fps ?? null}
            durationSeconds={result?.durationSeconds ?? null}
          />
        ) : null}
      </div>

      <div className={sectionClass}>
        <p className={labelClass}>Video length</p>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="mb-1 block text-[11px] text-muted-foreground" htmlFor="vfs-h">
              Hours
            </label>
            <input
              id="vfs-h"
              className={inputClass}
              value={input.hours}
              onChange={(e) => onEdit({ hours: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.hours} />
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-muted-foreground" htmlFor="vfs-m">
              Minutes
            </label>
            <input
              id="vfs-m"
              className={inputClass}
              value={input.minutes}
              onChange={(e) => onEdit({ minutes: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.minutes} />
          </div>
          <div>
            <label className="mb-1 block text-[11px] text-muted-foreground" htmlFor="vfs-s">
              Seconds
            </label>
            <input
              id="vfs-s"
              className={inputClass}
              value={input.seconds}
              onChange={(e) => onEdit({ seconds: e.target.value })}
              inputMode="numeric"
            />
            <FieldError message={errors.seconds} />
          </div>
        </div>
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="vfs-fps">
          Frame rate
        </label>
        <select
          id="vfs-fps"
          className={selectClass}
          value={input.fpsPreset}
          onChange={(e) =>
            onEdit({ fpsPreset: e.target.value as FpsPresetId })
          }
        >
          {FPS_PRESETS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        {input.fpsPreset === 'custom' ? (
          <div className="mt-3">
            <input
              className={inputClass}
              value={input.customFps}
              onChange={(e) => onEdit({ customFps: e.target.value })}
              inputMode="decimal"
              aria-label="Custom FPS"
            />
            <FieldError message={errors.customFps} />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="vfs-size">
          File size (estimated)
        </label>
        <input
          id="vfs-size"
          className={resultInputClass}
          readOnly
          value={result ? formatBytesLabel(result.estimatedBytes) : ''}
        />
      </div>

      <div className={outClass}>
        <h3 className="text-sm font-semibold text-accent">Estimate details</h3>
        {result ? (
          <div className="mt-3 space-y-1.5 text-sm text-accent">
            <p className="text-2xl font-semibold tabular-nums">
              {formatBytesLabel(result.estimatedBytes)}
            </p>
            <p className="text-xs text-muted-foreground">
              {result.width}×{result.height} · {result.fps} fps ·{' '}
              {result.durationSeconds}s · video{' '}
              {formatBitrateMbps(result.videoBitrateBps)} · audio{' '}
              {formatBitrateMbps(result.audioBitrateBps)}
            </p>
            <p className="text-xs text-muted-foreground">
              Decimal {result.mb.toFixed(2)} MB / {result.gb.toFixed(3)} GB ·
              Binary {result.mib.toFixed(2)} MiB / {result.gib.toFixed(3)} GiB
            </p>
            <p className="text-xs text-muted-foreground">{result.explanation}</p>
          </div>
        ) : (
          <p className="mt-2 text-xs text-muted-foreground">
            Enter a positive duration to estimate storage.
          </p>
        )}
      </div>
    </div>
  );
}
