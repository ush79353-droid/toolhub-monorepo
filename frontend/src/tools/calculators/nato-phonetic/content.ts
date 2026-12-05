import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const NATO_PHONETIC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'what-is', label: 'What Is the NATO Phonetic Alphabet?' },
  { id: 'how-works', label: 'How Does the NATO Alphabet Work?' },
  { id: 'how-to', label: 'How to Use the NATO Phonetic Alphabet Translator' },
  { id: 'examples-fwd', label: 'English to NATO Translation Examples' },
  { id: 'examples-rev', label: 'NATO to English Translation Examples' },
  { id: 'chart', label: 'NATO Phonetic Alphabet Chart' },
  { id: 'numbers', label: 'NATO Number Pronunciation' },
  { id: 'vs-ordinary', label: 'NATO vs. Ordinary Phonetic Spelling' },
  { id: 'uses', label: 'Common Uses of the NATO Alphabet' },
  { id: 'tips', label: 'Tips for Clear Radio Communication' },
  { id: 'nato-faq', label: 'Frequently Asked Questions' },
];

export const NATO_PHONETIC_FAQS: readonly FAQItem[] = [
  {
    question: 'What is the NATO phonetic alphabet?',
    answer:
      'A standardized spelling alphabet (also called the ICAO spelling alphabet) that assigns distinctive words to letters A–Z so they are clearer over radio and telephone.',
  },
  {
    question: 'How do I translate text into NATO code words?',
    answer:
      'Choose Text → NATO, type your message, and read the live output. Spaces become word separators (default slash).',
  },
  {
    question: 'How do I translate NATO code words back into English?',
    answer:
      'Choose NATO → Text and enter code words separated by spaces, with / between original words.',
  },
  {
    question: 'What does Alfa mean in the NATO alphabet?',
    answer: 'Alfa is the official code word for the letter A.',
  },
  {
    question: 'Why is Alpha officially written as Alfa?',
    answer:
      'The ICAO/NATO spelling uses Alfa to avoid language-specific pronunciation of “ph.” This tool outputs Alfa and still accepts Alpha as an input alias.',
  },
  {
    question: 'Why is Juliett spelled with two t’s?',
    answer:
      'Juliett is the standardized spelling so the final “t” is clearly pronounced across languages. Juliet is accepted as an alias on input.',
  },
  {
    question: 'What is Hello in NATO code?',
    answer: 'Hotel Echo Lima Lima Oscar.',
  },
  {
    question: 'How do you spell SOS using NATO?',
    answer: 'Sierra Oscar Sierra.',
  },
  {
    question: 'What is the NATO code for the letter R?',
    answer: 'Romeo.',
  },
  {
    question: 'What is the NATO code for the letter Z?',
    answer: 'Zulu.',
  },
  {
    question: 'How are numbers pronounced in aviation?',
    answer:
      'Common ICAO-style transcriptions include Wun, Too, Tree, Fower, Fife, Ait, and Niner. This tool’s aviation mode uses those forms; ordinary mode uses everyday English names.',
  },
  {
    question: 'What does Niner mean?',
    answer:
      'Niner is a widely taught spoken form of the digit 9 that is harder to confuse with “five” over poor audio.',
  },
  {
    question: 'Why is Three sometimes pronounced Tree?',
    answer:
      '“Tree” is a common aviation transcription intended to reduce confusion on noisy channels. Exact spoken practice can vary by organization.',
  },
  {
    question: 'Does NATO phonetic spelling include punctuation?',
    answer:
      'The core A–Z alphabet is for letters. This translator can preserve selected punctuation as bracket tokens like [.] for reversible text.',
  },
  {
    question: 'Can the translator convert full sentences?',
    answer:
      'Yes. Multiline text is supported; word boundaries are marked with your chosen separator.',
  },
  {
    question: 'Can I convert NATO code words into normal text?',
    answer: 'Yes—use NATO → Text mode with space-separated code words.',
  },
  {
    question: 'What happens when I enter an unknown code word?',
    answer:
      'Strict mode shows an error and clears misleading output. Lenient mode keeps the token wrapped in braces and lists a warning.',
  },
  {
    question: 'Can I copy the translated result?',
    answer:
      'Yes. Use Copy on the actions bar, or copy individual chart words.',
  },
  {
    question: 'Can I use the NATO alphabet for names?',
    answer:
      'Yes—spelling names letter-by-letter is a common phone and radio use case.',
  },
  {
    question: 'Is the NATO alphabet the same as the ICAO spelling alphabet?',
    answer:
      'They share the same modern A–Z word list (Alfa…Zulu). People often use the names interchangeably in casual speech.',
  },
  {
    question: 'What is the difference between NATO and Morse code?',
    answer:
      'NATO spelling uses spoken words for letters; Morse uses timed dots and dashes. This tool does not generate Morse.',
  },
  {
    question: 'Can the translator handle lowercase letters?',
    answer: 'Yes. Letter case is normalized for mapping.',
  },
  {
    question: 'Does the translator work offline after loading?',
    answer:
      'Core conversion runs in the browser with no translation API. After the page loads, mapping works without a network call.',
  },
  {
    question: 'Can I translate numbers and letters together?',
    answer:
      'Yes. Digits use your selected pronunciation mode alongside letter code words.',
  },
  {
    question: 'Is Omega Calculators affiliated with NATO?',
    answer:
      'No. This is an independent educational spelling tool and claims no official endorsement.',
  },
];
