import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { GST_FAQS, WORKED } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function StringsIllustrationSvg() {
  return (
    <svg
      viewBox="0 0 420 140"
      className="mt-4 h-auto w-full max-w-md"
      role="img"
      aria-label="Diagram of guitar strings from nut to bridge with vibrating length L"
    >
      <rect x="30" y="40" width="360" height="50" rx="4" fill="#e8eef0" stroke="#163c43" />
      {[48, 58, 68, 78, 88].map((y, i) => (
        <line
          key={y}
          x1="40"
          y1={y}
          x2="380"
          y2={y}
          stroke="#163c43"
          strokeWidth={1.2 + i * 0.25}
        />
      ))}
      <line x1="40" y1="30" x2="40" y2="100" stroke="#163c43" strokeWidth="3" />
      <text x="40" y="22" textAnchor="middle" fontSize="11" fill="#163c43">
        Nut
      </text>
      <line x1="380" y1="30" x2="380" y2="100" stroke="#163c43" strokeWidth="3" />
      <text x="380" y="22" textAnchor="middle" fontSize="11" fill="#163c43">
        Bridge
      </text>
      <line x1="40" y1="118" x2="380" y2="118" stroke="#0b6bcb" strokeWidth="1.5" />
      <text x="210" y="132" textAnchor="middle" fontSize="12" fill="#0b6bcb">
        Vibrating length L
      </text>
    </svg>
  );
}

export function GuitarStringTensionGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          String tension is the stretching force that holds a guitar string at a
          chosen pitch. This calculator applies the ideal vibrating-string
          equation so you can compare gauges, tunings, and scale lengths using
          SI units under the hood.
        </p>
      </section>

      <section id="gst-tension" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Guitar string tension
        </h2>
        <p className="mt-3 text-muted-foreground">
          Tension affects feel, attack, and how hard a string pulls on the neck
          and bridge. Heavier gauges or higher pitches raise tension; lighter
          gauges or downtuning lower it. Construction matters: wound strings
          carry wrap mass that plain wire does not, so diameter alone is not a
          complete story.
        </p>
        <p className="mt-3 text-muted-foreground">
          Balanced sets aim for more even tension across the neck. Too little
          tension can feel floppy; too much can make fretting hard and increase
          neck relief. Always match strings to the instrument’s design.
        </p>
        <StringsIllustrationSvg />
        <div className={calloutClass}>
          Tension depends on vibrating length, fundamental frequency, and
          linear mass density—not on guitar body length or arbitrary frets.
        </div>
      </section>

      <section id="gst-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do you measure guitar string tension using our calculator?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the guitar’s scale length (nut-to-bridge vibrating length).</li>
          <li>Choose inches, millimeters, or centimeters.</li>
          <li>Select the open-string pitch and octave (or a tuning preset).</li>
          <li>Verify frequency, or switch to custom Hz.</li>
          <li>Choose string construction.</li>
          <li>Enter gauge when useful for plain-wire estimates.</li>
          <li>Provide linear mass density (required for wound strings).</li>
          <li>Read tension in lbf, N, or kgf.</li>
        </ol>
        <div className={tipClass}>
          Accuracy tracks your μ value. The calculator models an ideal string; it
          does not measure force on your instrument.
        </div>
      </section>

      <section id="gst-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Guitar string tension formula: the physics behind it
        </h2>
        <div className={tipClass}>
          <p className="font-mono text-sm font-semibold">
            T = 4 μ L² f² = μ (2 L f)²
          </p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            <li>T — tension (newtons)</li>
            <li>μ — linear mass density (kg/m)</li>
            <li>L — vibrating length (m)</li>
            <li>f — fundamental frequency (Hz)</li>
          </ul>
        </div>
        <p className="mt-3 text-muted-foreground">
          From wave speed on a string, f = (1/(2L)) √(T/μ), rearranged to the
          formula above. Relationships with other variables held fixed:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>T ∝ μ — double density, double tension.</li>
          <li>T ∝ L² — double scale length, quadruple tension.</li>
          <li>T ∝ f² — double frequency (up an octave), quadruple tension.</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Pitch uses equal temperament: f = 440 · 2^((n−69)/12) for MIDI note n
          with A4 = 440 Hz.
        </p>
      </section>

      <section id="gst-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Example of how to calculate guitar string tension
        </h2>
        <p className="mt-3 text-muted-foreground">
          Illustrative inputs (μ is not a manufacturer spec):
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Scale length: 25.5 in → L = {WORKED.LLabel}</li>
          <li>Pitch: E4 → f ≈ {WORKED.fLabel}</li>
          <li>μ = 0.0004 kg/m</li>
        </ul>
        <div className={calloutClass}>
          <p className="font-mono text-xs sm:text-sm">
            T = 0.0004 · (2 · {WORKED.LLabel.replace(' m', '')} ·{' '}
            {WORKED.fLabel.replace(' Hz', '')})²
          </p>
          <p className="mt-2 text-sm">
            Result ≈ {WORKED.tN} · {WORKED.tKgf} · {WORKED.tLbf}
          </p>
        </div>
      </section>

      <section id="gst-more" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Want to learn more?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Explore related Omega tools for fretting geometry, intervals, scales,
          chords, and tempo.
        </p>
        <div className="mt-3 flex flex-wrap gap-x-1 gap-y-2 text-sm text-muted-foreground">
          <Link
            href="/tools/fret-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Fret Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/music-interval-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Music Interval Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/music-scale-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Music Scale Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/chord-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/chord-finder"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Finder
          </Link>
          {' · '}
          <Link
            href="/tools/chord-transposer"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Transposer
          </Link>
          {' · '}
          <Link
            href="/tools/chord-progression-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Progression Generator
          </Link>
          {' · '}
          <Link
            href="/tools/bpm-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            BPM Calculator
          </Link>
        </div>
      </section>

      <section id="gst-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...GST_FAQS]} />
        </div>
      </section>
    </article>
  );
}
