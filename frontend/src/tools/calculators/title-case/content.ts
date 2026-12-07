import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertToStyledTitleCase } from './calculation';

export const TC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'tc-what',
    label: 'What is title case? Title case meaning',
  },
  {
    id: 'tc-vs-sentence',
    label: 'Sentence case vs. title case',
  },
  {
    id: 'tc-styles',
    label: 'Rules for title case and popular style guide',
  },
  { id: 'tc-example', label: 'A running example' },
  { id: 'tc-how-to', label: 'How to use title case converter' },
  { id: 'tc-faq', label: 'FAQs' },
];

const running = 'working to walk with data in the modern world';
const apaSample = convertToStyledTitleCase(running, 'apa');

export const TC_FAQS: readonly FAQItem[] = [
  {
    question: 'What does title case mean?',
    answer:
      'Title case (also called headline style) capitalizes the major words in a title or heading and usually leaves short articles, conjunctions, and some prepositions in lowercase—except when they are the first or last word. Exact rules depend on the style guide you follow.',
  },
  {
    question: 'How should I capitalize a title?',
    answer:
      'Pick the style your publisher, school, or brand requires (AP, APA, Chicago, MLA, or a house custom). Capitalize the first and last words, capitalize major words, and lowercase the guide’s minor words mid-title. This converter applies approximate rules for each option—proofread names and trademarks.',
  },
  {
    question: 'Is "the" capitalized in a title?',
    answer:
      'Usually not in the middle of a title (“Walk the Line”), but yes when it is the first or last word (“The Quiet American”). Style guides agree that first and last words are capitalized even if they are normally minor.',
  },
  {
    question: 'Does capitalization matter in email addresses?',
    answer:
      'The local-part and domain of an email address are generally case-insensitive for delivery, so changing case rarely breaks sending. Display names and subject lines still follow ordinary writing conventions; this tool is for titles and prose, not for rewriting addresses.',
  },
  {
    question: 'What is the difference between sentence case and title case?',
    answer:
      'Sentence case capitalizes the first word of a sentence (and proper nouns) while leaving most other words lowercase. Title case capitalizes major words throughout the heading. Example: sentence case “Working to walk with data…” vs title case “Working to Walk With Data…”.',
  },
  {
    question: 'What is AP title case?',
    answer:
      'Associated Press composition titles capitalize principal words and typically lowercase short articles, coordinating conjunctions, and many prepositions. Newsrooms also follow AP exceptions for hyphenates and company names. Our AP mode is an approximation for headlines and online content.',
  },
  {
    question: 'What is APA title case?',
    answer: `APA title case capitalizes major words and words of four letters or more (so “with” becomes “With”), while short conjunctions, articles, and prepositions stay lowercase unless they are first or last. Example on our sample phrase: ${apaSample}.`,
  },
  {
    question: 'What is Chicago title case?',
    answer:
      'The Chicago Manual of Style headline-style capitalization capitalizes major words and lowercases articles, coordinating conjunctions, and prepositions (of any length in common practice), while always capitalizing the first and last words. Use the official manual for edge cases.',
  },
  {
    question: 'What is MLA title case?',
    answer:
      'MLA title capitalization capitalizes principal words and lowercases articles, coordinating conjunctions, and prepositions—similar in spirit to Chicago for many titles—while capitalizing the first word of a title and subtitle. Confirm against the MLA Handbook for scholarly work.',
  },
  {
    question: 'Which words should not be capitalized in a title?',
    answer:
      'Typically short articles (a, an, the), coordinating conjunctions (and, but, or…), and prepositions your style treats as minor—unless they are first/last or follow a colon. APA additionally capitalizes most words of four or more letters.',
  },
  {
    question: 'Should prepositions be capitalized in titles?',
    answer:
      'It depends. Chicago and MLA usually lowercase prepositions; APA capitalizes prepositions of four or more letters; AP and house styles vary. Choose a guide and stay consistent across a document.',
  },
  {
    question: 'Can I convert an entire paragraph into title case?',
    answer:
      'Yes. Paste a paragraph or multiple lines; line breaks are preserved. Title-casing body paragraphs is unusual editorially—prefer sentence case for prose and title case for headings—but the converter will transform whatever you provide.',
  },
];
