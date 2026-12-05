'use client';

import {
  AUDIO_PRESETS,
  FRAME_RATE_PRESETS,
  GUIDANCE_NOTE,
  PLATFORMS,
  RESOLUTIONS,
  type AudioPreset,
  type BitrateUnit,
  type FrameRatePreset,
  type PlatformId,
  type ResolutionId,
  type SbFieldErrors,
  type StreamingBitrateInput,
  type StreamingBitrateResult,
} from './types';
import { applyResolutionRecommendation } from './validation';
import { getPlatformSoftCap } from './calculation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-2 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';

interface Props {
  input: StreamingBitrateInput;
  errors: SbFieldErrors;
  result: StreamingBitrateResult | null;
  onChange: (next: StreamingBitrateInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-3 border-b border-border/50 py-1.5 text-sm last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="tabular-nums font-medium text-accent">{value}</span>
    </div>
  );
}

function suitabilityClass(status: StreamingBitrateResult['suitability']) {
  if (status === 'good') return 'border-emerald-200 bg-emerald-50 text-emerald-950';
  if (status === 'limited') return 'border-amber-200 bg-amber-50 text-amber-950';
  if (status === 'insufficient')
    return 'border-rose-200 bg-rose-50 text-rose-950';
  return 'border-border bg-muted/30 text-muted-foreground';
}

