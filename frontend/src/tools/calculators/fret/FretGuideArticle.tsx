import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { formatLength } from './calculation';
import { FRET_FAQS, WORKED } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

function FretboardGeometrySvg() {
  return (
    <svg
      viewBox="0 0 640 180"
      className="mt-4 h-auto w-full max-w-xl"
      role="img"
      aria-label="Diagram of nut, frets, bridge, scale length, and remaining string length"
    >
      <rect x="20" y="50" width="600" height="36" rx="4" fill="#e8eef0" stroke="#163c43" />
      <line x1="40" y1="40" x2="40" y2="96" stroke="#163c43" strokeWidth="3" />
      <text x="40" y="30" textAnchor="middle" fontSize="12" fill="#163c43">
        Nut
      </text>
      {[1, 2, 3].map((n, i) => {
        const x = 40 + (i + 1) * 48;
        return (
          <g key={n}>
            <line x1={x} y1="48" x2={x} y2="88" stroke="#2a6f7a" strokeWidth="2" />
            <text x={x} y="110" textAnchor="middle" fontSize="11" fill="#163c43">
              {n}
            </text>
          </g>
        );
      })}
      <line x1="340" y1="48" x2="340" y2="88" stroke="#0b6bcb" strokeWidth="2" />
      <text x="340" y="110" textAnchor="middle" fontSize="11" fill="#0b6bcb">
        12
      </text>
      <line x1="600" y1="40" x2="600" y2="96" stroke="#163c43" strokeWidth="3" />
      <text x="600" y="30" textAnchor="middle" fontSize="12" fill="#163c43">
        Bridge
      </text>
      <line x1="40" y1="130" x2="600" y2="130" stroke="#163c43" strokeWidth="1.5" markerEnd="url(#arrow)" />
      <text x="320" y="148" textAnchor="middle" fontSize="12" fill="#163c43">
        Scale length L (nut → bridge)
      </text>
      <line x1="40" y1="160" x2="340" y2="160" stroke="#0b6bcb" strokeWidth="1.5" />
      <text x="190" y="175" textAnchor="middle" fontSize="11" fill="#0b6bcb">
        Dn (nut → fret)
      </text>
      <line x1="340" y1="70" x2="600" y2="70" stroke="#b45309" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="470" y="64" textAnchor="middle" fontSize="11" fill="#b45309">
        Rn remaining
      </text>
    </svg>
  );
}

function FrettingIllustrationSvg() {
  return (
    <svg
      viewBox="0 0 320 160"
      className="mt-4 h-auto w-full max-w-sm"
      role="img"
      aria-label="Illustration of a finger fretting a string against a fret wire"
    >
      <rect x="20" y="70" width="280" height="28" rx="3" fill="#d7e2e5" stroke="#163c43" />
      {[60, 110, 155, 195, 230].map((x) => (
        <line key={x} x1={x} y1="68" x2={x} y2="100" stroke="#2a6f7a" strokeWidth="2" />
      ))}
      <line x1="30" y1="84" x2="290" y2="84" stroke="#163c43" strokeWidth="1.5" />
      <ellipse cx="155" cy="55" rx="18" ry="22" fill="#f5c6a5" stroke="#163c43" />
      <text x="160" y="130" textAnchor="middle" fontSize="12" fill="#163c43">
        Finger presses string to fret
      </text>
    </svg>
  );
}

