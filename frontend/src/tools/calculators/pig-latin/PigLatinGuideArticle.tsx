import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { PIG_LATIN_FAQS } from './content';

const h2 = 'mt-10 scroll-mt-28 text-xl font-semibold text-accent';
const p = 'mt-3 text-sm leading-relaxed text-muted-foreground';
const ul = 'mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground';

export function PigLatinGuideArticle() {
  return (
    <article className="prose-omni max-w-none">
      <h2 id="what-is" className={h2}>
        What Is Pig Latin?
      </h2>
      <p className={p}>
        Pig Latin is a playful English word-transformation game. Speakers move
        sounds around and add a short ending so ordinary words sound coded. It
        is not the Latin language and has no single worldwide authority.
      </p>

      <h2 id="how-works" className={h2}>
        How Does Pig Latin Work?
      </h2>
      <p className={p}>
        Most versions look at whether a word starts with a vowel sound or a
        consonant cluster, then rearrange letters and append a suffix. This
        translator documents one consistent convention and lets you change the
        vowel-word ending.
      </p>

      <h2 id="rules" className={h2}>
        Pig Latin Rules
      </h2>
      <ul className={ul}>
        <li>
          Consonant start: move the leading cluster to the end, then add “ay.”
        </li>
        <li>
          Vowel start: keep the word, then add “way,” “yay,” or “ay.”
        </li>
        <li>
          Initial “y” counts as a consonant; later “y” can act as a vowel
          boundary.
        </li>
      </ul>

      <h2 id="clusters" className={h2}>
        Consonant Clusters
      </h2>
      <p className={p}>
        Words like <em>string</em>, <em>glove</em>, and <em>school</em> move the
        whole opening cluster—not just the first letter—so you get{' '}
        <em>ingstray</em>, <em>oveglay</em>, and <em>oolschay</em>.
      </p>

      <h2 id="vowels" className={h2}>
        Vowel-Starting Words
      </h2>
      <p className={p}>
        Apple, orange, and elephant keep their spelling and take your chosen
        suffix. Different play groups prefer different endings; none is uniquely
        “official.”
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Pig Latin Translator
      </h2>
      <ul className={ul}>
        <li>Type or paste English text in the input box.</li>
        <li>Watch live output appear (or press Translate if live mode is off).</li>
        <li>Adjust vowel suffix, capitalization, and punctuation settings.</li>
        <li>Copy, download, or share the result.</li>
      </ul>

      <h2 id="examples" className={h2}>
        English-to-Pig-Latin Examples
      </h2>
      <div className="mt-3 overflow-x-auto rounded-xl border border-border">
        <table className="w-full min-w-[16rem] text-left text-sm">
          <thead className="bg-muted/40 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">English</th>
              <th className="px-3 py-2 font-medium">Pig Latin</th>
            </tr>
          </thead>
          <tbody className="text-muted-foreground">
            {[
              ['Hello', 'Ellohay'],
              ['Pig', 'Igpay'],
              ['Latin', 'Atinlay'],
              ['Computer', 'Omputercay'],
              ['Banana', 'Ananabay'],
              ['String', 'Ingstray'],
              ['Apple', 'Appleway'],
              ['Orange', 'Orangeway'],
              ['Good morning', 'Oodgay orningmay'],
            ].map(([en, pig]) => (
              <tr key={en} className="border-t border-border">
                <td className="px-3 py-2 text-accent">{en}</td>
                <td className="px-3 py-2">{pig}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="sentences" className={h2}>
        Translating Complete Sentences
      </h2>
      <p className={p}>
        Spacing, line breaks, and most punctuation stay in place when
        preservation is enabled. URLs and email addresses are left untouched so
        they remain usable.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Pig Latin Mistakes
      </h2>
      <ul className={ul}>
        <li>Moving only one letter of a cluster (str → trsay instead of ingstray).</li>
        <li>Mixing vowel suffixes within one conversation.</li>
        <li>Assuming every dialect treats “y” the same way.</li>
      </ul>

      <h2 id="games" className={h2}>
        Pig Latin and Language Games
      </h2>
      <p className={p}>
        Families and classrooms use Pig Latin for wordplay, listening practice,
        and laughter. It is recreation—not a substitute for studying a world
        language.
      </p>

      <h2 id="reverse" className={h2}>
        Can Pig Latin Be Translated Back to English?
      </h2>
      <p className={p}>
        Sometimes, with context. Exact reverse translation is not always unique,
        so this tool focuses on reliable forward conversion rather than claiming
        perfect decoding.
      </p>

      <h2 id="pig-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...PIG_LATIN_FAQS]} />
      </div>
    </article>
  );
}
