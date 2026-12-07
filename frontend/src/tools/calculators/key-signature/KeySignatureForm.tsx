'use client';

import { getKey, majorKeys, minorKeys, TONIC_OPTIONS } from './data';
import { CircleOfFifths } from './CircleOfFifths';
import { KeySignatureStaff } from './KeySignatureStaff';
import {
  CALC_MODES,
  GUIDANCE_NOTE,
  type CalcMode,
  type KeyId,
  type KeyMode,
  type KeySignatureFieldErrors,
  type KeySignatureInput,
  type KeySignatureResult,
} from './types';
import { resolveTonicWithSpelling } from './data';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const inputClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass = 'rounded-xl border border-border bg-muted/15 px-3 py-3';
const outClass = 'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3';

interface Props {
  input: KeySignatureInput;
  errors: KeySignatureFieldErrors;
  result: KeySignatureResult | null;
  onChange: (next: KeySignatureInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-destructive" role="alert">
      {message}
    </p>
  );
}

function tonicOptionId(keyId: KeyId): KeyId {
  try {
    const k = getKey(keyId);
    const hit = TONIC_OPTIONS.find(
      (o) => o.majorId === keyId || o.minorId === keyId,
    );
    if (hit) return hit.id;
    // Enharmonic flat majors / sharp-leaning minors
    if (keyId === 'Db' || keyId === 'C#m') return 'C#';
    if (keyId === 'Gb') return 'F#';
    if (keyId === 'Cb') return 'B';
    if (keyId === 'Abm' || keyId === 'G#m') return 'Ab';
    if (keyId === 'Ebm' || keyId === 'D#m') return 'Eb';
    if (keyId === 'Bbm' || keyId === 'A#m') return 'Bb';
    const byTonic = TONIC_OPTIONS.find(
      (o) =>
        o.label.includes(k.tonic.replace('♯', '♯')) || o.id === k.tonic,
    );
    return byTonic?.id ?? 'C';
  } catch {
    return 'C';
  }
}

