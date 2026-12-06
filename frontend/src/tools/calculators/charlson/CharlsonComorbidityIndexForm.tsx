'use client';

import type {
  AgeBand,
  CharlsonFieldErrors,
  CharlsonInput,
  CharlsonResult,
  Diabetes,
  LiverDisease,
  Malignancy,
  YesNo,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus:ring-2 focus:ring-ring';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const resultShell =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface Props {
  input: CharlsonInput;
  errors: CharlsonFieldErrors;
  result: CharlsonResult | null;
  onChange: (input: CharlsonInput) => void;
}

function YesNoRow({
  legend,
  name,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  value: YesNo;
  onChange: (v: YesNo) => void;
}) {
  return (
    <div>
      <div className={labelClass}>{legend}</div>
      <div className="flex flex-wrap gap-4" role="radiogroup" aria-label={legend}>
        {(
          [
            ['yes', 'Yes'],
            ['no', 'No'],
          ] as const
        ).map(([v, label]) => (
          <label key={v} className="flex items-center gap-2 text-sm text-accent">
            <input
              type="radio"
              name={name}
              checked={value === v}
              onChange={() => onChange(v)}
            />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
}

export function CharlsonComorbidityIndexForm({
  input,
  errors,
  result,
  onChange,
}: Props) {
  const set = (patch: Partial<CharlsonInput>) => onChange({ ...input, ...patch });

  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        Age-adjusted Charlson Comorbidity Index with an educational 10-year
        survival estimate from the published cohort model — not personal
        medical advice. Nothing is preselected.
      </p>

      <section className={sectionClass} aria-label="Charlson inputs">
        <div>
          <label className={labelClass} htmlFor="cci-age">
            Age of the patient
          </label>
          <select
            id="cci-age"
            className={selectClass}
            value={input.ageBand}
            onChange={(e) => set({ ageBand: e.target.value as AgeBand })}
          >
            <option value="">Select age band…</option>
            <option value="lt50">&lt;50 years</option>
            <option value="50_59">50–59 years (+1)</option>
            <option value="60_69">60–69 years (+2)</option>
            <option value="70_79">70–79 years (+3)</option>
            <option value="80_plus">80 years or more (+4)</option>
          </select>
        </div>

        <YesNoRow
          legend="Myocardial infarction (+1)"
          name="cci-mi"
          value={input.myocardialInfarction}
          onChange={(myocardialInfarction) => set({ myocardialInfarction })}
        />
        <YesNoRow
          legend="Congestive heart failure (+1)"
          name="cci-chf"
          value={input.congestiveHeartFailure}
          onChange={(congestiveHeartFailure) => set({ congestiveHeartFailure })}
        />
        <YesNoRow
          legend="Peripheral vascular disease (+1)"
          name="cci-pvd"
          value={input.peripheralVascularDisease}
          onChange={(peripheralVascularDisease) => set({ peripheralVascularDisease })}
        />
        <YesNoRow
          legend="Cerebrovascular disease (+1)"
          name="cci-cva"
          value={input.cerebrovascularDisease}
          onChange={(cerebrovascularDisease) => set({ cerebrovascularDisease })}
        />
        <YesNoRow
          legend="Dementia (+1)"
          name="cci-dementia"
          value={input.dementia}
          onChange={(dementia) => set({ dementia })}
        />
        <YesNoRow
          legend="Chronic pulmonary disease (+1)"
          name="cci-copd"
          value={input.chronicPulmonaryDisease}
          onChange={(chronicPulmonaryDisease) => set({ chronicPulmonaryDisease })}
        />
        <YesNoRow
          legend="Rheumatologic disease (+1)"
          name="cci-rheum"
          value={input.rheumatologicDisease}
          onChange={(rheumatologicDisease) => set({ rheumatologicDisease })}
        />
        <YesNoRow
          legend="Peptic ulcer disease (+1)"
          name="cci-pud"
          value={input.pepticUlcerDisease}
          onChange={(pepticUlcerDisease) => set({ pepticUlcerDisease })}
        />

        <div>
          <label className={labelClass} htmlFor="cci-liver">
            Liver disease
          </label>
          <select
            id="cci-liver"
            className={selectClass}
            value={input.liverDisease}
            onChange={(e) => set({ liverDisease: e.target.value as LiverDisease })}
          >
            <option value="">Select…</option>
            <option value="none">No / none (0)</option>
            <option value="mild">Mild (+1)</option>
            <option value="moderate_severe">Moderate or severe (+3)</option>
          </select>
        </div>

        <div>
          <label className={labelClass} htmlFor="cci-diabetes">
            Diabetes
          </label>
          <select
            id="cci-diabetes"
            className={selectClass}
            value={input.diabetes}
            onChange={(e) => set({ diabetes: e.target.value as Diabetes })}
          >
            <option value="">Select…</option>
            <option value="none">No (0)</option>
            <option value="without_complications">Yes, without chronic complications (+1)</option>
            <option value="with_complications">Yes, with chronic complications (+2)</option>
          </select>
        </div>

        <YesNoRow
          legend="Hemiplegia or paraplegia (+2)"
          name="cci-hemi"
          value={input.hemiplegiaOrParaplegia}
          onChange={(hemiplegiaOrParaplegia) => set({ hemiplegiaOrParaplegia })}
        />
        <YesNoRow
          legend="Renal disease (+2)"
          name="cci-renal"
          value={input.renalDisease}
          onChange={(renalDisease) => set({ renalDisease })}
        />

        <div>
          <label className={labelClass} htmlFor="cci-malignancy">
            Malignancy (solid tumor)
          </label>
          <select
            id="cci-malignancy"
            className={selectClass}
            value={input.malignancy}
            onChange={(e) => set({ malignancy: e.target.value as Malignancy })}
          >
            <option value="">Select…</option>
            <option value="none">No (0)</option>
            <option value="localized">Localized (+2)</option>
            <option value="metastatic">Metastatic (+6)</option>
          </select>
        </div>

        <YesNoRow
          legend="Leukemia (+2)"
          name="cci-leukemia"
          value={input.leukemia}
          onChange={(leukemia) => set({ leukemia })}
        />
        <YesNoRow
          legend="Lymphoma (+2)"
          name="cci-lymphoma"
          value={input.lymphoma}
          onChange={(lymphoma) => set({ lymphoma })}
        />
        <YesNoRow
          legend="AIDS (+6)"
          name="cci-aids"
          value={input.aids}
          onChange={(aids) => set({ aids })}
        />

        {errors.form ? (
          <p className="text-xs text-rose-600" role="alert">
            {errors.form}
          </p>
        ) : null}

        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <div className={labelClass}>CCI score</div>
            <div className={resultShell} aria-live="polite">
              {result != null ? result.score : '—'}
            </div>
          </div>
          <div>
            <div className={labelClass}>Estimated 10-year survival</div>
            <div className={resultShell} aria-live="polite">
              {result != null ? result.formattedTenYearSurvivalPercent : '—'}
            </div>
          </div>
        </div>

        {result ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {result.disclaimer} Population survival uses S₁₀ = 0.983
            <sup>exp(0.9×CCI)</sup> with your unrounded score in the exponent.
          </p>
        ) : null}
      </section>
    </form>
  );
}