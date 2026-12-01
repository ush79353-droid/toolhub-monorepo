'use client';

import { ITEM_OPTIONS } from './calculation';
import type {
  NihssFieldErrors,
  NihssInput,
  NihssResult,
} from './types';

const labelClass =
  'mb-1.5 flex items-center gap-1.5 text-[13px] font-medium text-accent';
const sectionClass =
  'space-y-3.5 rounded-xl border border-border bg-white p-3.5 sm:p-4';
const selectClass =
  'h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-accent outline-none focus-visible:ring-2 focus-visible:ring-primary/30';
const resultBox =
  'flex min-h-11 items-center rounded-lg border border-sky-200 bg-sky-50/60 px-3 py-2 text-sm tabular-nums text-accent';

interface FormProps {
  input: NihssInput;
  errors: NihssFieldErrors;
  result: NihssResult | null;
  onChange: (input: NihssInput) => void;
}

function ItemSelect({
  id,
  label,
  field,
  input,
  onChange,
}: {
  id: string;
  label: string;
  field: keyof NihssInput;
  input: NihssInput;
  onChange: (input: NihssInput) => void;
}) {
  return (
    <div>
      <label className={labelClass} htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className={selectClass}
        value={input[field]}
        onChange={(e) => onChange({ ...input, [field]: e.target.value })}
      >
        {ITEM_OPTIONS[field].map((o) => (
          <option key={o.value || 'select'} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export function NihStrokeScaleForm({
  input,
  result,
  onChange,
}: FormProps) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="space-y-4"
      noValidate
      autoComplete="off"
    >
      <p className="rounded-lg border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs leading-relaxed text-amber-950">
        NIHSS educational scorer. Select every item. UN/amputation entries are
        excluded from the total.
      </p>

      <section className={sectionClass} aria-label="Level of consciousness">
        <h3 className="text-sm font-semibold text-accent">
          Level of Consciousness
        </h3>
        <ItemSelect id="nih-1a" label="1A. Responsiveness" field="loc1a" input={input} onChange={onChange} />
        <ItemSelect id="nih-1b" label="1B. Ask month and age" field="loc1b" input={input} onChange={onChange} />
        <ItemSelect id="nih-1c" label="1C. Blink eyes and squeeze hands" field="loc1c" input={input} onChange={onChange} />
      </section>

      <section className={sectionClass} aria-label="Face and vision">
        <h3 className="text-sm font-semibold text-accent">Face and vision</h3>
        <ItemSelect id="nih-2" label="2. Best gaze" field="gaze" input={input} onChange={onChange} />
        <ItemSelect id="nih-3" label="3. Visual fields" field="visual" input={input} onChange={onChange} />
        <ItemSelect id="nih-4" label="4. Facial palsy" field="facial" input={input} onChange={onChange} />
      </section>

      <section className={sectionClass} aria-label="Limbs">
        <h3 className="text-sm font-semibold text-accent">Limbs</h3>
        <ItemSelect id="nih-5a" label="5A. Motor arm — left" field="armLeft" input={input} onChange={onChange} />
        <ItemSelect id="nih-5b" label="5B. Motor arm — right" field="armRight" input={input} onChange={onChange} />
        <ItemSelect id="nih-6a" label="6A. Motor leg — left" field="legLeft" input={input} onChange={onChange} />
        <ItemSelect id="nih-6b" label="6B. Motor leg — right" field="legRight" input={input} onChange={onChange} />
        <ItemSelect id="nih-7" label="7. Limb ataxia" field="ataxia" input={input} onChange={onChange} />
      </section>

      <section className={sectionClass} aria-label="Sensation and speech">
        <h3 className="text-sm font-semibold text-accent">Sensation and speech</h3>
        <ItemSelect id="nih-8" label="8. Sensation to pinprick" field="sensory" input={input} onChange={onChange} />
        <ItemSelect id="nih-9" label="9. Language or aphasia" field="language" input={input} onChange={onChange} />
        <ItemSelect id="nih-10" label="10. Dysarthria" field="dysarthria" input={input} onChange={onChange} />
        <ItemSelect id="nih-11" label="11. Extinction / Inattention" field="extinction" input={input} onChange={onChange} />
      </section>

      <section className={sectionClass} aria-label="Results">
        <p className={labelClass}>NIH stroke scale score</p>
        <div className={resultBox} aria-live="polite">
          {result ? `${result.total}` : 'Complete all items to score'}
        </div>
        {result ? (
          <>
            <p className="mt-2 text-xs text-muted-foreground">{result.bandLabel}</p>
            <ul className="mt-2 space-y-1 text-xs text-muted-foreground">
              <li>0 — No stroke symptoms</li>
              <li>1–4 — Minor stroke</li>
              <li>5–15 — Moderate stroke</li>
              <li>16–20 — Moderate to severe stroke</li>
              <li>21–42 — Severe stroke</li>
            </ul>
            <p className="text-xs text-muted-foreground">{result.disclaimer}</p>
          </>
        ) : null}
      </section>
    </form>
  );
}