export function KeySignatureForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const patch = (partial: Partial<KeySignatureInput>) => {
    onChange({ ...input, ...partial });
  };

  const showKey =
    input.calcMode === 'from-key' ||
    input.calcMode === 'relative' ||
    input.calcMode === 'parallel' ||
    input.calcMode === 'enharmonic';
  const showSharps = input.calcMode === 'from-sharps';
  const showFlats = input.calcMode === 'from-flats';

  const applyConcreteKey = (id: KeyId) => {
    const k = getKey(id);
    onChange({
      ...input,
      calcMode: 'from-key',
      keyId: id,
      mode: k.mode,
      sharpCount: String(k.sharps),
      flatCount: String(k.flats),
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}
      <p className="text-xs text-muted-foreground">{GUIDANCE_NOTE}</p>

      <div className={`${sectionClass} space-y-3`}>
        <h3 className="text-sm font-semibold text-accent">
          What would you like to find?
        </h3>
        <select
          id="ks-mode"
          className={selectClass}
          value={input.calcMode}
          onChange={(e) => patch({ calcMode: e.target.value as CalcMode })}
        >
          {CALC_MODES.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {showKey ? (
        <div className={`${sectionClass} space-y-3`}>
          <div>
            <label className={labelClass} htmlFor="ks-key">
              Select musical key
            </label>
            <select
              id="ks-key"
              className={selectClass}
              value={
                TONIC_OPTIONS.some((o) => o.id === input.keyId)
                  ? input.keyId
                  : tonicOptionId(input.keyId)
              }
              onChange={(e) => {
                const option = e.target.value as KeyId;
                const resolved = resolveTonicWithSpelling(
                  option,
                  input.mode,
                  option === 'Eb' || option === 'Ab' || option === 'Bb',
                );
                patch({ keyId: resolved });
              }}
              aria-invalid={Boolean(errors.keyId)}
            >
              {TONIC_OPTIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
            <FieldError message={errors.keyId} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ks-type">
              Select key type
            </label>
            <select
              id="ks-type"
              className={selectClass}
              value={input.mode}
              onChange={(e) => {
                const mode = e.target.value as KeyMode;
                const option = TONIC_OPTIONS.some((o) => o.id === input.keyId)
                  ? input.keyId
                  : tonicOptionId(input.keyId);
                const resolved = resolveTonicWithSpelling(
                  option,
                  mode,
                  option === 'Eb' || option === 'Ab' || option === 'Bb',
                );
                patch({ mode, keyId: resolved });
              }}
            >
              <option value="major">Major</option>
              <option value="minor">Natural minor</option>
            </select>
          </div>
        </div>
      ) : null}

      {showSharps ? (
        <div className={`${sectionClass} space-y-3`}>
          <div>
            <label className={labelClass} htmlFor="ks-sharps">
              Number of sharps
            </label>
            <input
              id="ks-sharps"
              className={inputClass}
              inputMode="numeric"
              value={input.sharpCount}
              onChange={(e) => patch({ sharpCount: e.target.value })}
              aria-invalid={Boolean(errors.sharpCount)}
            />
            <FieldError message={errors.sharpCount} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ks-type-s">
              Select key type
            </label>
            <select
              id="ks-type-s"
              className={selectClass}
              value={input.mode}
              onChange={(e) => patch({ mode: e.target.value as KeyMode })}
            >
              <option value="major">Major</option>
              <option value="minor">Natural minor</option>
            </select>
          </div>
        </div>
      ) : null}

      {showFlats ? (
        <div className={`${sectionClass} space-y-3`}>
          <div>
            <label className={labelClass} htmlFor="ks-flats">
              Number of flats
            </label>
            <input
              id="ks-flats"
              className={inputClass}
              inputMode="numeric"
              value={input.flatCount}
              onChange={(e) => patch({ flatCount: e.target.value })}
              aria-invalid={Boolean(errors.flatCount)}
            />
            <FieldError message={errors.flatCount} />
          </div>
          <div>
            <label className={labelClass} htmlFor="ks-type-f">
              Select key type
            </label>
            <select
              id="ks-type-f"
              className={selectClass}
              value={input.mode}
              onChange={(e) => patch({ mode: e.target.value as KeyMode })}
            >
              <option value="major">Major</option>
              <option value="minor">Natural minor</option>
            </select>
          </div>
        </div>
      ) : null}

      {result ? (
        <div className={`${outClass} space-y-3`}>
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">
              Key signature
            </p>
            <p className="mt-1 text-2xl font-semibold text-accent">
              {result.keyLabel}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              {result.sharps > 0
                ? `${result.sharps} sharp${result.sharps === 1 ? '' : 's'}`
                : result.flats > 0
                  ? `${result.flats} flat${result.flats === 1 ? '' : 's'}`
                  : 'No sharps or flats'}
              {' · '}
              {result.accidentalsJoined}
            </p>
          </div>

          <KeySignatureStaff
            sharps={result.sharps}
            flats={result.flats}
            label={result.keyLabel}
          />

          <dl className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-muted-foreground">Relative</dt>
              <dd className="font-medium text-accent">{result.relativeLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Parallel</dt>
              <dd className="font-medium text-accent">{result.parallelLabel}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Enharmonic</dt>
              <dd className="font-medium text-accent">
                {result.enharmonicLabel ?? '—'}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted-foreground">Same signature</dt>
              <dd className="font-medium text-accent">
                {getKey(result.majorForCount).label} /{' '}
                {getKey(result.minorForCount).label}
              </dd>
            </div>
          </dl>

          <p className="text-sm text-muted-foreground">{result.interpretation}</p>

          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-primary">
              Circle of fifths
            </p>
            <CircleOfFifths
              activeId={result.keyId}
              relativeId={result.relativeId}
              onSelect={applyConcreteKey}
            />
          </div>
        </div>
      ) : null}

      <div className={`${sectionClass} space-y-2`}>
        <h3 className="text-sm font-semibold text-accent">
          Major key signatures
        </h3>
        <div className="max-h-48 overflow-auto rounded-lg border border-border">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-muted/80">
              <tr>
                <th className="px-2 py-1.5">Key</th>
                <th className="px-2 py-1.5">♯</th>
                <th className="px-2 py-1.5">♭</th>
                <th className="px-2 py-1.5">Relative</th>
              </tr>
            </thead>
            <tbody>
              {majorKeys().map((k) => (
                <tr
                  key={k.id}
                  className="cursor-pointer border-t border-border hover:bg-primary/5"
                  onClick={() => applyConcreteKey(k.id)}
                >
                  <td className="px-2 py-1.5 font-medium">{k.label}</td>
                  <td className="px-2 py-1.5">{k.sharps}</td>
                  <td className="px-2 py-1.5">{k.flats}</td>
                  <td className="px-2 py-1.5">{getKey(k.relativeId).label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`${sectionClass} space-y-2`}>
        <h3 className="text-sm font-semibold text-accent">
          Minor key signatures
        </h3>
        <div className="max-h-48 overflow-auto rounded-lg border border-border">
          <table className="w-full text-left text-xs">
            <thead className="sticky top-0 bg-muted/80">
              <tr>
                <th className="px-2 py-1.5">Key</th>
                <th className="px-2 py-1.5">♯</th>
                <th className="px-2 py-1.5">♭</th>
                <th className="px-2 py-1.5">Relative</th>
              </tr>
            </thead>
            <tbody>
              {minorKeys().map((k) => (
                <tr
                  key={k.id}
                  className="cursor-pointer border-t border-border hover:bg-primary/5"
                  onClick={() => applyConcreteKey(k.id)}
                >
                  <td className="px-2 py-1.5 font-medium">{k.label}</td>
                  <td className="px-2 py-1.5">{k.sharps}</td>
                  <td className="px-2 py-1.5">{k.flats}</td>
                  <td className="px-2 py-1.5">{getKey(k.relativeId).label}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
