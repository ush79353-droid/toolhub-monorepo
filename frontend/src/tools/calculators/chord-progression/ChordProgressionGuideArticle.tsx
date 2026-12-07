import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { COMMON_EXAMPLES, PROG_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function ChordProgressionGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Chord progressions are the harmonic paths songs follow. This generator
          maps Roman-numeral patterns onto any key so you can hear or write the
          same progression in C, G, D, or beyond.
        </p>
      </section>

      <section id="prog-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a chord progression?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A chord is a stack of tones; a progression is an ordered sequence of
          chords. Roman numerals name each chord by scale degree so the pattern
          survives transposition.
        </p>
        <p className="mt-3 text-muted-foreground">
          C major scale: C–D–E–F–G–A–B. Diatonic triads: C–Dm–Em–F–G–Am–Bdim
          (I–ii–iii–IV–V–vi–vii°).
        </p>
      </section>

      <section id="prog-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Chord progression definition: How do chord progressions work?
        </h2>
        <p className="mt-3 text-muted-foreground">
          In major keys the seven degrees yield major, minor, and one diminished
          triad. Uppercase numerals mark major (or dominant) chords; lowercase
          mark minor; ° marks diminished. Progressions create forward motion by
          moving between stable and unstable degrees (for example V resolving to
          I).
        </p>
        <div className={tipClass}>
          Minor keys use different default qualities (i, ii°, III…). Harmonic
          minor raises the leading tone, turning v into V and vii into a
          diminished leading-tone chord.
        </div>
      </section>

      <section id="prog-common" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The most common chord progressions
        </h2>
        <div className="mt-4 space-y-4">
          {COMMON_EXAMPLES.map((ex) => (
            <div
              key={ex.title}
              className="rounded-xl border border-border bg-muted/15 px-4 py-3"
            >
              <p className="font-semibold text-accent">{ex.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{ex.blurb}</p>
              <p className="mt-2 font-mono text-sm text-accent">{ex.example}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="prog-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the chord progression generator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose a preset list item or switch to custom Roman input.</li>
          <li>Select a progression (or type numerals like I - V - vi - IV).</li>
          <li>Pick a key (and scale in custom mode).</li>
          <li>Read the Roman pattern and generated chord names.</li>
          <li>Change keys to transpose the same progression instantly.</li>
        </ol>
        <div className={calloutClass}>
          Chords are generated from the selected scale and numeral pattern—not
          from hardcoded song charts.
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
            href="/tools/chord-inversion-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Inversion Calculator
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
            href="/tools/music-interval-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Music Interval Calculator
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

      <section id="prog-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...PROG_FAQS]} />
        </div>
      </section>
    </article>
  );
}
