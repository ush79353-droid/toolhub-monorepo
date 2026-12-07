import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateChord } from './calculation';
import { CHORD_FAQS, EXAMPLE_ROWS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';
const formulaClass =
  'mt-3 overflow-x-auto rounded-xl border border-border bg-muted/20 px-4 py-3 font-mono text-sm text-accent';

const demo = calculateChord({ root: 'C', chordType: 'maj', key: 'none' });

export function ChordGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Chords are stacks of notes that define harmony. This calculator takes
          a root and a chord quality, applies a degree formula in semitones, and
          spells the resulting tones with musically appropriate accidentals.
        </p>
        <div className={calloutClass}>
          Example: {demo.chordName} → {demo.notesJoined} (formula{' '}
          {demo.formula}).
        </div>
      </section>

      <section id="chord-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a chord in music?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A chord is two or more pitches heard as a harmonic unit. The most
          common building block is the triad: three notes built from a root, a
          third, and a fifth. The quality of the third (major vs minor) and
          alterations of the fifth (diminished or augmented) create the basic
          triad families.
        </p>
        <p className="mt-3 text-muted-foreground">
          Seventh chords add another third above the triad. Extended chords
          continue that process with 9ths, 11ths, and 13ths. Songwriters and
          improvisers use these colors to shape progressions, cadences, and
          tension–release.
        </p>
        <div className={tipClass}>
          Root note = the chord’s name center. Changing the root moves the
          whole structure; changing the type keeps the root but reshapes the
          intervals.
        </div>
      </section>

      <section id="chord-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How the chord calculator works
        </h2>
        <p className="mt-3 text-muted-foreground">
          Choose a <strong>root note</strong> and a <strong>chord type</strong>.
          Optionally pick a major or natural-minor <strong>key</strong> to see
          whether every chord tone is diatonic. The engine:
        </p>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Reads the root pitch class and letter spelling.</li>
          <li>Loads the chord’s degree formula and semitone offsets.</li>
          <li>Computes each tone’s pitch class from the root.</li>
          <li>Spells each tone from the root letter + scale degree.</li>
          <li>Shows the chord name, notes, formula, and interval list.</li>
        </ol>
        <div className={formulaClass}>
          Root C · Major triad · Formula 1, 3, 5 → C, E, G
        </div>
        <p className="mt-3 text-muted-foreground">
          The same formula on A yields A, C#, E—identical interval structure,
          new pitch center.
        </p>
        <div className={calloutClass}>
          Related tools:{' '}
          <Link
            href="/tools/bpm-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            BPM Calculator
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
            href="/tools/music-transposition-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Music Transposition Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/audio-file-size-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Audio File Size Calculator
          </Link>
        </div>
      </section>

      <section id="chord-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          A chord notes and C chord notes — examples of chord construction
        </h2>
        <p className="mt-3 text-muted-foreground">
          Building from scale degrees makes the formulas concrete.
        </p>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 1 — C major
        </h3>
        <p className="mt-2 text-muted-foreground">
          C major scale: C, D, E, F, G, A, B. Degrees 1, 3, 5 → C, E, G.
        </p>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 2 — A major
        </h3>
        <p className="mt-2 text-muted-foreground">
          A major scale: A, B, C#, D, E, F#, G#. Degrees 1, 3, 5 → A, C#, E.
        </p>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 3 — C minor
        </h3>
        <p className="mt-2 text-muted-foreground">
          C minor scale: C, D, Eb, F, G, Ab, Bb. Formula 1, b3, 5 → C, Eb, G.
        </p>

        <h3 className="mt-4 text-base font-semibold text-accent">
          Example 4 — C diminished
        </h3>
        <p className="mt-2 text-muted-foreground">
          Formula 1, b3, b5 → C, Eb, Gb.
        </p>

        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Chord</th>
                <th className="px-3 py-2 font-semibold">Reference scale</th>
                <th className="px-3 py-2 font-semibold">Formula</th>
                <th className="px-3 py-2 font-semibold">Notes</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {EXAMPLE_ROWS.map((row) => (
                <tr key={row.name} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">{row.name}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.scale}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.formula}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="chord-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...CHORD_FAQS]} />
        </div>
      </section>
    </article>
  );
}
