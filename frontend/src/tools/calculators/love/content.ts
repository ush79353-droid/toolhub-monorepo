import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const LOVE_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'love-defs', label: 'Definitions of love' },
  { id: 'love-approach', label: 'Approaching love' },
  { id: 'love-how', label: 'How does the Love Calculator work?' },
  { id: 'love-meaning', label: 'What does a love percentage mean?' },
  { id: 'love-strong', label: 'What makes a relationship strong?' },
  { id: 'love-tips', label: 'Tips for building a healthy relationship' },
  { id: 'love-faq', label: 'FAQs' },
];

export const LOVE_FAQS: readonly FAQItem[] = [
  {
    question: 'What is a Love Calculator?',
    answer:
      'An entertainment tool that turns two names into a playful compatibility percentage. It is not a scientific test of romance or relationship success.',
  },
  {
    question: 'How does the Love Calculator calculate percentages?',
    answer:
      'Names are normalized, sorted so order does not matter, hashed with a simple deterministic algorithm, and mapped to an integer from 0 to 100.',
  },
  {
    question: 'Is the Love Calculator accurate?',
    answer:
      'No. It is for fun only. Real compatibility depends on communication, trust, respect, and shared effort — not a name hash.',
  },
  {
    question: 'Can two people get 100% compatibility?',
    answer:
      'Yes, some name pairs hash to 100. That is still an entertainment result, not a prediction.',
  },
  {
    question: 'Does entering different name orders change the score?',
    answer:
      'No. The algorithm sorts the normalized names before hashing, so Person 1 ↔ Person 2 yields the same score.',
  },
  {
    question: 'Can I calculate compatibility more than once?',
    answer:
      'Yes. Change either name and calculate again. The same pair always returns the same percentage.',
  },
  {
    question: 'Does a high percentage mean true love?',
    answer:
      'No. A high score is only a playful number. Strong relationships are built through care and understanding.',
  },
  {
    question: 'Is the Love Calculator free?',
    answer: 'Yes — it is a free Omega Calculators browser tool.',
  },
  {
    question: 'Does the calculator store the entered names?',
    answer:
      'Scoring runs in your browser for this tool. Names are not sent to a dedicated love-score database. Standard site analytics or shared page actions (if you use them) follow the site’s normal privacy practices.',
  },
];
