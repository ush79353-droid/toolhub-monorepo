import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PianoKeyboard } from './PianoKeyboard';
import { FROM_C_EXAMPLES, INTERVAL_CHART, MI_FAQS } from './content';
import { pitchNumber } from './calculation';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'chord-calculator', label: 'Chord Calculator' },
  { slug: 'chord-finder', label: 'Chord Finder' },
  { slug: 'chord-inversion-calculator', label: 'Chord Inversion Calculator' },
  { slug: 'chord-progression-generator', label: 'Chord Progression Generator' },
  { slug: 'chord-transposer', label: 'Chord Transposer' },
  { slug: 'music-duration-calculator', label: 'Music Duration Calculator' },
  { slug: 'key-signature-calculator', label: 'Key Signature Calculator' },
  { slug: 'bpm-calculator', label: 'BPM Calculator' },
] as const;

export function MusicIntervalGuideArticle() {
  const c4 = pitchNumber('C', 4);
  const c5 = pitchNumber('C', 5);
  const g4 = pitchNumber('G', 4);

  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Musical intervals describe how two pitches relate. This calculator
          combines letter-name distance with semitone distance so enharmonic
          spellings (C♯ vs D♭) receive the correct quality names, then highlights
          both notes on a piano keyboard.
        </p>
      </section>

      <section id="mi-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is an interval in music?
        </h2>
        <p className="mt-3 text-muted-foreground">
          An interval is the distance between two pitches. Melodic intervals are
          heard in succession; harmonic intervals sound together. Ascending
          intervals move up; descending intervals move down. Theorists measure
          both diatonic distance (letter steps) and chromatic distance
          (semitones) to name the quality.
        </p>
        <div className={calloutClass}>
          Intervals are the building blocks of melodies, chords, and voice
          leading.
        </div>
      </section>

      <section id="mi-octave" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is an octave?</h2>
        <p className="mt-3 text-muted-foreground">
          An octave joins two notes of the same letter name twelve semitones
          apart (C4 to C5). In equal temperament the higher note vibrates at
          twice the frequency. Musicians treat pitches an octave apart as
          closely related even though they are not identical.
        </p>
        <div className="mt-4">
          <PianoKeyboard
            firstPitch={c4}
            secondPitch={c5}
            startOctave={3}
            octaveCount={3}
          />
        </div>
      </section>

      <section id="mi-accidentals" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Accidentals in music
        </h2>
        <p className="mt-3 text-muted-foreground">
          Naturals are the white-key letter names. Sharps raise a pitch by one
          semitone; flats lower by one. Double sharps and double flats appear in
          chromatic spelling. Enharmonic notes such as C♯/D♭, D♯/E♭, F♯/G♭,
          G♯/A♭, and A♯/B♭ share a pitch class in equal temperament but keep
          distinct theoretical identities.
        </p>
        <div className={tipClass}>
          Spelling changes interval names even when the sounding pitch does not.
        </div>
      </section>

      <section id="mi-chart" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Musical intervals chart
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-3 py-2">Interval</th>
                <th className="px-3 py-2">Semitones</th>
                <th className="px-3 py-2">Example</th>
              </tr>
            </thead>
            <tbody>
              {INTERVAL_CHART.map((row) => (
                <tr key={row.name} className="border-t border-border">
                  <td className="px-3 py-2 font-medium">{row.name}</td>
                  <td className="px-3 py-2">{row.semitones}</td>
                  <td className="px-3 py-2">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-muted-foreground">
          Perfect-class intervals: unison, fourth, fifth, octave.
          Major/minor-class: second, third, sixth, seventh.
        </p>
      </section>

      <section id="mi-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the Music Interval Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the first note and octave.</li>
          <li>Select the second note and octave.</li>
          <li>Choose ascending or descending.</li>
          <li>Click Calculate interval (results also update as you edit).</li>
          <li>Read the interval name, quality, and semitone distance.</li>
          <li>Inspect the highlighted piano keys.</li>
        </ol>
        <div className={calloutClass}>
          Example: C4 → G4 is a perfect fifth (7 semitones).
        </div>
        <div className="mt-4">
          <PianoKeyboard
            firstPitch={c4}
            secondPitch={g4}
            startOctave={3}
            octaveCount={2}
          />
        </div>
      </section>

      <section id="mi-pitches" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Determining an interval between two pitches
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Diatonic approach:</strong> count
          letter names including both ends (C–D–E–F–G = fifth).
        </p>
        <p className="mt-2 text-muted-foreground">
          <strong className="text-accent">Chromatic approach:</strong> count
          semitones between the sounding pitches. Quality compares that count
          with the major/perfect prototype for the diatonic number.
        </p>
      </section>

      <section id="mi-notes" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Determining an interval between two notes
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Identify each note’s letter and accidental.</li>
          <li>Find the diatonic interval number from the letters and octaves.</li>
          <li>Measure semitones between the absolute pitches.</li>
          <li>Compare with the prototype to assign quality.</li>
          <li>State ascending or descending direction.</li>
        </ol>
      </section>

      <section id="mi-from-c" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to get from C — examples
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-3 py-2">From C4 to…</th>
                <th className="px-3 py-2">Interval</th>
                <th className="px-3 py-2">Semitones</th>
              </tr>
            </thead>
            <tbody>
              {FROM_C_EXAMPLES.map((row) => (
                <tr key={`${row.target}-${row.name}`} className="border-t border-border">
                  <td className="px-3 py-2 font-medium">{row.target}</td>
                  <td className="px-3 py-2">{row.name}</td>
                  <td className="px-3 py-2">{row.semitones}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="mi-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MI_FAQS]} />
        </div>
      </section>

      <section id="mi-related" className="scroll-mt-28">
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
