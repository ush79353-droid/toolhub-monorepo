import Link from 'next/link';
import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { convertT9ToText, textToT9 } from './calculation';
import { DIGIT_TO_LETTERS, KEYPAD_KEYS } from './mappings';
import { T9_FAQS } from './content';

const calloutClass =
  'mt-4 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-950';
const tipClass =
  'mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950';

const sampleSeq = '4663';
const sampleHits = convertT9ToText(sampleSeq);
const helloDigits = textToT9('HELLO');
const worldDigits = textToT9('WORLD');
const morningPhrase = textToT9('GOOD MORNING');

export function T9ToTextGuideArticle() {
  return (
    <article className="prose-calc space-y-8 text-[15px] leading-relaxed text-accent">
      <section id="intro" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">Introduction</h2>
        <p className="mt-3 text-muted-foreground">
          Before smartphones, most phones had twelve hard keys. Typing meant
          sharing keys among letters—either by tapping repeatedly (multi-tap) or
          by pressing each key once and letting predictive software guess the
          word (T9). This converter turns those numeric sequences into readable
          text and maps ordinary text back to keypad digits, with an interactive
          3×3 pad you can click or tap.
        </p>
        <div className={calloutClass}>
          Quick check: <span className="font-mono">{helloDigits}</span> ↔ HELLO,
          and <span className="font-mono">{sampleSeq}</span> may mean{' '}
          {sampleHits.tokens[0]?.alternatives.join(', ') || sampleHits.output}.
        </div>
      </section>

      <section id="t9-what" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is T9 predictive text? The T9 keyboard
        </h2>
        <p className="mt-3 text-muted-foreground">
          T9 stands for “Text on 9 keys.” Developed in the 1990s by Tegic
          Communications, it let users press each letter’s key only once. A
          linguistic dictionary ranked possible words that matched the digit
          path. That is different from multi-tap texting, where 2, 22, and 222
          mean A, B, and C because you cycle letters on the same key.
        </p>
        <p className="mt-3 text-muted-foreground">
          On a classic ITU-style keypad, keys 2–9 carry letter groups; key 1 is
          usually punctuation or symbols; key 0 often inserts a space. Predictive
          software compares the full digit sequence against known words rather
          than expanding every combinatorial letter set.
        </p>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Classic 3×3 T9 keyboard mapping
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[20rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Key</th>
                <th className="px-3 py-2 font-semibold">Letters</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {KEYPAD_KEYS.map(({ digit, letters }) => (
                <tr key={digit} className="border-b border-border">
                  <td className="px-3 py-2 font-mono font-semibold text-accent">
                    {digit}
                  </td>
                  <td className="px-3 py-2 font-mono tracking-widest">
                    {letters || '— (no letters)'}
                  </td>
                </tr>
              ))}
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-mono font-semibold text-accent">
                  0
                </td>
                <td className="px-3 py-2">Space (word separator)</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 grid max-w-sm grid-cols-3 gap-2" aria-hidden>
          {KEYPAD_KEYS.map(({ digit, letters }) => (
            <div
              key={digit}
              className="flex h-16 flex-col items-center justify-center rounded-xl border border-border bg-muted/20"
            >
              <span className="text-lg font-semibold">{digit}</span>
              <span className="text-[10px] tracking-widest text-muted-foreground">
                {letters || '·'}
              </span>
            </div>
          ))}
          <div className="col-start-2 flex h-16 flex-col items-center justify-center rounded-xl border border-border bg-muted/20">
            <span className="text-lg font-semibold">0</span>
            <span className="text-[10px] text-muted-foreground">SPACE</span>
          </div>
        </div>

        <div className={tipClass}>
          Remember: predictive T9 is not one-to-one substitution. The same digits
          can spell several dictionary words—those collisions are called
          textonyms.
        </div>
      </section>

      <section id="t9-example" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          T9 to text converter example
        </h2>
        <p className="mt-3 text-muted-foreground">
          Enter a digit sequence in T9→text mode (or tap the on-screen keypad).
          Without commas, the engine looks up dictionary matches. With commas,
          each group is decoded as multi-tap presses of one key.
        </p>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Example: {sampleSeq}
        </h3>
        <p className="mt-2 text-muted-foreground">
          Possible interpretations from the local dictionary:
        </p>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-muted-foreground">
          {(sampleHits.tokens[0]?.alternatives.length
            ? sampleHits.tokens[0].alternatives
            : [sampleHits.output]
          ).map((word) => (
            <li key={word} className="font-mono text-accent">
              {word}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-muted-foreground">
          Select the intended word in the alternatives panel when more than one
          match appears. Multi-word phrases use spaces (or the 0 key) between
          sequences—for example Text→T9 turns “GOOD MORNING” into{' '}
          <span className="font-mono text-accent">{morningPhrase}</span>.
        </p>

        <h3 className="mt-6 text-base font-semibold text-accent">
          Letter → number map
        </h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[24rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Letters</th>
                <th className="px-3 py-2 font-semibold">Number</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              {Object.entries(DIGIT_TO_LETTERS).map(([digit, letters]) => (
                <tr key={digit} className="border-b border-border">
                  <td className="px-3 py-2 font-mono tracking-widest">
                    {letters.split('').join(', ')}
                  </td>
                  <td className="px-3 py-2 font-mono font-semibold text-accent">
                    {digit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[24rem] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/40">
                <th className="px-3 py-2 font-semibold">Text</th>
                <th className="px-3 py-2 font-semibold">T9 digits</th>
              </tr>
            </thead>
            <tbody className="text-muted-foreground">
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-mono">HELLO</td>
                <td className="px-3 py-2 font-mono text-accent">{helloDigits}</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-mono">WORLD</td>
                <td className="px-3 py-2 font-mono text-accent">{worldDigits}</td>
              </tr>
              <tr className="border-b border-border">
                <td className="px-3 py-2 font-mono">GOOD MORNING</td>
                <td className="px-3 py-2 font-mono text-accent">
                  {morningPhrase}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className={calloutClass}>
          Exploring other text encodings? Try the{' '}
          <Link
            href="/tools/letters-to-numbers-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Letters to Numbers Converter
          </Link>{' '}
          and{' '}
          <Link
            href="/tools/numbers-to-letters-converter"
            className="font-medium text-primary underline-offset-2 hover:underline"
          >
            Numbers to Letters Converter
          </Link>{' '}
          for A1Z26, ASCII, and related mappings.
        </div>
      </section>

      <section id="t9-textonym" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">
          What is a textonym? Issues with T9 texting method
        </h2>
        <p className="mt-3 text-muted-foreground">
          A <em>textonym</em> (also called a textonym pair or T9 collision) is a
          set of words that share the same numeric keypad sequence. Because keys
          bundle three or four letters, many unrelated English words collide.
          Predictive software picks a default—often the most frequent word in its
          language model—but that guess can disagree with what you meant.
        </p>
        <p className="mt-3 text-muted-foreground">
          Example: <span className="font-mono">{sampleSeq}</span> covers GOOD,
          HOME, GONE, and HOOD in this converter’s dictionary. Without
          surrounding sentence context, no algorithm can know whether you meant
          “good” or “home.” Classic handsets let you press Next / * to cycle
          candidates; here you tap an alternative chip.
        </p>
        <p className="mt-3 text-muted-foreground">
          Limitations to keep in mind: slang, names, and rare spellings may be
          missing; multi-tap and predictive modes are not interchangeable; and
          punctuation handling differs across handset eras. Treat results as a
          helpful decode of keypad math—not as proof of a sender’s intent.
        </p>
        <div className={tipClass}>
          Multi-tap tip: when two letters on the same key sit next to each other
          (like LL in HELLO), separate the press groups with commas—
          <span className="font-mono">44,33,555,555,666</span>—so the decoder
          does not confuse predictive digit runs with repeated taps.
        </div>
      </section>

      <section id="t9-faq" className="scroll-mt-28">
        <h2 className="text-xl font-semibold text-accent">FAQs</h2>
        <div className="mt-4">
          <FAQAccordion items={[...T9_FAQS]} />
        </div>
      </section>
    </article>
  );
}
