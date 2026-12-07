import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  EXTENDED_TABLE,
  FINDER_FAQS,
  INTERVAL_TABLE,
  SEVENTH_TABLE,
  TRIAD_TABLE,
} from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

export function ChordFinderGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Sometimes you know the notes under your fingers—or in a chart—but not
          the chord symbol. Chord Finder works backwards from those pitches:
          normalize them to pitch classes, test candidate roots, and match
          known chord formulas, including inversions.
        </p>
        <div className={calloutClass}>
          Default example C–E–G identifies as C Major (root position). E–G–C is
          the same chord in first inversion.
        </div>
      </section>

      <section id="cf-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I use the chord finder?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the notes you already know (order does not matter for matching).</li>
          <li>Pick each pitch from the dropdowns—sharps and flats are both listed.</li>
          <li>Add a fourth or fifth note when you hear extensions.</li>
          <li>Optionally check “Know a root note” to prioritize that root.</li>
          <li>Read the ranked results: primary match plus alternatives.</li>
        </ol>
        <div className={tipClass}>
          More chord tones usually narrow the quality (triad → seventh →
          ninth). Empty optional slots are ignored.
        </div>
      </section>

      <section id="cf-identify" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What chord am I playing? How do I identify chords?
        </h2>
        <p className="mt-3 text-muted-foreground">
          Chords are interval stacks above a root. A major triad uses a major
          third and perfect fifth; a minor triad lowers the third. Diminished
          and augmented chords alter the fifth. Sevenths and extensions add
          more stacked thirds (or their enharmonic equivalents).
        </p>
        <p className="mt-3 text-muted-foreground">
          Inversions rearrange which chord tone is lowest without changing the
          pitch-class set—so E–G–C still spells C major.
        </p>

        <h3 className="mt-5 text-base font-semibold text-accent">
          Basic triads
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Chord</th>
                <th className="px-3 py-2 font-semibold">Quality</th>
                <th className="px-3 py-2 font-semibold">Formula</th>
                <th className="px-3 py-2 font-semibold">Example</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {TRIAD_TABLE.map((row) => (
                <tr key={row.chord} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">{row.chord}</td>
                  <td className="px-3 py-2">{row.quality}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.formula}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-base font-semibold text-accent">
          Seventh chords
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Chord</th>
                <th className="px-3 py-2 font-semibold">Quality</th>
                <th className="px-3 py-2 font-semibold">Formula</th>
                <th className="px-3 py-2 font-semibold">Example</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {SEVENTH_TABLE.map((row) => (
                <tr key={row.chord} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">{row.chord}</td>
                  <td className="px-3 py-2">{row.quality}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.formula}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-base font-semibold text-accent">
          Extended chords
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Chord</th>
                <th className="px-3 py-2 font-semibold">Formula</th>
                <th className="px-3 py-2 font-semibold">Example (C)</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {EXTENDED_TABLE.map((row) => (
                <tr key={row.chord} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">{row.chord}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.formula}</td>
                  <td className="px-3 py-2 font-mono text-xs">{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-base font-semibold text-accent">
          Interval reference
        </h3>
        <div className="mt-3 overflow-x-auto rounded-xl border border-border">
          <table className="min-w-full text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Interval</th>
                <th className="px-3 py-2 font-semibold">Semitones</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {INTERVAL_TABLE.map((row) => (
                <tr key={row.name} className="border-b border-border">
                  <td className="px-3 py-2 text-accent">{row.name}</td>
                  <td className="px-3 py-2 font-mono text-xs">
                    {row.semitones}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-base font-semibold text-accent">
          Suspended chords
        </h3>
        <p className="mt-2 text-muted-foreground">
          Sus2 (1, 2, 5) and sus4 (1, 4, 5) replace the third with a second or
          fourth, creating an open sound that often resolves to a major or
          minor triad.
        </p>
      </section>

      <section id="cf-song" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How do I find chords for a song?
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Listen for the bass—it often hints at the root or inversion.</li>
          <li>Pick out individual chord tones on an instrument or score.</li>
          <li>Decide major vs minor from the third when present.</li>
          <li>Check for sevenths and colorful extensions.</li>
          <li>Compare plausible names, then confirm with this finder.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Different instruments may voice the same chord differently. This tool
          does not analyze audio—it identifies chords from the notes you enter.
        </p>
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

      <section id="cf-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...FINDER_FAQS]} />
        </div>
      </section>
    </article>
  );
}
