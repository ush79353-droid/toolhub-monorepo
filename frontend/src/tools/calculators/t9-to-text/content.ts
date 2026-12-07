import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertT9ToText, textToT9 } from './calculation';

export const T9_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 't9-what',
    label: 'What is T9 predictive text? The T9 keyboard',
  },
  {
    id: 't9-example',
    label: 'T9 to text converter example',
  },
  {
    id: 't9-textonym',
    label: 'What is a textonym? Issues with T9 texting method',
  },
  { id: 't9-faq', label: 'FAQs' },
];

const helloT9 = textToT9('HELLO');
const theT9 = textToT9('THE');
const sample4663 = convertT9ToText('4663').output;

export const T9_FAQS: readonly FAQItem[] = [
  {
    question: 'When did T9 texting start?',
    answer:
      'T9 (“Text on 9 keys”) was invented in the 1990s by Tegic Communications and began appearing on consumer mobile phones in the late 1990s. It became widespread on feature phones in the early 2000s before full QWERTY touchscreens largely replaced numeric keypads.',
  },
  {
    question: 'Does iPhone have T9 texting?',
    answer:
      'Stock iOS Messages uses a full QWERTY soft keyboard with modern predictive suggestions, not classic Tegic T9 on a 3×3 keypad. Some third-party keyboards and accessibility options can approximate numeric-pad entry, but that is not the historical T9 engine. This converter recreates the classic keypad mapping and dictionary-style matching in the browser.',
  },
  {
    question: 'How do I text capitals with T9?',
    answer:
      'On classic phones you typically tapped a shift or caps key (often labeled ★ or Aa) before a letter, or held a key depending on the handset. This educational converter outputs uppercase dictionary words for clarity; Text→T9 ignores letter case when mapping to digits.',
  },
  {
    question: `How can I write "the" with T9?`,
    answer: `"THE" maps to the digit sequence ${theT9}. Enter ${theT9} in T9→text mode to look it up in the predictive dictionary, or type THE in Text→T9 mode to see ${theT9}.`,
  },
  {
    question: 'What is the difference between T9 and multi-tap texting?',
    answer:
      'Multi-tap (or multi-press) selects a letter by tapping the same key repeatedly: 2=A, 22=B, 222=C. T9 predictive text lets you press each key once per letter (HELLO → 43556) and uses a dictionary to guess the intended word. This tool supports both: predictive matching for plain digit runs, and comma-separated multi-tap groups such as 44,33,555,555,666 for HELLO.',
  },
  {
    question: 'Why can one T9 sequence represent multiple words?',
    answer: `Because many letter combinations share the same keys. The sequence 4663 can mean ${sample4663} and other textonyms such as HOME, GONE, or HOOD. Predictive engines rank candidates; context or manual selection resolves the ambiguity.`,
  },
  {
    question: 'Can I convert text into T9 numbers?',
    answer: `Yes. Switch to Text to T9 mode. For example, HELLO becomes ${helloT9}, and GOOD MORNING becomes ${textToT9('GOOD MORNING')}.`,
  },
  {
    question: 'Does this T9 converter work on mobile?',
    answer:
      'Yes. The layout stacks to a single column on small screens, the keypad buttons are touch-sized, and you can also type digits or text with the device keyboard.',
  },
  {
    question: 'Can I use T9 without an internet connection?',
    answer:
      'After the page has loaded, conversion runs entirely in your browser with a local dictionary—no paid external API is required for basic use. A live network is only needed to load the page and site chrome initially.',
  },
  {
    question: 'What should I do if the converter cannot identify my word?',
    answer:
      'Unknown digit runs are left unchanged with a short notice. Check for typos, try comma-separated multi-tap for that word, or spell the word in Text→T9 mode to learn its sequence. The dictionary is curated common English—not every proper noun or slang term.',
  },
];
