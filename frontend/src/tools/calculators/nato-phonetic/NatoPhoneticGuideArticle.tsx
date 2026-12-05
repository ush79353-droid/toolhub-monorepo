import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { getNatoAlphabet } from './mappings';
import { NATO_PHONETIC_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function NatoPhoneticGuideArticle() {
  const alphabet = getNatoAlphabet();

  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is the NATO Phonetic Alphabet?
      </h2>
      <p className={p}>
        A standardized list of code words for A–Z used to spell clearly over
        voice channels. Omega Calculators provides an independent translator—not
        an official NATO product.
      </p>

      <h2 id="how-works" className={h2}>
        How Does the NATO Alphabet Work?
      </h2>
      <p className={p}>
        Each letter maps to a distinctive word (Alfa, Bravo, Charlie…). Similar
        sounds like B/D/P are easier to tell apart when spoken as full words.
      </p>

      <h2 id="how-to" className={h2}>
        How to Use the NATO Phonetic Alphabet Translator
      </h2>
      <ul className={ul}>
        <li>Pick Text → NATO or NATO → Text.</li>
        <li>Type or paste your content.</li>
        <li>Adjust digit style, separators, and unknown-token mode if needed.</li>
        <li>Copy, swap, or listen (browser speech, where available).</li>
      </ul>

      <h2 id="examples-fwd" className={h2}>
        English to NATO Translation Examples
      </h2>
      <ul className={ul}>
        <li>HELLO → Hotel Echo Lima Lima Oscar</li>
        <li>SOS → Sierra Oscar Sierra</li>
        <li>ABC 123 → Alfa Bravo Charlie / Wun Too Tree (aviation digits)</li>
      </ul>

      <h2 id="examples-rev" className={h2}>
        NATO to English Translation Examples
      </h2>
      <ul className={ul}>
        <li>Charlie Alfa Tango → CAT</li>
        <li>Hotel Echo Lima Lima Oscar / Whiskey Oscar Romeo Lima Delta → HELLO WORLD</li>
      </ul>

      <h2 id="chart" className={h2}>
        NATO Phonetic Alphabet Chart
      </h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[14rem] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2">Letter</th>
              <th className="px-3 py-2">Code word</th>
            </tr>
          </thead>
          <tbody>
            {alphabet.map((row) => (
              <tr key={row.letter} className="border-t border-border">
                <td className="px-3 py-1.5 font-medium text-accent">
                  {row.letter}
                </td>
                <td className="px-3 py-1.5 text-muted-foreground">{row.word}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="numbers" className={h2}>
        NATO Number Pronunciation
      </h2>
      <p className={p}>
        Digits are separate from the A–Z spelling list. Aviation mode uses common
        ICAO-style transcriptions (Wun, Tree, Niner…). Ordinary mode uses everyday
        English number names. Spoken practice can vary by organization.
      </p>

      <h2 id="vs-ordinary" className={h2}>
        NATO vs. Ordinary Phonetic Spelling
      </h2>
      <p className={p}>
        Casual “A as in Apple” systems differ by person and language. The NATO
        list is a published standard intended for international voice clarity.
      </p>

      <h2 id="uses" className={h2}>
        Common Uses of the NATO Alphabet
      </h2>
      <ul className={ul}>
        <li>Aviation and maritime voice procedures</li>
        <li>Radio and emergency coordination</li>
        <li>Customer support and spelling names over the phone</li>
      </ul>

      <h2 id="tips" className={h2}>
        Tips for Clear Radio Communication
      </h2>
      <ul className={ul}>
        <li>Use the standard words consistently.</li>
        <li>Speak at a steady pace and confirm critical spellings.</li>
        <li>Browser speech here is optional convenience—not training audio.</li>
      </ul>

      <h2 id="nato-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...NATO_PHONETIC_FAQS]} />
      </div>
    </article>
  );
}
