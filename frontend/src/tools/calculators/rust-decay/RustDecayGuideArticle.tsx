import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateDecayEstimate, formatDecayDuration } from './calculation';
import { RUST_MATERIALS } from './types';
import { RD_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const woodEx = calculateDecayEstimate('wood', 50);

export function RustDecayGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          In Rust, unprotected or under-upkept buildings lose health over time.
          Stronger materials last longer; Tool Cupboard resources and server
          rates decide the real timer. This calculator gives a simple
          proportional estimate from material and current health so you can plan
          upkeep before a raid window.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/kd-calculator-killdeath-ratio"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            KD Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/drop-chance-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Drop Chance Calculator
          </Link>
          .
        </div>
      </section>

      <section id="rd-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What&apos;s decay in Rust?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Decay gradually reduces structure condition when maintenance
          requirements are not met. Building privilege, Tool Cupboard coverage,
          and upkeep materials all matter. Different grades—from twig to
          armored—have different durability characteristics.
        </p>
      </section>

      <section id="rd-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How does decay work in Rust? Do structures decay in Rust?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Yes—structures can decay without proper upkeep. Keep the cupboard
          stocked, stay inside its radius, and repair damage. Server owners may
          change rates. The table below shows this calculator&apos;s{' '}
          <em>illustrative</em> full-duration presets at 100% health—not a
          universal server guarantee.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[18rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Material</th>
                <th className={th}>Example full duration</th>
              </tr>
            </thead>
            <tbody>
              {RUST_MATERIALS.map((m) => (
                <tr key={m.id}>
                  <td className={td}>{m.label}</td>
                  <td className={td}>
                    {formatDecayDuration(m.fullDecayHours)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="rd-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our Rust decay calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose Twig, Wood, Stone, Sheet metal, or Armored.</li>
          <li>Enter current structure health %.</li>
          <li>Read the estimated remaining decay time.</li>
          <li>Compare materials or health levels for planning.</li>
        </ol>
        <div className={formulaBox}>
          <p className="font-medium">Tr = Td × (H / 100)</p>
          <p>
            Example: Wood (Td = 3 h), health 50% → {woodEx.formattedDuration}.
          </p>
        </div>
      </section>

      <section id="rd-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...RD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
