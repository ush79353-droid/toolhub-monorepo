import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, PL_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'music-interval-calculator', label: 'Music Interval Calculator' },
  { slug: 'music-scale-calculator', label: 'Music Scale Calculator' },
  { slug: 'chord-calculator', label: 'Chord Calculator' },
  { slug: 'note-frequency-calculator', label: 'Note Frequency Calculator' },
] as const;

function PortGeometryIllustration() {
  return (
    <figure className="mt-4 rounded-xl border border-border bg-muted/20 p-4">
      <svg
        viewBox="0 0 640 220"
        role="img"
        aria-label="Flanged port versus unflanged free port end correction"
        className="h-auto w-full"
      >
        <text x="24" y="28" className="fill-accent text-[13px] font-semibold">
          Flanged port (larger end correction)
        </text>
        <rect
          x="40"
          y="48"
          width="200"
          height="70"
          rx="4"
          className="fill-white stroke-accent"
          strokeWidth="2"
        />
        <rect
          x="100"
          y="68"
          width="140"
          height="30"
          className="fill-sky-100 stroke-primary"
          strokeWidth="2"
        />
        <rect
          x="28"
          y="58"
          width="24"
          height="50"
          className="fill-muted stroke-accent"
          strokeWidth="2"
        />
        <text x="48" y="140" className="fill-muted-foreground text-[11px]">
          Flange spreads the air mass outside the tube
        </text>

        <text x="340" y="28" className="fill-accent text-[13px] font-semibold">
          Unflanged / free port
        </text>
        <rect
          x="360"
          y="48"
          width="200"
          height="70"
          rx="4"
          className="fill-white stroke-accent"
          strokeWidth="2"
        />
        <rect
          x="400"
          y="68"
          width="140"
          height="30"
          className="fill-amber-50 stroke-amber-700"
          strokeWidth="2"
        />
        <text x="368" y="140" className="fill-muted-foreground text-[11px]">
          Free end still adds acoustic mass beyond the rim
        </text>

        <text x="24" y="180" className="fill-muted-foreground text-[11px]">
          Physical length L is shorter than effective length Leff = L + K·D
        </text>
        <text x="24" y="200" className="fill-muted-foreground text-[11px]">
          Default K = {EXAMPLES.k} — change K when your ends differ from that
          assumption
        </text>
      </svg>
      <figcaption className="mt-2 text-xs text-muted-foreground">
        End correction models the air that moves just outside each port opening.
        A flanged termination usually needs a larger K than a free tube end.
      </figcaption>
    </figure>
  );
}

export function PortLengthGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          A bass-reflex (ported) enclosure uses a vent as a Helmholtz resonator.
          Choosing the right physical port length for a given diameter, box
          volume, and tuning frequency keeps the system aligned with the
          intended low-frequency response. This calculator uses the common
          metric DIY form of that relationship with an explicit end-correction
          factor K.
        </p>
      </section>

      <section id="pl-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the subwoofer port length calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the number of identical ports (N) in the enclosure.</li>
          <li>Enter the vent diameter (D) and choose mm, cm, or inches.</li>
          <li>
            Enter the net internal box volume (V) after driver and brace
            displacement — not the external cabinet volume.
          </li>
          <li>Enter the desired tuning frequency Fb in hertz.</li>
          <li>
            Enter the end correction factor K (default {EXAMPLES.k}) that matches
            your port terminations.
          </li>
          <li>Read the calculated physical port length and switch units if needed.</li>
        </ol>
        <div className={calloutClass}>
          Correct vent area and length are what set Fb for a given net volume.
          Oversized or undersized vents shift tuning and can raise port noise.
        </div>
      </section>

      <section id="pl-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to calculate subwoofer port length
        </h2>
        <p className="mt-3 text-muted-foreground">
          For N identical circular ports the calculator uses:
        </p>
        <div className={formulaClass}>
          L = ({EXAMPLES.constant} × D² × N) / (V × Fb²) − (K × D)
        </div>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>L — physical port length in centimeters</li>
          <li>D — vent diameter in centimeters</li>
          <li>N — number of ports</li>
          <li>V — net box volume in liters</li>
          <li>Fb — tuning frequency in hertz</li>
          <li>K — end correction factor (Leff = L + K·D)</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Larger diameter or more ports increase total area and usually shorten
          the required length for the same Fb. Larger volume or lower Fb
          lengthens the port. Higher K subtracts more from the theoretical
          length because more of the effective length sits outside the tube.
        </p>
        <p className="mt-3 text-muted-foreground">
          Worked example: N = 1, D = 10 cm, V = 50 L, Fb = 35 Hz, K ={' '}
          {EXAMPLES.k} → L ≈ {EXAMPLES.lengthLabel} cm. Reconstructing Fb from
          Leff recovers {formatHz(EXAMPLES.fbCheck)} Hz, confirming the
          constant and end-correction convention stay consistent.
        </p>
      </section>

      <section id="pl-k" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is the end correction factor (K)?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Air at each port opening moves with the air inside the tube, so the
          acoustic mass behaves as if the duct were longer than its physical
          length. That extra length is the end correction. This calculator models
          it as K·D and uses Leff = L + K·D with the same K you enter.
        </p>
        <PortGeometryIllustration />
        <p className="mt-3 text-muted-foreground">
          Flanged (baffled) openings typically need a larger correction than
          unflanged free ends. Flares, shared walls, and slot ports change the
          effective K further. Keep the K you choose aligned with the geometry
          you build — do not mix a free-end K with a heavily flanged design
          without adjusting the value.
        </p>
      </section>

      <section id="pl-why" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Why get a subwoofer in the first place?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A subwoofer is a dedicated low-frequency driver. Deep bass needs large
          air displacement, and the enclosure controls how that driver loads the
          room. Sealed boxes trade efficiency for tightness; bass-reflex boxes
          use a port to extend output near Fb with higher efficiency.
        </p>
        <p className="mt-3 text-muted-foreground">
          Tuning frequency sets where the port reinforces bass. Too-short or
          too-narrow vents can whistle, compress, or mistune the system. Getting
          length, diameter, and net volume right is the practical path to the
          bass response the design intended.
        </p>
      </section>

      <section id="pl-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...PL_FAQS]} />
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

function formatHz(n: number): string {
  return n.toFixed(2);
}
