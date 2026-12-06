'use client';

import type {
  CompositionChoice,
  EchogenicityChoice,
  EchogenicFociFlags,
  MarginChoice,
  ShapeChoice,
  TiradsFieldErrors,
  TiradsInput,
  TiradsResult,
} from './types';

const labelClass = 'mb-1.5 block text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-2.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const optionClass =
  'flex cursor-pointer items-start gap-2 text-sm text-accent';
const resultBox =
  'flex h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 text-sm tabular-nums text-accent';

interface FormProps {
  input: TiradsInput;
  errors: TiradsFieldErrors;
  result: TiradsResult | null;
  onChange: (input: TiradsInput) => void;
}

export function TiradsForm({ input, errors, result, onChange }: FormProps) {
  const setComposition = (composition: CompositionChoice) =>
    onChange({ ...input, composition });
  const setEchogenicity = (echogenicity: EchogenicityChoice) =>
    onChange({ ...input, echogenicity });
  const setShape = (shape: ShapeChoice) => onChange({ ...input, shape });
  const setMargin = (margin: MarginChoice) => onChange({ ...input, margin });

  const setFoci = (patch: Partial<EchogenicFociFlags>) => {
    let next: EchogenicFociFlags = { ...input.foci, ...patch };
    if (patch.noneOrCometTail === true) {
      next = {
        noneOrCometTail: true,
        macrocalcifications: false,
        rimCalcifications: false,
        punctate: false,
      };
    } else if (
      patch.macrocalcifications === true ||
      patch.rimCalcifications === true ||
      patch.punctate === true
    ) {
      next = { ...next, noneOrCometTail: false };
    }
    onChange({ ...input, foci: next });
  };

  return (
    <div className="space-y-4">
      <p className="rounded-lg border border-border bg-muted/20 px-3 py-2.5 text-xs leading-relaxed text-muted-foreground">
        ACR TI-RADS (2017) sums ultrasound feature points. Echogenic foci may
        accumulate when more than one type is present. Educational decision
        support only — not a diagnosis.
      </p>

      <fieldset className={sectionClass}>
        <legend className={labelClass}>Composition</legend>
        {(
          [
            ['cystic_spongiform', 'Cystic or spongiform (0 pts)'],
            ['mixed', 'Mixed cystic and solid (1 pt)'],
            ['solid', 'Solid or almost completely solid (2 pts)'],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className={optionClass}>
            <input
              type="radio"
              name="tirads-composition"
              className="mt-0.5"
              checked={input.composition === value}
              onChange={() => setComposition(value)}
            />
            <span>{label}</span>
          </label>
        ))}
        {errors.composition ? (
          <p className="text-xs text-rose-600">{errors.composition}</p>
        ) : null}
      </fieldset>

      <fieldset className={sectionClass}>
        <legend className={labelClass}>Echogenicity</legend>
        {(
          [
            ['anechoic', 'Anechoic (0 pts)'],
            ['hyper_iso', 'Hyperechoic or isoechoic (1 pt)'],
            ['hypoechoic', 'Hypoechoic (2 pts)'],
            ['very_hypoechoic', 'Very hypoechoic (3 pts)'],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className={optionClass}>
            <input
              type="radio"
              name="tirads-echogenicity"
              className="mt-0.5"
              checked={input.echogenicity === value}
              onChange={() => setEchogenicity(value)}
            />
            <span>{label}</span>
          </label>
        ))}
        {errors.echogenicity ? (
          <p className="text-xs text-rose-600">{errors.echogenicity}</p>
        ) : null}
      </fieldset>

      <fieldset className={sectionClass}>
        <legend className={labelClass}>Shape</legend>
        {(
          [
            ['wider', 'Wider-than-tall (0 pts)'],
            ['taller', 'Taller-than-wide (3 pts)'],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className={optionClass}>
            <input
              type="radio"
              name="tirads-shape"
              className="mt-0.5"
              checked={input.shape === value}
              onChange={() => setShape(value)}
            />
            <span>{label}</span>
          </label>
        ))}
        {errors.shape ? (
          <p className="text-xs text-rose-600">{errors.shape}</p>
        ) : null}
      </fieldset>

      <fieldset className={sectionClass}>
        <legend className={labelClass}>Margin</legend>
        {(
          [
            ['smooth', 'Smooth or ill-defined (0 pts)'],
            ['lobulated', 'Lobulated or irregular (2 pts)'],
            ['ete', 'Extrathyroidal extension (3 pts)'],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className={optionClass}>
            <input
              type="radio"
              name="tirads-margin"
              className="mt-0.5"
              checked={input.margin === value}
              onChange={() => setMargin(value)}
            />
            <span>{label}</span>
          </label>
        ))}
        {errors.margin ? (
          <p className="text-xs text-rose-600">{errors.margin}</p>
        ) : null}
      </fieldset>

      <fieldset className={sectionClass}>
        <legend className={labelClass}>Echogenic foci (sum all that apply)</legend>
        <label className={optionClass}>
          <input
            type="checkbox"
            className="mt-0.5"
            checked={input.foci.noneOrCometTail}
            onChange={(e) => setFoci({ noneOrCometTail: e.target.checked })}
          />
          <span>None or large comet-tail artifacts (0 pts)</span>
        </label>
        <label className={optionClass}>
          <input
            type="checkbox"
            className="mt-0.5"
            checked={input.foci.macrocalcifications}
            onChange={(e) =>
              setFoci({ macrocalcifications: e.target.checked })
            }
          />
          <span>Macrocalcifications (+1 pt)</span>
        </label>
        <label className={optionClass}>
          <input
            type="checkbox"
            className="mt-0.5"
            checked={input.foci.rimCalcifications}
            onChange={(e) => setFoci({ rimCalcifications: e.target.checked })}
          />
          <span>Peripheral (rim) calcifications (+2 pts)</span>
        </label>
        <label className={optionClass}>
          <input
            type="checkbox"
            className="mt-0.5"
            checked={input.foci.punctate}
            onChange={(e) => setFoci({ punctate: e.target.checked })}
          />
          <span>Punctate echogenic foci (+3 pts)</span>
        </label>
        {errors.foci ? (
          <p className="text-xs text-rose-600">{errors.foci}</p>
        ) : null}
      </fieldset>

      {result ? (
        <div className="space-y-3 rounded-xl border border-border bg-white p-3.5 sm:p-4">
          <div>
            <p className={labelClass}>Total points</p>
            <div className={resultBox}>{result.totalPoints}</div>
          </div>
          <div>
            <p className={labelClass}>TI-RADS category</p>
            <div className={resultBox}>{result.levelLabel}</div>
          </div>
          <div>
            <p className={labelClass}>Risk of malignancy (ACR band)</p>
            <div className={resultBox}>{result.malignancyRisk}</div>
          </div>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.recommendation}
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer}
          </p>
        </div>
      ) : null}
    </div>
  );
}
