import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { ScalePiano } from './ScalePiano';
import { MAJOR_DEGREE_TABLE, MS_FAQS, SCALE_LIST } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'music-interval-calculator', label: 'Music Interval Calculator' },
  { slug: 'chord-calculator', label: 'Chord Calculator' },
  { slug: 'chord-finder', label: 'Chord Finder' },
  { slug: 'chord-inversion-calculator', label: 'Chord Inversion Calculator' },
  { slug: 'chord-progression-generator', label: 'Chord Progression Generator' },
  { slug: 'chord-transposer', label: 'Chord Transposer' },
  { slug: 'key-signature-calculator', label: 'Key Signature Calculator' },
  { slug: 'music-duration-calculator', label: 'Music Duration Calculator' },
  { slug: 'bpm-calculator', label: 'BPM Calculator' },
] as const;

export function MusicScaleGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          A musical scale organizes pitches around a tonic using a fixed interval
          pattern. This calculator builds spelled scale notes from a root and
          scale type, shows formulas and degrees, and highlights the pitch
          classes on a piano keyboard.
        </p>
      </section>

      <section id="ms-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a musical scale?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A scale is an ordered set of notes measured in whole steps (two
          semitones) and half steps (one semitone) from a root. Scale degrees
          number those positions; the tonic is degree 1. Ascending and
          descending forms may differ (notably classical melodic minor). Scales
          feed melodies, improvisation, and chord construction.
        </p>
        <div className={calloutClass}>
          Interval pattern + root spelling together define the scale — pitch
          classes alone are not enough for correct note names.
        </div>
      </section>

      <section id="ms-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the Music Scale Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the root note (including enharmonic pairs).</li>
          <li>Choose the scale type (major, mode, pentatonic, blues, …).</li>
          <li>Pick ascending or descending when offered.</li>
          <li>Set display to Everything, notes, intervals, or formula.</li>
          <li>Read the generated notes, formula, and piano highlights.</li>
        </ol>
        <div className={tipClass}>
          Example: C Major → C – D – E – F – G – A – B with W–W–H–W–W–W–H.
        </div>
      </section>

      <section id="ms-major" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Notes in a major scale
        </h2>
        <p className="mt-3 text-muted-foreground">
          C major uses seven degrees. Formula: W – W – H – W – W – W – H.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[20rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-3 py-2">Degree</th>
                <th className="px-3 py-2">Note</th>
                <th className="px-3 py-2">Function</th>
              </tr>
            </thead>
            <tbody>
              {MAJOR_DEGREE_TABLE.map((row) => (
                <tr key={row.degree} className="border-t border-border">
                  <td className="px-3 py-2 font-medium">{row.degree}</td>
                  <td className="px-3 py-2">{row.note}</td>
                  <td className="px-3 py-2">{row.fn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4">
          <ScalePiano pitchClasses={[0, 2, 4, 5, 7, 9, 11]} rootPc={0} />
        </div>
      </section>

      <section id="ms-find" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to find notes in a scale
        </h2>
        <p className="mt-3 text-muted-foreground">
          <strong className="text-accent">Interval method:</strong> start on the
          root and stack the scale’s semitone steps.
        </p>
        <p className="mt-2 text-muted-foreground">
          <strong className="text-accent">Letter method:</strong> take consecutive
          letter names from the tonic, then add sharps or flats so each degree
          matches the required pitch class. Spelling keeps theory readable (F♯
          major vs G♭ major).
        </p>
      </section>

      <section id="ms-list" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          The list of music scales
        </h2>
        <p className="mt-3 text-muted-foreground">
          Scales implemented and tested in this calculator:
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[24rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-3 py-2">No.</th>
                <th className="px-3 py-2">Scale</th>
                <th className="px-3 py-2">Family</th>
              </tr>
            </thead>
            <tbody>
              {SCALE_LIST.map((row) => (
                <tr key={row.name} className="border-t border-border">
                  <td className="px-3 py-2">{row.no}</td>
                  <td className="px-3 py-2 font-medium">{row.name}</td>
                  <td className="px-3 py-2">{row.family}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ms-extra" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Additional music theory explanations
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            Major vs minor centers on the third (and related sixth/seventh
            alterations).
          </li>
          <li>
            Modes are rotations of the diatonic pattern starting on different
            degrees of a parent major scale.
          </li>
          <li>
            Pentatonic scales omit two degrees of the heptatonic frame; blues
            scales reintroduce a chromatic passing tone.
          </li>
          <li>
            Chromatic and whole-tone scales are symmetric; spelling follows
            sharp/flat preference from the root.
          </li>
          <li>
            Chords are often built by stacking scale degrees (tertian harmony).
          </li>
        </ul>
      </section>

      <section id="ms-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...MS_FAQS]} />
        </div>
      </section>

      <section id="ms-related" className="scroll-mt-28">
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
