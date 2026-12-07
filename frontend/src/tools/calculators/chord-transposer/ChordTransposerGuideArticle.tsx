import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { calculateTranspose } from './calculation';
import { CT_FAQS, cMajUp2 } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const cMajDown2 = calculateTranspose({
  root: 'C',
  chordType: 'maj',
  method: 'interval',
  intervalSemitones: 2,
  destinationRoot: 'Bb',
  direction: 'down',
});

const cMajUpP5 = calculateTranspose({
  root: 'C',
  chordType: 'maj',
  method: 'interval',
  intervalSemitones: 7,
  destinationRoot: 'G',
  direction: 'up',
});

export function ChordTransposerGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Chord transposition moves an entire harmony to a new pitch level
          without changing its quality. Whether you need a song in a singer’s
          range or a chart in a guitar-friendly key, this calculator shifts every
          chord tone by the same musical interval and respells the result.
        </p>
      </section>

      <section id="ct-how-use" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use the chord transposer
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Select the root note of the chord you already have.</li>
          <li>Select the chord form (major, minor, seventh, and so on).</li>
          <li>
            Choose a transposition method: a named interval in semitones, or a
            destination key that defines that distance from the root.
          </li>
          <li>Select the interval or destination pitch.</li>
          <li>Choose whether to transpose up or down.</li>
          <li>Review the transposed chord name and notes.</li>
        </ol>
        <p className="mt-3 text-muted-foreground">
          Interval mode is best when you already know “up a perfect fifth.” Key
          mode measures the ascending semitone distance from your chord root to
          a chosen pitch, then applies that distance up or down.
        </p>
        <div className={tipClass}>
          All notes in the original chord move by the same musical interval.
          Quality never flips from major to minor just because the pitch
          changed.
        </div>
      </section>

      <section id="ct-how-transpose" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to transpose chords
        </h2>
        <p className="mt-3 text-muted-foreground">
          Transposition means adding or subtracting a fixed number of semitones
          from every pitch class in the chord. The chromatic octave has twelve
          steps; arithmetic wraps with modulo 12:
        </p>
        <div className={calloutClass}>
          <p className="font-mono text-sm">
            N<sub>new</sub> = (N<sub>original</sub> ± S) mod 12
          </p>
          <p className="mt-2 text-sm">
            N is a note’s chromatic index (C = 0 … B = 11). S is the interval in
            semitones. Use + for up and − for down.
          </p>
        </div>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Worked example
        </h3>
        <p className="mt-2 text-muted-foreground">
          Original: C Major = C – E – G. Transpose up by 2 semitones (major
          second). Each tone rises two steps:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>C → D</li>
          <li>E → F♯</li>
          <li>G → A</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Result: {cMajUp2.transposedChordName} = {cMajUp2.transposedJoined}.
          The chord is still a major triad (0, 4, 7) because only the root
          moved—the formula stayed the same.
        </p>
        <p className="mt-3 text-muted-foreground">
          Down two semitones from C Major yields {cMajDown2.transposedChordName}{' '}
          ({cMajDown2.transposedJoined}). Up a perfect fifth lands on{' '}
          {cMajUpP5.transposedChordName} ({cMajUpP5.transposedJoined}).
        </p>
      </section>

      <section id="ct-enharmonics" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          A note on enharmonics and scales
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enharmonic notes share a pitch class but differ in spelling: C♯ and D♭
          are the same piano key. Readable charts pick the spelling that matches
          the key signature or the direction of the move—descending motion often
          favors flats (C down two → B♭, not A♯).
        </p>
        <p className="mt-3 text-muted-foreground">
          Chord names change with the new root (Cmaj → Dmaj), but quality must
          stay put. If you transpose a song from E♭ major to B♭ major, every
          chord—including sevenths and extensions—shifts by that same perfect
          fifth. Theoretical spelling can get intricate in remote keys; this
          tool prefers clear single-accidental enharmonics when double
          accidentals would obscure the chart.
        </p>
        <div className={calloutClass}>
          Tip: after a large transposition, compare the new root against the
          destination key signature. If the song is now in B♭, prefer B♭/E♭/A♭
          spellings over A♯/D♯/G♯ for diatonic chords.
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <div className="mt-3 flex flex-wrap gap-x-1 gap-y-2 text-sm text-muted-foreground">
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
            href="/tools/chord-inversion-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Inversion Calculator
          </Link>
          {' · '}
          <Link
            href="/tools/chord-progression-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Progression Generator
          </Link>
        </div>
      </section>

      <section id="ct-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...CT_FAQS]} />
        </div>
      </section>
    </article>
  );
}
