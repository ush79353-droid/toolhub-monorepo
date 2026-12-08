import { FAQAccordion } from '@/components/shared/FAQAccordion';
import {
  MORSE_LETTER_MAP,
  MORSE_NUMBER_MAP,
  MORSE_PUNCTUATION_MAP,
} from './mappings';
import { MORSE_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';
const callout =
  'mt-3 rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-accent';
const example =
  'mt-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 font-mono text-sm text-accent';

export function MorseCodeGuideArticle() {
  const letters = Object.entries(MORSE_LETTER_MAP);
  const numbers = Object.entries(MORSE_NUMBER_MAP);
  const punct = Object.entries(MORSE_PUNCTUATION_MAP);

  return (
    <article className="prose-omni max-w-none">
      <h2 id="morse-what" className={h2}>
        What is Morse code?
      </h2>
      <p className={p}>
        Morse code encodes letters, digits, and punctuation as short and long
        signals—dots and dashes. Samuel Morse and colleagues developed early
        telegraph codes in the 1830s–40s; today International Morse Code is the
        common Latin-alphabet standard.
      </p>
      <p className={p}>
        A <strong>dot</strong> is one timing unit; a <strong>dash</strong> is
        three. Letters are separated by a three-unit gap; words by a seven-unit
        gap. Classic examples: E = <code>.</code>, T = <code>-</code>, S ={' '}
        <code>...</code>, O = <code>---</code>, and SOS ={' '}
        <code>... --- ...</code>.
      </p>
      <p className={p}>
        Telegraph and radio operators once keyed these signals by hand. The same
        alphabet still appears in training, hobby radio, and emergency signalling.
        This page translates both directions and can play Morse as audio tones.
      </p>
      <div className={callout}>
        This translator can convert messages into Morse, decode Morse into
        English, map letters and numbers, convert supported punctuation, play
        Morse audio, and copy results—without an account.
      </div>

      <h2 id="morse-send" className={h2}>
        Morse code translation: how to send a message the old way
      </h2>
      <p className={p}>
        Operators sent short and long electrical pulses over telegraph wires,
        later as on-off keyed radio tones. Receivers listened for timing: dots,
        dashes, letter gaps, and word gaps, then wrote the decoded letters.
      </p>
      <p className={p}>
        Each letter is sent as its own sequence. For HELLO:
      </p>
      <div className={example}>
        H .... &nbsp; E . &nbsp; L .-.. &nbsp; L .-.. &nbsp; O ---
        <br />
        Combined: .... . .-.. .-.. ---
      </div>

      <h2 id="morse-table" className={h2}>
        Morse code decoded from dots and dashes to letters and numbers
      </h2>
      <p className={p}>
        International Morse mappings used by this tool:
      </p>
      <MorseTable
        caption="Letters A–Z"
        headers={['Letter', 'Morse Code']}
        rows={letters}
        highlight={new Set(['E', 'T', 'S', 'O'])}
      />
      <MorseTable
        caption="Numbers 0–9"
        headers={['Number', 'Morse Code']}
        rows={numbers}
      />
      <MorseTable
        caption="Supported punctuation"
        headers={['Symbol', 'Morse Code']}
        rows={punct}
      />

      <h2 id="morse-how-to" className={h2}>
        How to use Morse code translator
      </h2>
      <p className={p}>
        <strong>English → Morse:</strong> select the mode, type your message, read
        the live Morse output, copy it, and press Play to hear tones.
      </p>
      <p className={p}>
        <strong>Morse → English:</strong> select the mode, enter dots and dashes
        with spaces between letters and <code>/</code> between words, then copy
        the decoded text.
      </p>
      <div className={example}>
        English: HELLO WORLD
        <br />
        Morse: .... . .-.. .-.. --- / .-- --- .-. .-.. -..
      </div>

      <h2 id="morse-examples" className={h2}>
        Translate Morse code to English: examples of famous messages
      </h2>
      <ul className={ul}>
        <li>
          <strong>SOS</strong> — <code>... --- ...</code> → SOS
        </li>
        <li>
          <strong>HELLO</strong> — <code>.... . .-.. .-.. ---</code> → HELLO
        </li>
        <li>
          <strong>WORLD</strong> — <code>.-- --- .-. .-.. -..</code> → WORLD
        </li>
        <li>
          <strong>I LOVE YOU</strong> —{' '}
          <code>.. / .-.. --- ...- . / -.-- --- ..-</code> → I LOVE YOU
        </li>
      </ul>
      <p className={p}>
        Spaces mark letter boundaries; slashes mark word boundaries. Unknown
        sequences are rejected instead of guessed.
      </p>

      <h2 id="morse-faq" className={h2}>
        FAQs
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...MORSE_FAQS]} />
      </div>
    </article>
  );
}

function MorseTable({
  caption,
  headers,
  rows,
  highlight,
}: {
  caption: string;
  headers: [string, string];
  rows: readonly [string, string][];
  highlight?: ReadonlySet<string>;
}) {
  return (
    <div className="mt-4">
      <p className="text-sm font-semibold text-accent">{caption}</p>
      <div className="mt-2 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[14rem] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2">{headers[0]}</th>
              <th className="px-3 py-2">{headers[1]}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([symbol, code], i) => {
              const marked = highlight?.has(symbol);
              return (
                <tr
                  key={`${caption}-${symbol}`}
                  className={`border-t border-border ${
                    marked
                      ? 'bg-amber-50'
                      : i % 2 === 1
                        ? 'bg-muted/20'
                        : 'bg-white'
                  }`}
                >
                  <td className="px-3 py-1.5 font-medium text-accent">
                    {symbol}
                  </td>
                  <td className="px-3 py-1.5 font-mono text-muted-foreground">
                    {code}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