export function FretGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Guitar frets mark where to shorten a string so each step rises one
          equal-tempered semitone. This calculator places every fret from a
          measured scale length using the classic equal-temperament formula
          used by luthiers and fretboard CAD tools.
        </p>
      </section>

      <section id="fret-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">What are frets?</h2>
        <p className="mt-3 text-muted-foreground">
          Frets are thin metal bars set into the fingerboard. When you press a
          string behind a fret, the vibrating portion runs from that fret to the
          bridge—not from your finger. The nut is the zero fret contact at the
          headstock end; the bridge anchors the other end. Scale length is the
          designed vibrating length between those contact points.
        </p>
        <FrettingIllustrationSvg />
        <div className={calloutClass}>
          Shortening the vibrating string raises pitch. Equal temperament
          spaces frets so each step multiplies frequency by 2^(1/12).
        </div>
      </section>

      <section id="fret-concepts" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Concepts we need</h2>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Scale length
        </h3>
        <p className="mt-2 text-muted-foreground">
          Scale length L is the distance from the nut’s string contact to the
          bridge’s string contact along the string path. Every fret position is
          a fraction of L.
        </p>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Equal temperament
        </h3>
        <p className="mt-2 text-muted-foreground">
          An octave splits into 12 equal semitone ratios:
        </p>
        <div className={tipClass}>
          <p className="font-mono text-sm">r = 2^(1/12)</p>
        </div>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Remaining string length
        </h3>
        <p className="mt-2 text-muted-foreground">
          After fret n, the vibrating length is L_n = L / 2^(n/12). Distance
          from the nut is D_n = L − L_n. Do not confuse D_n with the gap between
          frets; that spacing is S_n = D_n − D_(n−1).
        </p>
      </section>

      <section id="fret-derive" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Deriving the fret placement formula
        </h2>
        <p className="mt-3 text-muted-foreground">
          For fixed tension and linear density, frequency is inversely
          proportional to vibrating length:
        </p>
        <div className={tipClass}>
          <p className="font-mono text-sm">f ∝ 1 / L</p>
        </div>
        <p className="mt-3 text-muted-foreground">
          An equal-tempered rise of n semitones means:
        </p>
        <div className={tipClass}>
          <p className="font-mono text-sm">f_n / f_0 = 2^(n/12)</p>
          <p className="mt-2 font-mono text-sm">L_n / L_0 = 2^(−n/12)</p>
          <p className="mt-2 font-mono text-sm">L_n = L / 2^(n/12)</p>
          <p className="mt-2 font-mono text-sm">D_n = L − L_n</p>
          <p className="mt-2 font-mono text-sm font-semibold">
            D_n = L · (1 − 2^(−n/12))
          </p>
        </div>
        <p className="mt-3 text-muted-foreground">
          Each successive remaining length is multiplied by 2^(−1/12) ≈ 0.94387,
          so frets crowd toward the bridge.
        </p>
      </section>

      <section id="fret-examples" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Worked examples</h2>
        <p className="mt-3 text-muted-foreground">
          Scale length L = {WORKED.scale} inches.
        </p>
        <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
          <li>
            1st fret: D₁ = 25.5 · (1 − 2^(−1/12)) ≈ {WORKED.d1Label}
          </li>
          <li>
            2nd fret: ≈ {formatLength(WORKED.d2, 'in')}
          </li>
          <li>
            5th fret: ≈ {formatLength(WORKED.d5, 'in')}
          </li>
          <li>
            12th fret:{' '}
            <span className="font-mono text-sm">
              D₁₂ = 25.5 · (1 − 2^(−1)) = 25.5 · 0.5 = {WORKED.d12Label}
            </span>
          </li>
          <li>
            24th fret: ≈ {WORKED.d24Label} (two octaves of remaining length =
            L/4, so D₂₄ = 3L/4)
          </li>
        </ul>
        <h3 className="mt-4 text-base font-semibold text-accent">
          Guitar fretboard diagram
        </h3>
        <FretboardGeometrySvg />
        <p className="mt-2 text-xs text-muted-foreground">
          Labels show scale length L, nut-to-fret distance D_n, and remaining
          vibrating length R_n. Frets 1–3 and 12 are marked for orientation.
        </p>
      </section>

      <section id="related" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          Related calculators
        </h2>
        <div className="mt-3 flex flex-wrap gap-x-1 gap-y-2 text-sm text-muted-foreground">
          <Link
            href="/tools/bpm-calculator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            BPM Calculator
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
            href="/tools/chord-transposer"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Transposer
          </Link>
          {' · '}
          <Link
            href="/tools/chord-progression-generator"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Chord Progression Generator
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
        </div>
      </section>

      <section id="fret-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...FRET_FAQS]} />
        </div>
      </section>
    </article>
  );
}
