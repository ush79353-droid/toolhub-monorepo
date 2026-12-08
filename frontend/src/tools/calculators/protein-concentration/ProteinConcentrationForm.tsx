'use client';

import {
  PROTEIN_PRESETS,
  type ProteinConcentrationFieldErrors,
  type ProteinConcentrationInput,
  type ProteinConcentrationResult,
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
  input: ProteinConcentrationInput;
  errors: ProteinConcentrationFieldErrors;
  result: ProteinConcentrationResult | null;
  onChange: (input: ProteinConcentrationInput) => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="mt-1 text-xs text-rose-600" role="alert">
      {message}
    </p>
  );
}

function Num({
  id,
  label,
  value,
  unit,
  error,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  unit: string;
  error?: string;
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <div className={shellClass}>
        <input
          id={id}
          className={inputClass}
          inputMode="decimal"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={Boolean(error)}
          autoComplete="off"
        />
        {unit ? (
          <span className="shrink-0 border-l border-border px-2.5 text-xs text-muted-foreground">
            {unit}
          </span>
        ) : null}
      </div>
      <FieldError message={error} />
    </div>
  );
}

export function ProteinConcentrationForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<ProteinConcentrationInput>) =>
    onChange({ ...input, ...patch });

  const onProtein = (proteinId: string) => {
    const preset = PROTEIN_PRESETS.find((p) => p.id === proteinId);
    if (!preset) return;
    set({
      proteinId,
      extinctionMolar:
        preset.extinctionMolar != null ? String(preset.extinctionMolar) : '',
      molecularWeightGPerMol:
        preset.molecularWeightGPerMol != null
          ? String(preset.molecularWeightGPerMol)
          : '',
    });
  };

  return (
    <div className="space-y-4">
      {errors.form ? <FieldError message={errors.form} /> : null}

      <div className={sectionClass}>
        <div>
          <label className={labelClass} htmlFor="pc-protein">
            Protein
          </label>
          <div className={shellClass}>
            <select
              id="pc-protein"
              className={inputClass}
              value={input.proteinId}
              onChange={(e) => onProtein(e.target.value)}
            >
              {PROTEIN_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        <Num
          id="pc-eps"
          label="Extinction coefficient (ε)"
          value={input.extinctionMolar}
          unit="M⁻¹·cm⁻¹"
          error={errors.extinctionMolar}
          onChange={(v) => set({ extinctionMolar: v, proteinId: 'custom' })}
        />
        <Num
          id="pc-mw"
          label="Molecular weight (MW)"
          value={input.molecularWeightGPerMol}
          unit="g/mol"
          error={errors.molecularWeightGPerMol}
          onChange={(v) =>
            set({ molecularWeightGPerMol: v, proteinId: 'custom' })
          }
        />
        <Num
          id="pc-a"
          label="Absorbance at λmax"
          value={input.absorbance}
          unit=""
          error={errors.absorbance}
          onChange={(v) => set({ absorbance: v })}
        />
        <Num
          id="pc-l"
          label="Pathlength (l)"
          value={input.pathlengthCm}
          unit="cm"
          error={errors.pathlengthCm}
          onChange={(v) => set({ pathlengthCm: v })}
        />
        <Num
          id="pc-df"
          label="Dilution factor"
          value={input.dilutionFactor}
          unit=""
          error={errors.dilutionFactor}
          onChange={(v) => set({ dilutionFactor: v })}
        />
      </div>

      <div className={sectionClass}>
        <div>
          <p className={labelClass}>Concentration</p>
          <div className={readClass}>
            {result ? `${result.concentrationMgPerMl} mg/mL` : '—'}
          </div>
        </div>
        <div>
          <p className={labelClass}>Molar concentration</p>
          <div className={readClass}>
            {result ? `${result.molarConcentrationUM} μM` : '—'}
          </div>
        </div>
        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.interpretation} {result.disclaimer}
          </p>
        ) : null}
      </div>
    </div>
  );
}
