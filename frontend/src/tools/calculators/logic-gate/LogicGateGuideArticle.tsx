import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { generateTruthTable, getBooleanExpression } from './calculation';
import type { GateType } from './types';
import { LG_FAQS } from './content';

const formulaBox =
  'mt-4 space-y-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';

const ALL_GATES: GateType[] = [
  'AND',
  'OR',
  'NOT',
  'NAND',
  'NOR',
  'XOR',
  'XNOR',
  'BUFFER',
];

function MiniTruth({ gate }: { gate: GateType }) {
  const rows = generateTruthTable(gate);
  const dual = rows[0]?.b != null;
  return (
    <div className="mt-3 overflow-x-auto">
      <p className="mb-1 text-sm font-semibold text-accent">
        {gate} · {getBooleanExpression(gate)}
      </p>
      <table className="w-full min-w-[180px] border-collapse text-sm">
        <thead>
          <tr className="border-b border-border text-left">
            <th className="py-1 pr-2">A</th>
            {dual ? <th className="py-1 pr-2">B</th> : null}
            <th className="py-1">Y</th>
          </tr>
        </thead>
        <tbody className="text-muted-foreground">
          {rows.map((r) => (
            <tr key={`${gate}-${r.a}-${r.b}`} className="border-b border-border/70">
              <td className="py-1 pr-2 font-mono">{r.a}</td>
              {dual ? (
                <td className="py-1 pr-2 font-mono">{r.b}</td>
              ) : null}
              <td className="py-1 font-mono">{r.y}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LogicGateGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Logic Gate Calculator evaluates classic digital gates with binary
          inputs, shows the Boolean expression, draws an SVG gate symbol, and
          generates a highlighted truth table.
        </p>
      </section>

      <section id="lg-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a logic gate?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A logic gate implements a Boolean function on digital signals. Inputs
          and outputs are binary (0/1). Combinations of gates form ALUs, memory
          decode, and control logic throughout computers and embedded systems.
        </p>
      </section>

      <section id="lg-basic" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What are the basic logic gates?
        </h2>
        <div className="mt-3 space-y-4">
          <div>
            <h3 className="font-semibold">AND Gate</h3>
            <p className="text-muted-foreground">
              Output is 1 only when every input is 1.
            </p>
            <div className={formulaBox}>
              <p>Y = A · B</p>
            </div>
            <MiniTruth gate="AND" />
          </div>
          <div>
            <h3 className="font-semibold">OR Gate</h3>
            <p className="text-muted-foreground">
              Output is 1 when at least one input is 1.
            </p>
            <div className={formulaBox}>
              <p>Y = A + B</p>
            </div>
            <MiniTruth gate="OR" />
          </div>
          <div>
            <h3 className="font-semibold">NOT Gate</h3>
            <p className="text-muted-foreground">
              Inverts a single input.
            </p>
            <div className={formulaBox}>
              <p>Y = ¬A</p>
            </div>
            <MiniTruth gate="NOT" />
          </div>
        </div>
      </section>

      <section id="lg-combo" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Combination of basic logic gates
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            <strong>NAND</strong> = NOT(AND) — universal gate.
          </li>
          <li>
            <strong>NOR</strong> = NOT(OR) — also universal.
          </li>
          <li>
            <strong>XOR</strong> / <strong>XNOR</strong> — inequality /
            equality.
          </li>
          <li>
            NOT via NAND: A NAND A = ¬A · · · NOT via NOR: A NOR A = ¬A
          </li>
          <li>
            AND via NAND: Y = ¬(A NAND B) · · · OR via NOR: Y = ¬(A NOR B)
          </li>
        </ul>
        <div className={calloutClass}>
          NAND and NOR are universal because any Boolean function can be built
          from only NANDs or only NORs.
        </div>
        <MiniTruth gate="NAND" />
        <MiniTruth gate="NOR" />
        <MiniTruth gate="XOR" />
        <MiniTruth gate="XNOR" />
        <MiniTruth gate="BUFFER" />
      </section>

      <section id="lg-tables" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Logic gates truth tables
        </h2>
        <div className="mt-3 space-y-4">
          {ALL_GATES.map((g) => (
            <MiniTruth key={g} gate={g} />
          ))}
        </div>
      </section>

      <section id="lg-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to generate logic gates truth table using logic gate calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Open the Logic Gate Calculator.</li>
          <li>Select the required logic gate.</li>
          <li>Set Input A (and B for two-input gates).</li>
          <li>Read the live output Y.</li>
          <li>Review the generated truth table (active row highlighted).</li>
          <li>Change inputs to explore other combinations.</li>
        </ol>
      </section>

      <section id="lg-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Applications of logic gates
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Digital computers and microprocessors</li>
          <li>Memory and decode logic</li>
          <li>Arithmetic logic units</li>
          <li>Digital communication and control</li>
          <li>Embedded systems and switching circuits</li>
        </ul>
      </section>

      <section id="lg-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...LG_FAQS]} />
        </div>
      </section>
    </article>
  );
}
