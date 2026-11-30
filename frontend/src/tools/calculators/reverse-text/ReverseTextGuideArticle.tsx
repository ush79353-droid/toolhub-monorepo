import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { REVERSE_TEXT_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function ReverseTextGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Reverse Text Generator?
      </h2>
      <p className={p}>
        A reverse text generator transforms typed or pasted text by flipping
        characters, words, lines, or sentences. Omega’s tool runs locally for
        instant feedback and includes a palindrome checker.
      </p>

      <h2 id="how-works" className={h2}>
        How Does Text Reversal Work?
      </h2>
      <p className={p}>
        The engine segments text into graphemes (when Intl.Segmenter is
        available), then reorders those units or higher-level tokens (words,
        lines, sentences) according to the selected mode.
      </p>

      <h2 id="online" className={h2}>
        How to Reverse Text Online
      </h2>
      <p className={p}>
        Enter text, choose a mode, and copy or download the result. No calculate
        button is required for basic transforms.
      </p>

      <h2 id="word" className={h2}>
        How to Reverse a Word
      </h2>
      <p className={p}>Calculator → rotaluclaC in entire-text mode.</p>

      <h2 id="sentence" className={h2}>
        How to Reverse a Sentence
      </h2>
      <p className={p}>
        Entire mode reverses every grapheme: I love Omega Calculators →
        srotaluclaC agemO evol I.
      </p>

      <h2 id="word-order" className={h2}>
        How to Reverse Word Order
      </h2>
      <p className={p}>
        Words stay intact; only their sequence flips. Learn something new today
        → today new something Learn.
      </p>

      <h2 id="letters" className={h2}>
        How to Reverse Letters Within Words
      </h2>
      <p className={p}>Hello World → olleH dlroW.</p>

      <h2 id="vs-back" className={h2}>
        Reverse Text vs. Backward Text
      </h2>
      <p className={p}>
        These phrases usually mean the same thing: reading the string from end to
        start.
      </p>

      <h2 id="vs-mirror" className={h2}>
        Reverse Text vs. Mirror Text
      </h2>
      <p className={p}>
        Mirroring glyphs is a different visual effect. Our optional mirror mode
        uses a limited Latin map plus order reversal—not full Unicode mirroring.
      </p>

      <h2 id="palindrome" className={h2}>
        What Is a Palindrome?
      </h2>
      <p className={p}>
        A string that matches itself when reversed under agreed rules (often
        ignoring case, spaces, and punctuation).
      </p>

      <h2 id="pal-ex" className={h2}>
        Examples of Palindromes
      </h2>
      <p className={p}>
        madam, racecar, level, radar, civic, and phrases like “Never odd or even”
        or “A man, a plan, a canal: Panama!”
      </p>

      <h2 id="pal-check" className={h2}>
        How to Check Whether a Word Is a Palindrome
      </h2>
      <p className={p}>
        Normalize, then compare grapheme sequence to its reverse. Empty text is
        not treated as a meaningful palindrome.
      </p>

      <h2 id="lines" className={h2}>
        How to Reverse Multiple Lines
      </h2>
      <p className={p}>
        Line-order mode flips line sequence; each-line mode reverses characters
        inside every line independently.
      </p>

      <h2 id="numbers" className={h2}>
        How to Reverse Numbers
      </h2>
      <p className={p}>
        Digits mode reverses contiguous digit runs while leaving surrounding text
        in place.
      </p>

      <h2 id="unicode" className={h2}>
        Unicode and Text Reversal
      </h2>
      <p className={p}>
        Code units, code points, and graphemes differ. Prefer grapheme
        segmentation so combining marks and emoji stay intact.
      </p>

      <h2 id="emoji" className={h2}>
        Why Some Emoji Break During Naive Text Reversal
      </h2>
      <p className={p}>
        Family and flag emoji use ZWJ sequences and modifiers. Splitting UTF-16
        units or even code points can shred them; grapheme clusters keep them
        whole.
      </p>

      <h2 id="rtl" className={h2}>
        How Right-to-Left Text Works
      </h2>
      <p className={p}>
        Logical order in the string may not match visual order in RTL scripts.
        Reversing logical characters can surprise visually—always verify RTL
        output with dir=auto rendering.
      </p>

      <h2 id="uses" className={h2}>
        Common Uses of Reverse Text
      </h2>
      <p className={p}>
        Word games, classroom demos, creative posts, and quick string tests.
      </p>

      <h2 id="games" className={h2}>
        Reverse Text for Word Games
      </h2>
      <p className={p}>
        Flip clues, invent puzzles, or check palindromes for game design.
      </p>

      <h2 id="lang" className={h2}>
        Reverse Text for Language Exercises
      </h2>
      <p className={p}>
        Practice spelling awareness by reconstructing reversed words or
        sentences.
      </p>

      <h2 id="prog" className={h2}>
        Reverse Text for Programming
      </h2>
      <p className={p}>
        Handy when explaining string indexing, Unicode pitfalls, and test
        fixtures.
      </p>

      <h2 id="test" className={h2}>
        Reverse Text for Testing
      </h2>
      <p className={p}>
        Generate awkward inputs for UI truncation, bidirectional text, and
        clipboard flows.
      </p>

      <h2 id="creative" className={h2}>
        Reverse Text for Creative Writing
      </h2>
      <p className={p}>
        Playful titles, codes, and constrained writing games—without claiming
        magical meaning.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Reverse Text Generator
      </h2>
      <p className={p}>
        Type or paste, pick a mode, review stats and palindrome status, then
        copy, download, share, or swap output back into the input.
      </p>

      <h2 id="rt-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...REVERSE_TEXT_FAQS]} />
      </div>
    </article>
  );
}
