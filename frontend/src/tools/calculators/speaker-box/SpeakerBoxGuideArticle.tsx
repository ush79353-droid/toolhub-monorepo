import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, SB_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'port-length-calculator', label: 'Port Length Calculator' },
  {
    slug: 'guitar-string-tension-calculator',
    label: 'Guitar String Tension Calculator',
  },
  { slug: 'delay-and-reverb-calculator', label: 'Delay and Reverb Calculator' },
  { slug: 'music-duration-calculator', label: 'Music Duration Calculator' },
  { slug: 'note-frequency-calculator', label: 'Note Frequency Calculator' },
] as const;

export function SpeakerBoxGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Speaker Box Calculator sizes a rectangular cabinet: internal
          volume from height, width, depth, and wall thickness; optional driver,
          port, and bracing displacements for net volume; and an assembly-aware
          panel cut list for front/rear, sides, and top/bottom.
        </p>
      </section>

      <section id="sb-build" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Building a speaker box
        </h2>
        <p className="mt-3 text-muted-foreground">
          Start from the acoustic volume your driver needs, pick sheet material
          and thickness, then decide whether dimensions are external overall
          sizes or internal cavity sizes. Choose a joinery/assembly style so
          panel overlaps are consistent. Subtract real displacements before you
          treat the volume as “net Vb.”
        </p>
      </section>

      <section id="sb-howto" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to build a speaker box?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Determine the desired net enclosure volume.</li>
          <li>Select cabinet material and thickness (t).</li>
          <li>Choose external or internal dimension targets.</li>
          <li>Pick the assembly configuration for your joinery.</li>
          <li>Calculate front, rear, top, bottom, and side panels.</li>
          <li>Mark and cut the panels carefully.</li>
          <li>Assemble the enclosure square and airtight.</li>
          <li>Install the driver (and port if used).</li>
          <li>Recheck finished internal volume against the design.</li>
        </ol>
      </section>

      <section id="sb-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our speaker box calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the assembly type.</li>
          <li>Enter height, width, and depth.</li>
          <li>Enter wall thickness.</li>
          <li>Choose ported yes/no and enter port displacement if known.</li>
          <li>Indicate driver availability and displacement if known.</li>
          <li>Review gross and net internal volume.</li>
          <li>Use the panel diagrams and cut list for construction.</li>
        </ol>
        <div className={calloutClass}>
          Net volume only subtracts displacements you enter. Unknown values are
          treated as zero — do not invent them.
        </div>
      </section>

      <section id="sb-volume" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate speaker box volume?
        </h2>
        <div className={formulaClass}>V = Hᵢ × Wᵢ × Dᵢ</div>
        <p className="mt-3 text-muted-foreground">
          For external overall sizes with uniform walls:
        </p>
        <div className={formulaClass}>
          Hᵢ = Hₑ − 2t · Wᵢ = Wₑ − 2t · Dᵢ = Dₑ − 2t
        </div>
        <p className="mt-3 text-muted-foreground">
          Net volume: Vnet = Vgross − Vdriver − Vport − Vbracing. Convert units
          only after computing in a shared base (this engine uses millimeters and
          mm³).
        </p>
      </section>

      <section id="sb-sample" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Sample calculation of speaker box volume
        </h2>
        <p className="mt-3 text-muted-foreground">
          External box {EXAMPLES.he} × {EXAMPLES.we} × {EXAMPLES.de} mm with t ={' '}
          {EXAMPLES.t} mm:
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            Internal height = {EXAMPLES.he} − 2×{EXAMPLES.t} = {EXAMPLES.hi} mm
          </li>
          <li>
            Internal width = {EXAMPLES.we} − 2×{EXAMPLES.t} = {EXAMPLES.wi} mm
          </li>
          <li>
            Internal depth = {EXAMPLES.de} − 2×{EXAMPLES.t} = {EXAMPLES.di} mm
          </li>
          <li>
            Gross V = {EXAMPLES.hi} × {EXAMPLES.wi} × {EXAMPLES.di} ={' '}
            {EXAMPLES.grossMm3.toLocaleString('en-US')} mm³ ≈ {EXAMPLES.grossL}{' '}
            L
          </li>
        </ul>
      </section>

      <section id="sb-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...SB_FAQS]} />
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
              >
                {r.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
