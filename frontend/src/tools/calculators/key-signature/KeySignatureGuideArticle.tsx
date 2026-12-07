import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { CircleOfFifths } from './CircleOfFifths';
import { KeySignatureStaff } from './KeySignatureStaff';
import { KS_FAQS, MAJOR_TABLE, MINOR_TABLE } from './content';
import { FLAT_ORDER, SHARP_ORDER } from './types';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const related = [
  { slug: 'chord-calculator', label: 'Chord Calculator' },
  { slug: 'chord-finder', label: 'Chord Finder' },
  { slug: 'chord-transposer', label: 'Chord Transposer' },
  { slug: 'chord-inversion-calculator', label: 'Chord Inversion Calculator' },
  { slug: 'chord-progression-generator', label: 'Chord Progression Generator' },
  { slug: 'bpm-calculator', label: 'BPM Calculator' },
] as const;

export function KeySignatureGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          A key signature tells performers which pitches are raised or lowered
          throughout a piece. This calculator maps all 15 common-practice major
          and minor spellings, shows accidental order on a treble staff, links
          relative and parallel keys, and highlights the circle of fifths.
        </p>
      </section>

      <section id="ks-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a key signature?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A key signature is the cluster of sharps or flats written immediately
          after the clef. Those accidentals apply to every matching pitch class
          in every octave until cancelled by a natural, a double accidental, or
          a new signature. Key signatures encode the major or natural-minor
          scale in force so composers do not rewrite the same accidental on
          every note.
        </p>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>Sharps raise a pitch by a semitone; flats lower by a semitone.</li>
          <li>
            Signatures sit after the clef and before the time signature.
          </li>
          <li>
            An individual accidental in the music overrides the signature for
            that measure (or until cancelled).
          </li>
        </ul>
        <div className="mt-4 rounded-xl border border-border bg-white p-3">
          <KeySignatureStaff sharps={1} flats={0} label="G major" />
          <p className="mt-2 text-center text-xs text-muted-foreground">
            Example: G major — one sharp (F♯) on the treble staff
          </p>
        </div>
        <div className={calloutClass}>
          Key signatures are not the same as chromatic accidentals. The
          signature defines the default spelling of the key; temporary
          accidentals decorate individual notes.
        </div>
      </section>

      <section id="ks-find" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to find key signatures
        </h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Method 1: Sharps
        </h3>
        <p className="mt-2 text-muted-foreground">
          Memorize the sharp order {SHARP_ORDER.join(', ')}. For a sharp-side
          major key, the major tonic is a semitone above the last sharp. With
          two sharps (F♯, C♯), the last sharp is C♯ → major tonic D. With four
          sharps, the last sharp is D♯ → E major.
        </p>
        <div className={tipClass}>
          <p className="font-medium">Worked sharp examples</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>2 sharps → D major / B minor</li>
            <li>4 sharps → E major / C♯ minor</li>
          </ul>
        </div>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Method 2: Flats
        </h3>
        <p className="mt-2 text-muted-foreground">
          Flat order is {FLAT_ORDER.join(', ')}. For two or more flats, the
          major tonic is the second-to-last flat. Three flats (B♭, E♭, A♭) →
          E♭ major. Five flats → D♭ major. Special cases: no flats → C major;
          one flat (B♭) → F major.
        </p>
        <div className={tipClass}>
          <p className="font-medium">Worked flat examples</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>3 flats → E♭ major / C minor</li>
            <li>5 flats → D♭ major / B♭ minor</li>
          </ul>
        </div>
      </section>

      <section id="ks-circle" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Key signatures and their relationship with the circle of fifths
        </h2>
        <p className="mt-3 text-muted-foreground">
          Move clockwise by a perfect fifth and add one sharp; move
          counterclockwise and add one flat. Relative majors and minors share a
          spoke. The interactive circle below mirrors the calculator: outer ring
          majors, inner ring relative minors.
        </p>
        <div className="mt-4 rounded-xl border border-border bg-white p-3">
          <CircleOfFifths activeId="C" relativeId="Am" />
        </div>
        <div className={calloutClass}>
          Use the calculator’s live circle to highlight any selected key and its
          relative partner, then read neighboring fifths for modulation paths.
        </div>
      </section>

      <section id="ks-major-minor" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Major and minor key signatures
        </h2>
        <p className="mt-3 text-muted-foreground">
          Relative major and minor share one signature. Parallel major and minor
          share a tonic letter but usually differ in accidentals (C major vs C
          minor). Natural minor uses the same signature as its relative major;
          harmonic and melodic minors add temporary accidentals in the score.
        </p>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-3 py-2">Major key</th>
                <th className="px-3 py-2">♯</th>
                <th className="px-3 py-2">♭</th>
                <th className="px-3 py-2">Relative minor</th>
              </tr>
            </thead>
            <tbody>
              {MAJOR_TABLE.map((row) => (
                <tr key={row.key} className="border-t border-border">
                  <td className="px-3 py-2 font-medium">{row.key}</td>
                  <td className="px-3 py-2">{row.sharps}</td>
                  <td className="px-3 py-2">{row.flats}</td>
                  <td className="px-3 py-2">{row.relative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[28rem] text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-3 py-2">Minor key</th>
                <th className="px-3 py-2">♯</th>
                <th className="px-3 py-2">♭</th>
                <th className="px-3 py-2">Relative major</th>
              </tr>
            </thead>
            <tbody>
              {MINOR_TABLE.map((row) => (
                <tr key={row.key} className="border-t border-border">
                  <td className="px-3 py-2 font-medium">{row.key}</td>
                  <td className="px-3 py-2">{row.sharps}</td>
                  <td className="px-3 py-2">{row.flats}</td>
                  <td className="px-3 py-2">{row.relative}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="ks-accidentals" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Sharps and flats explained
        </h2>
        <p className="mt-3 text-muted-foreground">
          A sharp (♯) raises a pitch by one semitone; a flat (♭) lowers by one
          semitone; a natural (♮) cancels a sharp or flat. Enharmonic pitches
          sound the same at standard equal temperament but use different
          spellings (C♯ vs D♭). Double sharps and double flats appear in
          advanced chromatic writing and are outside everyday key signatures.
        </p>
        <div className={tipClass}>
          Signature accidentals always appear in fixed order—never rearrange
          them for convenience.
        </div>
      </section>

      <section id="ks-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Key signature examples
        </h2>
        <ol className="mt-3 list-decimal space-y-3 pl-5 text-muted-foreground">
          <li>
            <strong className="text-accent">C major</strong> — 0 sharps, 0
            flats. Relative minor: A minor.
          </li>
          <li>
            <strong className="text-accent">G major</strong> — 1 sharp: F♯.
            Relative minor: E minor.
          </li>
          <li>
            <strong className="text-accent">D major</strong> — 2 sharps: F♯, C♯.
            Relative minor: B minor.
          </li>
          <li>
            <strong className="text-accent">B♭ major</strong> — 2 flats: B♭, E♭.
            Relative minor: G minor.
          </li>
          <li>
            <strong className="text-accent">E♭ major</strong> — 3 flats: B♭, E♭,
            A♭. Relative minor: C minor.
          </li>
        </ol>
      </section>

      <section id="ks-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use our Key Signature Calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Choose a calculation mode (from key, sharps, flats, relative, parallel, or enharmonic).</li>
          <li>Select a musical key and major or natural minor when required.</li>
          <li>Or enter a sharp/flat count from 0–7.</li>
          <li>Read the signature, accidental list, and staff illustration.</li>
          <li>Review relative, parallel, and enharmonic partners.</li>
          <li>Explore the circle of fifths or click a table row to jump to a key.</li>
          <li>Share, reload, or clear using the action bar.</li>
        </ol>
      </section>

      <section id="ks-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...KS_FAQS]} />
        </div>
      </section>

      <section id="ks-related" className="scroll-mt-28">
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
