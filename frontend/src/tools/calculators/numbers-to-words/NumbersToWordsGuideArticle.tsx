import { FAQAccordion } from '@/components/shared/FAQAccordion';
import { NUMBERS_TO_WORDS_FAQS } from './content';

const h2 = 'mt-8 text-lg font-bold tracking-tight text-accent sm:text-xl';
const p = 'mt-3 text-sm leading-relaxed text-foreground/90 sm:text-base';

export function NumbersToWordsGuideArticle() {
  return (
    <article className="prose prose-slate max-w-none rounded-2xl border border-border bg-white px-5 py-6 sm:px-8 sm:py-8">
      <h2
        id="what-is"
        className="text-xl font-bold tracking-tight text-accent sm:text-2xl"
      >
        What Is a Numbers to Words Converter?
      </h2>
      <p className={p}>
        A numbers to words converter spells numeric values as English words. It
        helps with checks, legal drafts, invoices, and learning number names—from
        zero through large short-scale magnitudes.
      </p>

      <h2 id="how-convert" className={h2}>
        How to Convert Numbers into Words
      </h2>
      <p className={p}>
        Break the integer into named groups (thousands or lakhs/crores), convert
        each 0–999 block, then attach scale names. Decimals are read after
        “point” or as fractional place values.
      </p>

      <h2 id="0-100" className={h2}>
        Number Names from 0 to 100
      </h2>
      <p className={p}>
        zero, one…nineteen are unique. Tens use twenty, thirty…ninety, with
        hyphens for compounds (twenty-one through ninety-nine). one hundred
        completes the first century.
      </p>

      <h2 id="hundreds" className={h2}>
        Converting Hundreds into Words
      </h2>
      <p className={p}>
        125 → one hundred twenty-five (American) or one hundred and twenty-five
        (British).
      </p>

      <h2 id="thousands" className={h2}>
        Converting Thousands into Words
      </h2>
      <p className={p}>
        1,234 → one thousand two hundred thirty-four. Group digits in threes from
        the right in the international system.
      </p>

      <h2 id="millions" className={h2}>
        Converting Millions into Words
      </h2>
      <p className={p}>1,000,000 → one million.</p>

      <h2 id="billions" className={h2}>
        Converting Billions into Words
      </h2>
      <p className={p}>
        1,000,000,000 → one billion on the short scale used here.
      </p>

      <h2 id="trillions" className={h2}>
        Converting Trillions into Words
      </h2>
      <p className={p}>1,000,000,000,000 → one trillion.</p>

      <h2 id="large" className={h2}>
        Writing Large Numbers in English
      </h2>
      <p className={p}>
        Continue short-scale names (quadrillion, quintillion, sextillion, …)
        using exact digit arithmetic—not JavaScript floats—so 10¹⁸ is one
        quintillion, not a rounded approximation.
      </p>

      <h2 id="decimals" className={h2}>
        How to Convert Decimal Numbers into Words
      </h2>
      <p className={p}>
        Digit mode preserves each entered decimal digit: 12.05 → twelve point
        zero five. Fractional mode: 12.25 → twelve and twenty-five hundredths
        (within place limits).
      </p>

      <h2 id="negative" className={h2}>
        How to Write Negative Numbers in Words
      </h2>
      <p className={p}>
        Use “minus” before the magnitude: −125 → minus one hundred twenty-five.
        Ordinary check-writing mode rejects negatives.
      </p>

      <h2 id="checks" className={h2}>
        Numbers to Words for Check Writing
      </h2>
      <p className={p}>
        Check mode formats educational amount lines such as “One hundred
        twenty-five dollars and 45/100.” It is not a bank-issued document and
        styles differ by jurisdiction.
      </p>

      <h2 id="dollars" className={h2}>
        How to Write Dollar Amounts in Words
      </h2>
      <p className={p}>
        Spell the whole dollars, add the major unit (dollar/dollars), then cents
        as a /100 fraction or written minor units.
      </p>

      <h2 id="cents" className={h2}>
        How to Write Cents on a Check
      </h2>
      <p className={p}>
        00/100 for whole dollars; 75/100 for seventy-five cents. Optional: “and
        seventy-five cents.”
      </p>

      <h2 id="am-br" className={h2}>
        American vs. British Number Naming
      </h2>
      <p className={p}>
        British English commonly inserts “and” before the final tens/ones after
        a hundred or thousand. American style usually omits it.
      </p>

      <h2 id="intl-indian" className={h2}>
        International vs. Indian Numbering
      </h2>
      <p className={p}>
        International groups by thousands (million, billion). Indian numbering
        uses thousand, lakh, crore, arab, and kharab, with grouping like
        1,23,45,678.
      </p>

      <h2 id="lakh-crore" className={h2}>
        Lakh and Crore Explained
      </h2>
      <p className={p}>
        1 lakh = 100,000; 1 crore = 10,000,000. Example: 12,345,678 → one crore
        twenty-three lakh forty-five thousand six hundred seventy-eight.
      </p>

      <h2 id="hyphen" className={h2}>
        Correct Number Hyphenation
      </h2>
      <p className={p}>
        twenty-one through ninety-nine traditionally take hyphens. You can
        disable hyphens for “twenty one” style if needed.
      </p>

      <h2 id="case" className={h2}>
        Lowercase vs. Uppercase Formatting
      </h2>
      <p className={p}>
        Choose lowercase, UPPERCASE, Sentence case, or Title Case for the final
        string—useful for checks versus prose.
      </p>

      <h2 id="mistakes" className={h2}>
        Common Number Writing Mistakes
      </h2>
      <p className={p}>
        Dropping hyphens inconsistently, mixing American/British “and”, using
        floats for huge integers, or assuming one check format is legally
        universal.
      </p>

      <h2 id="words-vs-digits" className={h2}>
        Numbers in Words vs. Digits
      </h2>
      <p className={p}>
        Digits excel at calculation and tables; words reduce alteration risk on
        instruments and improve readability in narrative text.
      </p>

      <h2 id="when" className={h2}>
        When Should You Write Numbers as Words?
      </h2>
      <p className={p}>
        Prefer words for check amounts, many legal clauses, and small integers
        in formal writing. Prefer digits for data, measurements, and large
        comparative lists—follow your style guide.
      </p>

      <h2 id="how-to-use" className={h2}>
        How to Use the Numbers to Words Converter
      </h2>
      <p className={p}>
        Type or paste a number, pick Words or Check writing, set letter case,
        open Advanced for British/Indian options, decimals, hyphenation, and
        currency, then copy or share the result.
      </p>

      <h2 id="examples" className={h2}>
        Number Conversion Examples
      </h2>
      <p className={p}>
        45 → forty-five; 1,234 → one thousand two hundred thirty-four; 12.5 →
        twelve point five; −125 → minus one hundred twenty-five; 125.45 (check,
        sentence) → One hundred twenty-five dollars and 45/100.
      </p>

      <h2 id="ntw-faq" className={h2}>
        Frequently Asked Questions
      </h2>
      <div className="mt-4">
        <FAQAccordion faqs={[...NUMBERS_TO_WORDS_FAQS]} />
      </div>
    </article>
  );
}
