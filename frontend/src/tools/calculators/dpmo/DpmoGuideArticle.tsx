import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  calculateDPMO,
  calculateDPO,
  calculateDPU,
  calculateTotalOpportunities,
  formatDpmo,
  formatRate,
} from './calculation';
import { DPMO_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const tableWrap = 'mt-4 w-full overflow-x-auto rounded-xl border border-border';
const th =
  'border-b border-border bg-muted/40 px-3 py-2 text-left text-xs font-semibold text-accent';
const td = 'border-b border-border/70 px-3 py-2 text-sm text-muted-foreground';

const total = calculateTotalOpportunities(10_000, 5);
const dpmo = calculateDPMO(20, 10_000, 5)!;
const dpo = calculateDPO(20, total)!;
const dpu = calculateDPU(20, 10_000)!;

const SIGMA_TABLE: { sigma: string; dpmo: string }[] = [
  { sigma: '1 Sigma', dpmo: '691,462' },
  { sigma: '2 Sigma', dpmo: '308,538' },
  { sigma: '3 Sigma', dpmo: '66,807' },
  { sigma: '4 Sigma', dpmo: '6,210' },
  { sigma: '5 Sigma', dpmo: '233' },
  { sigma: '6 Sigma', dpmo: '3.4' },
];

export function DpmoGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The DPMO Calculator computes Defects Per Million Opportunities from
          defects, units, and opportunities per unit—plus DPO, DPU, and an
          optional estimated sigma level under the 1.5σ shift convention.
        </p>
        <div className={calloutClass}>
          Related:{' '}
          <Link
            href="/tools/pert-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            PERT Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/cbm-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            CBM Calculator
          </Link>
          .
        </div>
      </section>

      <section id="dpmo-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is DPMO, and what does it stand for?
        </h2>
        <p className="mt-3 text-muted-foreground">
          DPMO means Defects Per Million Opportunities. It counts defects
          relative to all defined chances for a defect—not merely units. One
          unit can have several opportunities and multiple defects. Including
          opportunities makes processes with different complexity comparable.
        </p>
      </section>

      <section id="dpmo-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate DPMO: formula and example
        </h2>
        <div className={formulaBox}>
          <p className="font-medium">
            DPMO = (Defects ÷ (Units × Opportunities per Unit)) × 1,000,000
          </p>
          <p>
            Example: defects 20, units 10,000, opportunities 5 → total
            opportunities {total.toLocaleString()} → DPMO = {formatDpmo(dpmo)}
          </p>
          <p>
            DPO = {formatRate(dpo)}; DPU = {formatRate(dpu)}
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          400 DPMO means 400 defects per one million opportunities under these
          definitions.
        </p>
      </section>

      <section id="dpmo-six" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          DPMO and Six Sigma relationship
        </h2>
        <p className="mt-3 text-muted-foreground">
          Six Sigma programs use DPMO and yield to describe process quality.
          Converting DPMO to a “sigma level” depends on the statistical
          convention—commonly Φ⁻¹(yield) + 1.5 for a long-term shift. This
          calculator labels that convention explicitly.
        </p>
        <div className={tableWrap}>
          <table className="w-full min-w-[20rem] border-collapse">
            <thead>
              <tr>
                <th className={th}>Sigma level</th>
                <th className={th}>Approximate DPMO (1.5-shift table)</th>
              </tr>
            </thead>
            <tbody>
              {SIGMA_TABLE.map((row) => (
                <tr key={row.sigma}>
                  <td className={td}>{row.sigma}</td>
                  <td className={td}>{row.dpmo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">
          Approximate conventional benchmarks—not guarantees for every process.
        </p>
      </section>

      <section id="dpmo-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          An example of how to use the DPMO calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the number of defects.</li>
          <li>Enter units inspected.</li>
          <li>Enter opportunities per unit.</li>
          <li>Review total opportunities, DPMO, DPO, and DPU.</li>
          <li>Optionally read the estimated sigma level and interpretation.</li>
        </ol>
      </section>

      <section id="dpmo-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...DPMO_FAQS]} />
        </div>
      </section>
    </article>
  );
}
