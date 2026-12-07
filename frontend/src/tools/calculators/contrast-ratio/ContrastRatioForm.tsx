'use client';

import { suggestImprovedColors } from './calculation';
import {
  ACCESSIBILITY_FOCUS_OPTIONS,
  DISPLAY_MODE_OPTIONS,
  GUIDANCE_NOTE,
  type AccessibilityFocus,
  type ColorChannels,
  type ContrastRatioFieldErrors,
  type ContrastRatioInput,
  type ContrastRatioResult,
  type DisplayMode,
} from './types';
import { syncColorFromHex, syncColorFromRgb } from './validation';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm tabular-nums text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';
const radioRowClass = 'flex flex-col gap-2 text-sm text-accent';

interface Props {
  input: ContrastRatioInput;
  errors: ContrastRatioFieldErrors;
  result: ContrastRatioResult | null;
  onChange: (next: ContrastRatioInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function Status({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ${
        ok
          ? 'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200'
          : 'bg-rose-50 text-rose-800 ring-1 ring-rose-200'
      }`}
    >
      {label}: {ok ? 'Pass' : 'Fail'}
    </span>
  );
}

function ColorBlock({
  title,
  color,
  errors,
  onChange,
}: {
  title: string;
  color: ColorChannels;
  errors: {
    color?: string;
    hex?: string;
    r?: string;
    g?: string;
    b?: string;
  };
  onChange: (next: ColorChannels) => void;
}) {
  const setHex = (hex: string) => {
    const synced = syncColorFromHex(hex);
    if (synced) onChange(synced);
    else onChange({ ...color, hex });
  };

  const setChannel = (key: 'r' | 'g' | 'b', value: string) => {
    const next = { ...color, [key]: value };
    const synced = syncColorFromRgb(next.r, next.g, next.b);
    onChange(synced ?? next);
  };

  const pickerValue = syncColorFromHex(color.hex)?.hex ?? '#000000';

  return (
    <div className={`${sectionClass} space-y-3`}>
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold text-accent">{title}</h3>
        <span
          className="h-8 w-8 rounded-md border border-border shadow-sm"
          style={{ backgroundColor: syncColorFromHex(color.hex)?.hex ?? 'transparent' }}
          aria-hidden
        />
      </div>
      <div>
        <label className={labelClass}>HEX</label>
        <div className="grid grid-cols-[1fr_auto] gap-2">
          <input
            className={inputClass}
            value={color.hex}
            onChange={(e) => setHex(e.target.value)}
            placeholder="#000000"
            spellCheck={false}
          />
          <input
            type="color"
            className="h-11 w-14 cursor-pointer rounded-lg border border-border bg-white p-1"
            value={pickerValue}
            onChange={(e) => setHex(e.target.value)}
            aria-label={`${title} color picker`}
          />
        </div>
        <FieldError message={errors.hex} />
      </div>
      <div className="grid grid-cols-3 gap-2">
        {(['r', 'g', 'b'] as const).map((ch) => (
          <div key={ch}>
            <label className="text-xs uppercase text-muted-foreground">
              {ch}
            </label>
            <input
              className={inputClass}
              value={color[ch]}
              onChange={(e) => setChannel(ch, e.target.value)}
              inputMode="numeric"
            />
            <FieldError message={errors[ch]} />
          </div>
        ))}
      </div>
      <FieldError message={errors.color} />
    </div>
  );
}

export function ContrastRatioForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<ContrastRatioInput>) =>
    onChange({ ...input, ...partial });

  const suggestions =
    result != null
      ? suggestImprovedColors(result.rgb1, result.rgb2, 'foreground')
      : [];

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={sectionClass}>
        <p className={labelClass}>I want to…</p>
        <div className={radioRowClass} role="radiogroup" aria-label="Display mode">
          {DISPLAY_MODE_OPTIONS.map((opt) => (
            <label key={opt.id} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="cr-mode"
                checked={input.displayMode === opt.id}
                onChange={() =>
                  patch({ displayMode: opt.id as DisplayMode })
                }
              />
              <span
                className={
                  input.displayMode === opt.id ? 'font-medium' : 'font-normal'
                }
              >
                {opt.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      <ColorBlock
        title={input.label1 || 'Color 1'}
        color={input.color1}
        errors={{
          color: errors.color1,
          hex: errors.hex1,
          r: errors.r1,
          g: errors.g1,
          b: errors.b1,
        }}
        onChange={(color1) => patch({ color1 })}
      />
      <ColorBlock
        title={input.label2 || 'Color 2'}
        color={input.color2}
        errors={{
          color: errors.color2,
          hex: errors.hex2,
          r: errors.r2,
          g: errors.g2,
          b: errors.b2,
        }}
        onChange={(color2) => patch({ color2 })}
      />

      <div className={sectionClass}>
        <p className={labelClass}>Accessibility focus</p>
        <div className={radioRowClass} role="radiogroup" aria-label="Accessibility focus">
          {ACCESSIBILITY_FOCUS_OPTIONS.map((opt) => (
            <label key={opt.id} className="inline-flex items-center gap-2">
              <input
                type="radio"
                name="cr-focus"
                checked={input.accessibilityFocus === opt.id}
                onChange={() =>
                  patch({ accessibilityFocus: opt.id as AccessibilityFocus })
                }
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      {result ? (
        <div className={`${outClass} space-y-3`}>
          <div>
            <p className="text-xs text-muted-foreground">Contrast ratio</p>
            <p className="text-2xl font-semibold tabular-nums text-accent">
              {result.contrastLabel}
            </p>
          </div>

          {input.displayMode === 'relative-luminance' ||
          input.displayMode === 'color-codes' ? (
            <dl className="grid gap-2 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-muted-foreground">
                  Relative luminance (color 1)
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.luminance1.toFixed(4)}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-muted-foreground">
                  Relative luminance (color 2)
                </dt>
                <dd className="font-medium tabular-nums">
                  {result.luminance2.toFixed(4)}
                </dd>
              </div>
              {input.displayMode === 'color-codes' ? (
                <>
                  <div>
                    <dt className="text-xs text-muted-foreground">Color 1</dt>
                    <dd className="font-medium">{result.hex1}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Color 2</dt>
                    <dd className="font-medium">{result.hex2}</dd>
                  </div>
                </>
              ) : null}
            </dl>
          ) : null}

          <div className="space-y-2">
            <p className="text-xs font-semibold text-accent">WCAG AA</p>
            <div className="flex flex-wrap gap-2">
              <Status ok={result.passes.aaNormal} label="Normal text" />
              <Status ok={result.passes.aaLarge} label="Large text" />
              <Status ok={result.passes.aaUi} label="UI / graphics" />
            </div>
            <p className="text-xs font-semibold text-accent">WCAG AAA</p>
            <div className="flex flex-wrap gap-2">
              <Status ok={result.passes.aaaNormal} label="Normal text" />
              <Status ok={result.passes.aaaLarge} label="Large text" />
            </div>
          </div>

          <p className="text-sm text-accent">{result.focusMessage}</p>

          <div
            className="rounded-lg border border-border p-4"
            style={{ backgroundColor: result.hex2, color: result.hex1 }}
          >
            <p className="text-lg font-semibold">Sample heading</p>
            <p className="mt-1 text-sm">
              The quick brown fox jumps over the lazy dog. Preview uses your
              selected foreground on the background.
            </p>
            <button
              type="button"
              className="mt-3 rounded-md border px-3 py-1.5 text-sm"
              style={{
                borderColor: result.hex1,
                color: result.hex1,
                backgroundColor: 'transparent',
              }}
            >
              Sample button
            </button>
          </div>

          {suggestions.length > 0 ? (
            <div className="space-y-2">
              <p className="text-xs font-semibold text-accent">
                Suggested foreground adjustments (optional)
              </p>
              <ul className="space-y-1 text-xs text-muted-foreground">
                {suggestions.slice(0, 4).map((s) => (
                  <li key={s.hex} className="flex flex-wrap items-center gap-2">
                    <span
                      className="inline-block h-4 w-4 rounded border border-border"
                      style={{ backgroundColor: s.hex }}
                    />
                    <button
                      type="button"
                      className="font-mono text-primary underline-offset-2 hover:underline"
                      onClick={() => {
                        const synced = syncColorFromHex(s.hex);
                        if (synced) patch({ color1: synced });
                      }}
                    >
                      {s.hex}
                    </button>
                    <span>
                      {s.ratio.toFixed(2)}:1
                      {s.passesAaNormal ? ' · AA normal' : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
