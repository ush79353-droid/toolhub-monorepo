import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertToCapitalCase } from './calculation';

export const CC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'cc-use',
    label: 'How to use the capital case converter',
  },
  {
    id: 'cc-vs-title',
    label: "Capital case vs. title case: What's the difference?",
  },
  {
    id: 'cc-evolution',
    label: 'The evolution of capital case letters',
  },
  { id: 'cc-faq', label: 'FAQs' },
];

const liveInUs = convertToCapitalCase('I live in the US');

export const CC_FAQS: readonly FAQItem[] = [
  {
    question: "What's the difference between upper case vs. capital letter?",
    answer:
      'Uppercase (or upper case) names the typographic form of a letter (A vs a). A capital letter is an uppercase character used by writing convention—at the start of a sentence, for proper nouns, or in styles such as Capital Case. In everyday English the phrases often overlap.',
  },
  {
    question: 'What\'s "I live in the US" in capital case?',
    answer: `Simple Capital Case capitalizes each whitespace word and lowercases the remaining letters in that word, so the result is “${liveInUs}”. Style guides or acronym-aware tools may keep “US” fully uppercase; this converter uses a deterministic word rule, not an acronym dictionary.`,
  },
  {
    question: 'How do I handle capitalization for website accessibility?',
    answer:
      'Avoid large blocks of all-caps text (harder to read and often shouted by screen readers). Prefer sentence case in body copy. If you need a visual uppercase look, consider CSS text-transform so the underlying text stays in natural case. Keep clear structure, sufficient contrast, and meaningful link text.',
  },
  {
    question: 'Does capitalization matter for SEO?',
    answer:
      'Search engines primarily match meaning and intent, not title-case styling alone. Readable titles and headings help people; changing only capitalization is unlikely to improve rankings by itself. Write clear, natural language and use Capital Case where it aids scanning—not as an SEO trick.',
  },
];
