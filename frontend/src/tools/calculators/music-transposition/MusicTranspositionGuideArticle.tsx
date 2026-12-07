import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { INTERVAL_TABLE, MT_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'music-scale-calculator', label: 'Music Scale Calculator' },
  { slug: 'music-interval-calculator', label: 'Music Interval Calculator' },
  { slug: 'chord-calculator', label: 'Chord Calculator' },
  { slug: 'chord-finder', label: 'Chord Finder' },
  { slug: 'chord-inversion-calculator', label: 'Chord Inversion Calculator' },
  { slug: 'chord-progression-generator', label: 'Chord Progression Generator' },
  { slug: 'chord-transposer', label: 'Chord Transposer' },
  { slug: 'key-signature-calculator', label: 'Key Signature Calculator' },
  { slug: 'bpm-calculator', label: 'BPM Calculator' },
  { slug: 'music-duration-calculator', label: 'Music Duration Calculator' },
] as const;

export function MusicTranspositionGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Transposition moves music to a new pitch level without changing its
          relative intervals. This calculator shifts one or many notes by a
          named semitone interval or between two keys, with optional octave
          numbers and destination-key spelling.
        </p>
      </section>

      <section id="mt-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What does transpose mean in music?
        </h2>
        <p className="mt-3 text-muted-foreground">
          To transpose is to raise or lower every pitch by the same amount so a
          melody, chord progression, or full piece sounds in a new key while
          keeping its shape. Semitone intervals, musical interval names, and
          key-to-key distances are different ways to describe that same shift.
        </p>
        <div className={calloutClass}>
          Structure stays; absolute pitch changes.
        </div>
      </section>

      <section id="mt-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the Music Transposition Calculator
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          By interval (semitones)
        </h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select By interval.</li>
          <li>Choose the interval and Up or Down.</li>
          <li>Set how many notes and enter each pitch (optional octave).</li>
          <li>Read the transposed sequence.</li>
        </ol>
        <h3 className="mt-4 text-base font-semibold text-accent">To key</h3>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted-foreground">
          <li>Select To key.</li>
          <li>Choose original and target keys.</li>
          <li>Enter the notes belonging to the passage or scale.</li>
          <li>Review the result spelled for the target key.</li>
        </ol>
      </section>

      <section id="mt-interval" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to transpose music by interval
        </h2>
        <p className="mt-3 text-muted-foreground">
          A semitone is one half step; a whole tone is two. Apply the same
          signed count to every note. Compound intervals (ninths, tenths, …)
          exceed an octave.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[22rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-3 py-2">Interval</th>
                <th className="px-3 py-2">Semitones</th>
              </tr>
            </thead>
            <tbody>
              {INTERVAL_TABLE.map((row) => (
                <tr key={row.semitones} className="border-t border-border">
                  <td className="px-3 py-2 font-medium">
                    {row.label.replace(/ \(\d+\)$/, '')}
                  </td>
                  <td className="px-3 py-2">{row.semitones}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mt-key" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to transpose music by key
        </h2>
        <p className="mt-3 text-muted-foreground">
          C major → D major is +2 semitones. The scale C–D–E–F–G–A–B becomes
          D–E–F♯–G–A–B–C♯. G major → F major is −2 semitones: G–A–B–C–D–E–F♯
          becomes F–G–A–B♭–C–D–E.
        </p>
        <div className={tipClass}>
          Key mode uses the shortest tonic distance (≤6 up, otherwise down) and
          target-key accidentals for spelling.
        </div>
      </section>

      <section id="mt-accidentals" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What are sharps and flats?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A sharp raises a pitch by one semitone; a flat lowers by one.
          Enharmonic pairs (C♯/D♭, F♯/G♭, …) sound alike in equal temperament
          but suit different keys. Downward interval shifts prefer flat
          spellings; upward shifts prefer sharps unless To key sets the target
          preference.
        </p>
      </section>

      <section id="mt-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Practical transposition examples
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>C → D (+2, major second).</li>
          <li>E → G (+3, minor third).</li>
          <li>G → F (−2, major second down).</li>
          <li>C major scale → D major scale (+2).</li>
          <li>G major scale → F major scale (−2).</li>
          <li>C–E–G → D–F♯–A (+2).</li>
        </ol>
      </section>

      <section id="mt-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MT_FAQS]} />
        </div>
      </section>

      <section id="mt-related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="text-primary underline-offset-2 hover:underline"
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
