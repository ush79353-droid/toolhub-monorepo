import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { EXAMPLES, ST_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const formulaClass =
  'mt-4 overflow-x-auto rounded-xl border border-border bg-muted/30 px-4 py-3 font-mono text-sm text-accent';

const related = [
  { slug: 'music-interval-calculator', label: 'Music Interval Calculator' },
  { slug: 'music-scale-calculator', label: 'Music Scale Calculator' },
  { slug: 'chord-calculator', label: 'Chord Calculator' },
  { slug: 'note-frequency-calculator', label: 'Note Frequency Calculator' },
  { slug: 'harmonic-series-calculator', label: 'Harmonic Series Calculator' },
] as const;

export function SemitoneGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          The Semitone Calculator measures the musical distance between two
          frequencies in equal-tempered semitones and cents. Musicians,
          producers, composers, singers, and audio engineers use it for tuning,
          pitch correction, comparing references such as A440 vs A432, and
          checking how far a recorded pitch sits from a target.
        </p>
        <p className="mt-3 text-muted-foreground">
          Pitch distance is logarithmic: doubling frequency is one octave, not
          adding a fixed number of hertz. This tool uses that 12-tone equal
          temperament relationship rather than linear frequency subtraction.
        </p>
      </section>

      <section id="st-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to use this semitone calculator
        </h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-muted-foreground">
          <li>Enter the first frequency f₁ in hertz.</li>
          <li>Enter the second frequency f₂ in hertz.</li>
          <li>Read the signed distance in semitones (n).</li>
          <li>Read the matching distance in cents.</li>
          <li>
            Interpret the sign: positive means f₂ is higher; negative means f₂
            is lower; zero means the frequencies match.
          </li>
        </ol>
        <div className={calloutClass}>
          Example: 432 Hz → 440 Hz is about +{EXAMPLES.upLabel} semitones ≈ +
          {EXAMPLES.upCentsLabel} cents. Reversing the inputs flips the sign.
        </div>
      </section>

      <section id="st-semitone" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What is a semitone?</h2>
        <p className="mt-3 text-muted-foreground">
          In Western 12-tone equal temperament a semitone (half step) is the
          smallest standard scale step. Twelve semitones make one octave.
          Adjacent piano keys a half step apart — for example C to C♯ — are one
          semitone; C to D is two; C to E four; C to F five; C to G seven; and C
          to the next C is twelve.
        </p>
        <p className="mt-3 text-muted-foreground">
          Enharmonic spellings such as C♯/D♭, F♯/G♭, and A♯/B♭ name the same
          equal-tempered pitch even though theory may treat them differently in
          notation.
        </p>
      </section>

      <section id="st-cent" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a cent in music?
        </h2>
        <p className="mt-3 text-muted-foreground">
          A cent is one hundredth of an equal-tempered semitone: 100 cents = 1
          semitone, 1200 cents = 1 octave, 50 cents = half a semitone. Cents are
          the everyday unit for fine tuning, vocal correction, and spotting
          small pitch drifts.
        </p>
        <div className={formulaClass}>c = 1200 × log₂(f₂ / f₁)</div>
        <p className="mt-3 text-muted-foreground">
          Here c is cents, f₁ the starting frequency, and f₂ the comparison
          frequency — the same ratio used for semitones, scaled by 1200 instead
          of 12.
        </p>
      </section>

      <section id="st-hz" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to convert Hertz to semitones?
        </h2>
        <div className={formulaClass}>n = 12 × log₂(f₂ / f₁)</div>
        <p className="mt-3 text-muted-foreground">
          Divide the frequencies, take log base 2 of the ratio, then multiply by
          12. For 432 Hz to 440 Hz: log₂(440/432) × 12 ≈ {EXAMPLES.upLabel}{' '}
          semitones ≈ {EXAMPLES.upCentsLabel} cents. Doubling any frequency
          (ratio 2) yields exactly 12 semitones — one octave.
        </p>
      </section>

      <section id="st-cents-conv" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          How to convert semitones to cents?
        </h2>
        <div className={formulaClass}>c = n × 100</div>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          <li>0.5 semitones = 50 cents</li>
          <li>1 semitone = 100 cents</li>
          <li>2 semitones = 200 cents</li>
          <li>7 semitones = 700 cents</li>
          <li>12 semitones = 1200 cents</li>
        </ul>
        <p className="mt-3 text-muted-foreground">
          Within equal temperament this conversion is exact: the calculator’s
          cent field is always 100 times its semitone field.
        </p>
      </section>

      <section id="st-ratios" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Frequency ratios and octaves
        </h2>
        <p className="mt-3 text-muted-foreground">
          Simple ratios appear in just intonation: 2:1 is an octave, 3:2 a just
          fifth, 4:3 a just fourth. Equal temperament approximates those
          intervals so every key shares the same semitone grid. This calculator
          always reports equal-tempered semitone/cent distance from the
          frequency ratio — it does not assume intervals are exact integer
          ratios unless the frequencies happen to form one.
        </p>
      </section>

      <section id="st-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion faqs={[...ST_FAQS]} />
        </div>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-muted-foreground">
          {related.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/tools/${r.slug}`}
                className="font-medium text-primary underline-offset-2 hover:underline"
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
