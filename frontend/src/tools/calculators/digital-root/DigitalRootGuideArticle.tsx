import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { DISCLAIMER, MODEL_NOTE } from './calculation';
import { DR_FAQS } from './content';

const calloutClass =
  'rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-accent';
const formulaClass =
  'rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3 font-medium tabular-nums text-accent';

export function DigitalRootGuideArticle() {
  return (
    <div className="space-y-10 text-[15px] leading-7 text-accent">
      <section id="dr-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What is a digital root?
        </h2>
        <p className="mt-3">
          A digital root is the single digit left after you keep adding a
          number&apos;s digits. It is not a square root, cube root, or radical —
          only repeated digit sums.
        </p>
        <div className={`mt-4 ${formulaClass}`}>
          5684 → 5+6+8+4 = 23 → 2+3 = 5
          <br />
          Digital root = 5
        </div>
        <p className={`mt-4 ${calloutClass}`}>
          Stop when one digit remains. That digit is the digital root.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">{MODEL_NOTE}</p>
      </section>

      <section id="dr-how" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How does this digital root calculator work?
        </h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5">
          <li>Enter an integer (negatives use |n|; decimals are rejected).</li>
          <li>Add all digits of the absolute value.</li>
          <li>If the sum has more than one digit, add again.</li>
          <li>Continue until a single digit remains.</li>
          <li>Confirm with the mod-9 shortcut.</li>
        </ol>
        <div className={`mt-4 ${formulaClass}`}>
          dr(n) = 1 + ((n − 1) mod 9) · n &gt; 0
          <br />
          dr(0) = 0
        </div>
        <p className="mt-3">
          Digit-sum and the formula match because a number is congruent to the
          sum of its digits modulo 9.
        </p>
      </section>

      <section id="dr-apps" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          What are some applications of digital root?
        </h2>
        <p className="mt-3">
          <strong>1. Number tricks</strong> — many “guess the digit” puzzles
          rely on multiples of 9 leaving digital root 9.
        </p>
        <p className="mt-2">
          <strong>2. Checking arithmetic</strong> — casting out nines can catch
          some addition/multiplication mistakes. Matching roots do not prove an
          answer is correct.
        </p>
        <p className="mt-2">
          <strong>3. Divisibility by 9</strong> — a number is divisible by 9 iff
          its digit sum (or digital root) is divisible by 9.
        </p>
        <div className={`mt-3 ${formulaClass}`}>
          729 → 7+2+9 = 18 → 1+8 = 9 → divisible by 9
        </div>
        <p className="mt-2">
          <strong>4. Fibonacci patterns</strong> — digital roots of Fibonacci
          numbers repeat with period 24.
        </p>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[16rem] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-medium">Fₙ</th>
                <th className="py-2 font-medium">Digital root</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['1', '1'],
                ['1', '1'],
                ['2', '2'],
                ['3', '3'],
                ['5', '5'],
                ['8', '8'],
                ['13', '4'],
                ['21', '3'],
              ].map(([f, d], i) => (
                <tr key={`${f}-${i}`} className="border-b border-border/60">
                  <td className="py-1.5 pr-3 tabular-nums">{f}</td>
                  <td className="py-1.5 tabular-nums">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3">
          <strong>5. Perfect-square filter</strong> — positive squares only
          allow digital roots 1, 4, 7, or 9.
        </p>
      </section>

      <section id="dr-props" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Some properties of digital root
        </h2>
        <p className="mt-3">
          <strong>×9</strong> — a positive multiple of 9 has digital root 9
          (example: 8×9 = 72 → 7+2 = 9).
        </p>
        <p className="mt-2">
          <strong>+9</strong> — adding 9 (or a multiple of 9) does not change
          the digital root: 527 → 5 and 536 → 5.
        </p>
        <p className="mt-2">
          <strong>Squares</strong> — possible positive digital roots: 1, 4, 7,
          9 (e.g. 25 → 7, 36 → 9, 49 → 4, 100 → 1).
        </p>
        <p className="mt-2">
          <strong>Zero</strong> — dr(0) = 0. Positive integers map to 1–9.
        </p>
      </section>

      <section id="dr-manual" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          How to calculate digital root without a calculator?
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          987654 → 9+8+7+6+5+4 = 39 → 3+9 = 12 → 1+2 = 3
        </div>
        <p className="mt-3">
          Or use the shortcut: 1 + ((n − 1) mod 9) for positive n.
        </p>
      </section>

      <section id="dr-formula" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Digital root formula
        </h2>
        <div className={`mt-4 ${formulaClass}`}>
          dr(5684) = 1 + ((5684 − 1) mod 9)
          <br />
          = 1 + (5683 mod 9) = 1 + 4 = 5
        </div>
        <p className="mt-3">
          The shortcut matches digit addition because each power of 10 is
          congruent to 1 modulo 9.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">{DISCLAIMER}</p>
      </section>

      <section id="dr-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold tracking-tight text-accent">
          Frequently asked questions
        </h2>
        <div className="mt-4">
          <FAQAccordion items={[...DR_FAQS]} />
        </div>
      </section>
    </div>
  );
}