export function StreamingBitrateForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<StreamingBitrateInput>) =>
    onChange({ ...input, ...partial });

  const setResolution = (resolution: ResolutionId) => {
    const next = applyResolutionRecommendation({ ...input, resolution });
    onChange(next);
  };

  const setFrameRatePreset = (frameRatePreset: FrameRatePreset) => {
    const next = applyResolutionRecommendation({
      ...input,
      frameRatePreset,
    });
    onChange(next);
  };

  const softCap = getPlatformSoftCap(input.platform);

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sb-platform">
          Platform
        </label>
        <select
          id="sb-platform"
          className={selectClass}
          value={input.platform}
          onChange={(e) => patch({ platform: e.target.value as PlatformId })}
        >
          {PLATFORMS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
        {softCap != null ? (
          <p className="mt-1 text-xs text-muted-foreground">
            Soft reference cap ~{softCap.toLocaleString()} Kbps (platform limits
            change—verify on the official docs).
          </p>
        ) : (
          <p className="mt-1 text-xs text-muted-foreground">
            Custom platform—use your encoder and CDN limits.
          </p>
        )}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sb-res">
          Video resolution
        </label>
        <select
          id="sb-res"
          className={selectClass}
          value={input.resolution}
          onChange={(e) => setResolution(e.target.value as ResolutionId)}
        >
          {RESOLUTIONS.map((r) => (
            <option key={r.id} value={r.id}>
              {r.label}
            </option>
          ))}
        </select>
        {input.resolution === 'custom' ? (
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="sb-w">
                Width
              </label>
              <input
                id="sb-w"
                className={inputClass}
                value={input.customWidth}
                onChange={(e) => patch({ customWidth: e.target.value })}
                inputMode="numeric"
                placeholder="1920"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground" htmlFor="sb-h">
                Height
              </label>
              <input
                id="sb-h"
                className={inputClass}
                value={input.customHeight}
                onChange={(e) => patch({ customHeight: e.target.value })}
                inputMode="numeric"
                placeholder="1080"
              />
            </div>
            <FieldError message={errors.customResolution} />
          </div>
        ) : null}
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sb-vbr">
          Video bitrate
        </label>
        <div className="grid grid-cols-[1fr_5.5rem] gap-2">
          <input
            id="sb-vbr"
            className={inputClass}
            value={input.videoBitrate}
            onChange={(e) => patch({ videoBitrate: e.target.value })}
            inputMode="decimal"
          />
          <select
            className={selectClass}
            value={input.videoBitrateUnit}
            onChange={(e) =>
              patch({ videoBitrateUnit: e.target.value as BitrateUnit })
            }
            aria-label="Video bitrate unit"
          >
            <option value="Kbps">Kbps</option>
            <option value="Mbps">Mbps</option>
          </select>
        </div>
        <FieldError message={errors.videoBitrate} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sb-fps">
          Frame rate (FPS)
        </label>
        <select
          id="sb-fps"
          className={selectClass}
          value={input.frameRatePreset}
          onChange={(e) =>
            setFrameRatePreset(e.target.value as FrameRatePreset)
          }
        >
          {FRAME_RATE_PRESETS.map((f) => (
            <option key={f} value={f}>
              {f === 'custom' ? 'Custom' : `${f} FPS`}
            </option>
          ))}
        </select>
        {input.frameRatePreset === 'custom' ? (
          <input
            className={`${inputClass} mt-2`}
            value={input.customFrameRate}
            onChange={(e) => patch({ customFrameRate: e.target.value })}
            inputMode="decimal"
            placeholder="FPS"
            aria-label="Custom frame rate"
          />
        ) : null}
        <FieldError message={errors.frameRate} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sb-audio">
          Audio bitrate
        </label>
        <select
          id="sb-audio"
          className={selectClass}
          value={input.audioPreset}
          onChange={(e) =>
            patch({ audioPreset: e.target.value as AudioPreset })
          }
        >
          {AUDIO_PRESETS.map((a) => (
            <option key={a} value={a}>
              {a === 'custom' ? 'Custom' : `${a} Kbps`}
            </option>
          ))}
        </select>
        {input.audioPreset === 'custom' ? (
          <input
            className={`${inputClass} mt-2`}
            value={input.customAudioBitrate}
            onChange={(e) => patch({ customAudioBitrate: e.target.value })}
            inputMode="decimal"
            placeholder="Kbps"
            aria-label="Custom audio bitrate"
          />
        ) : null}
        <FieldError message={errors.audioBitrate} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sb-upload">
          Upload speed
        </label>
        <div className="grid grid-cols-[1fr_5.5rem] gap-2">
          <input
            id="sb-upload"
            className={inputClass}
            value={input.uploadSpeed}
            onChange={(e) => patch({ uploadSpeed: e.target.value })}
            inputMode="decimal"
          />
          <select
            className={selectClass}
            value={input.uploadSpeedUnit}
            onChange={(e) =>
              patch({ uploadSpeedUnit: e.target.value as BitrateUnit })
            }
            aria-label="Upload speed unit"
          >
            <option value="Mbps">Mbps</option>
            <option value="Kbps">Kbps</option>
          </select>
        </div>
        <FieldError message={errors.uploadSpeed} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sb-overhead">
          Network overhead
        </label>
        <div className="grid grid-cols-[1fr_auto] items-center gap-2">
          <input
            id="sb-overhead"
            className={inputClass}
            value={input.overheadPercent}
            onChange={(e) => patch({ overheadPercent: e.target.value })}
            inputMode="decimal"
          />
          <span className="text-sm text-muted-foreground">%</span>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Extra bandwidth for protocol and network overhead beyond encoded A/V.
        </p>
        <FieldError message={errors.overheadPercent} />
      </div>

      <div className={sectionClass}>
        <label className={labelClass} htmlFor="sb-safety">
          Safety factor
        </label>
        <input
          id="sb-safety"
          className={inputClass}
          value={input.safetyFactor}
          onChange={(e) => patch({ safetyFactor: e.target.value })}
          inputMode="decimal"
        />
        <p className="mt-1 text-xs text-muted-foreground">
          Recommended upload = required × factor (default 1.5).
        </p>
        <FieldError message={errors.safetyFactor} />
      </div>

      {result ? (
        <div className={outClass}>
          <p className="mb-2 text-[13px] font-semibold text-accent">Results</p>
          <div
            className={`mb-3 rounded-lg border px-3 py-2 text-sm ${suitabilityClass(result.suitability)}`}
            role="status"
          >
            <p className="font-semibold">{result.suitabilityLabel}</p>
            <p className="mt-1 text-xs opacity-90">{result.suitabilityDetail}</p>
          </div>
          <Stat label="Platform" value={result.platformLabel} />
          <Stat label="Resolution" value={result.resolutionLabel} />
          <Stat label="Frame rate" value={`${result.frameRate} FPS`} />
          <Stat label="Video bitrate" value={result.displayVideoBitrate} />
          <Stat label="Audio bitrate" value={result.displayAudioBitrate} />
          <Stat label="Total bitrate" value={result.displayTotalBitrate} />
          <Stat label="Network overhead" value={result.displayOverhead} />
          <Stat
            label="Required upload speed"
            value={result.displayRequiredUpload}
          />
          <Stat
            label="Recommended upload speed"
            value={result.displayRecommendedUpload}
          />
          <Stat
            label="Available upload speed"
            value={result.displayAvailableUpload}
          />
          <Stat label="Upload headroom" value={result.displayHeadroom} />
          <Stat label="Bandwidth usage" value={result.displayBandwidthUsage} />
          {result.bitsPerPixel != null ? (
            <Stat
              label="Bits per pixel (est.)"
              value={Number(result.bitsPerPixel.toPrecision(3)).toString()}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
