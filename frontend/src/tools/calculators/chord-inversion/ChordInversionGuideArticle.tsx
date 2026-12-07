import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateInversion } from './calculation';
import { COMPARISON_ROWS, INV_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const g7 = [0, 1, 2, 3].map((i) =>
  calculateInversion({ root: 'G', chordType: 'dom7', inversionIndex: i })
);

export function ChordInversionGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Chord inversions keep the same pitch classes while changing which
          chord tone sits in the bass. This calculator builds a chord from a
          root and quality, then raises lower tones by octaves to produce each
          inversion, slash spelling, and figured-bass label.
        </p>
      </section>

      <section id="inv-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the chord inversion calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the key (root) of your chord.</li>
          <li>Select the chord type.</li>
          <li>Review the original chord notes.</li>
          <li>Choose an inversion type.</li>
          <li>Read the reordered notes, bass, and slash notation.</li>
        </ol>
        <div className={tipClass}>
          Changing an inversion changes the bass note and note order, but not
          the underlying chord quality.
        </div>
      </section>

      <section id="inv-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a chord inversion?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A chord is a set of tones related to a root. In root position the root
          is lowest. An inversion raises one or more lower tones by an octave so
          another chord tone becomes the bass. The harmony still “is” that
          chord—only the bass and voice leading change.
        </p>
        <p className="mt-3 text-muted-foreground">
          C Major (C–E–G): first inversion E–G–C; second inversion G–C–E.
        </p>
      </section>

      <section id="inv-how-work" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do chord inversions work? First inversion, second inversion, etc.
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Triad positions
        </h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            <strong>Root position:</strong> C–E–G, bass C.
          </li>
          <li>
            <strong>First inversion:</strong> raise C an octave → E–G–C, bass E.
          </li>
          <li>
            <strong>Second inversion:</strong> raise E an octave from first →
            G–C–E, bass G.
          </li>
        </ul>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Seventh-chord example (G7)
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Position</th>
                <th className="px-3 py-2 font-semibold">Notes</th>
                <th className="px-3 py-2 font-semibold">Bass</th>
                <th className="px-3 py-2 font-semibold">Slash</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {g7.map((row) => (
                <tr key={row.inversionIndex} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">
                    {row.inversionLabel}
                  </td>
                  <td className="px-3 py-2 font-mono text-xs">
                    {row.invertedJoined}
                  </td>
                  <td className="px-3 py-2">{row.bassNote}</td>
                  <td className="px-3 py-2 font-mono text-xs">
                    {row.slashNotation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="inv-write" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I write a chord inversion?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Two common systems: <strong>figured bass</strong> (classical /
          continuo) and <strong>slash chords</strong> (popular charts). Both
          communicate which chord tone is in the bass without renaming the
          harmony.
        </p>
      </section>

      <section id="inv-notation" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Chord inversion notation: figured bass vs slash chords
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Figured bass
        </h3>
        <p className="mt-2 text-muted-foreground">
          Figures describe intervals above the bass. Triads: 5/3 (root), 6/3
          (first), 6/4 (second). Sevenths: 7, 6/5, 4/3, 4/2.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Slash chords
        </h3>
        <p className="mt-2 text-muted-foreground">
          Format: Chord/Bass — e.g. C/E, C/G, G7/B, G7/D, G7/F.
        </p>
      </section>

      <section id="inv-slash" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Slash chords</h2>
        <p className="mt-3 text-muted-foreground">
          Slash chords name the harmony on the left and the sounding bass on
          the right. When the bass is a chord tone, the slash usually denotes a
          standard inversion. If the bass is <em>not</em> a chord tone (C/B♭),
          it is a non-chord bass arrangement—not a conventional inversion.
        </p>
      </section>

      <section id="inv-compare" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Side-by-side comparison
        </h2>
        <p className="mt-3 text-muted-foreground">
          C Major across its three triad positions:
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {COMPARISON_ROWS.map((row) => (
            <div
              key={row.label}
              className="rounded-xl border border-border bg-muted/15 px-3 py-3"
            >
              <p className="text-xs font-medium text-primary">{row.label}</p>
              <p className="mt-2 font-mono text-sm text-accent">{row.notes}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Bass {row.bass} · {row.slash} · {row.figured}
              </p>
            </div>
          ))}
        </div>
        <div className={calloutClass}>
          Related tools:{' '}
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
            href="/tools/note-frequency-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Note Frequency Calculator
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

      <section id="inv-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...INV_FAQS]} />
        </div>
      </section>
    </article>
  );
}
