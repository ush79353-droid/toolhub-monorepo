import Link from 'next/link';

const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';
const calloutClass =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const warnClass =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'dna-concentration-calculator', label: 'DNA Concentration Calculator' },
  { slug: 'dna-copy-number-calculator', label: 'DNA Copy Number Calculator' },
  { slug: 'qpcr-efficiency-calculator', label: 'qPCR Efficiency Calculator' },
] as const;

export function AnnealingTemperatureGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Overview</h2>
        <p className="mt-3 text-muted-foreground">
          Estimate the PCR annealing temperature Ta* from the less-stable primer
          melting temperature and the target melting temperature (Celsius).
        </p>
      </section>

      <section id="howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">How to use</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter primer melting temperature Tmᵖ (°C).</li>
          <li>Enter target melting temperature Tmᵗ (°C).</li>
          <li>Read annealing temperature Ta* (°C).</li>
        </ol>
      </section>

      <section id="formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Formula</h2>
        <div className={formulaClass}>
          Ta* = 0.3·Tmᵖ + 0.7·Tmᵗ − 14.9
        </div>
        <div className={calloutClass}>
          Omni example: Tmᵖ = 65.5 °C, Tmᵗ = 88.6 °C → Ta* ≈ 66.77 °C.
        </div>
        <div className={warnClass}>
          Constant 14.9 is for Celsius only. Verify Tm methods match your
          oligo design tool.
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Related tools</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/tools/${item.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
