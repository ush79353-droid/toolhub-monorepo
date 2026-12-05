import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';
import { convertToSentenceCase } from './calculation';

export const SC_TOC_ITEMS: readonly TableOfContentsItem[] = [
  { id: 'sc-what', label: 'What is sentence case?' },
  {
    id: 'sc-accessibility',
    label: 'What does sentence case mean for accessibility?',
  },
  {
    id: 'sc-professional',
    label: 'How to convert sentence case for professional styles',
  },
  {
    id: 'sc-how-to',
    label: 'How to use our sentence case generator',
  },
  { id: 'sc-faq', label: 'FAQs' },
];

const mondayExample = convertToSentenceCase(
  "HE'S WORKING ON MONDAY",
  false
);

export const SC_FAQS: readonly FAQItem[] = [
  {
    question: 'What does sentence case mean?',
    answer:
      'Sentence case capitalizes the first letter of a sentence (or of a block of text) and leaves the remaining words in lowercase, aside from proper nouns and other conventional exceptions. It is the default style of ordinary English prose.',
  },
  {
    question: 'How does capitalization differ between different languages?',
    answer:
      'English sentence case is not universal. German capitalizes all nouns; some orthographies have different rules for titles and pronouns. This converter applies English-oriented letter casing with Unicode-aware upper/lower mapping—it does not implement every language’s orthography.',
  },
  {
    question: 'What\'s "he\'s working on Monday" in sentence case?',
    answer: `From all caps, the default mode produces “${mondayExample}”. Note that “Monday” is a proper noun; automated conversion lowercases it because the tool does not include a proper-noun dictionary. Restore brand and calendar names by hand when needed.`,
  },
  {
    question: 'How do I manually convert sentence case?',
    answer:
      'Lowercase the whole string, then uppercase the first letter of the text (and of each sentence if you want that style). Keep proper nouns, acronyms, and intentional emphasis as your style guide requires.',
  },
  {
    question: 'What is the difference between sentence case and title case?',
    answer:
      'Sentence case capitalizes the start of a sentence; most other words stay lowercase. Title case (or Capital Case) capitalizes the main words in a heading. Example: sentence case “The quick brown fox…” vs title case “The Quick Brown Fox…”.',
  },
  {
    question: 'Should headings use sentence case?',
    answer:
      'Many product UIs, government sites, and modern editorial guides prefer sentence case for headings because it reads more like natural language. Other brands still use title case. Follow the style guide that owns the surface you are writing for.',
  },
  {
    question: 'Does sentence case capitalize proper nouns?',
    answer:
      'In edited writing, yes—names, places, and brands keep their capitals. An automated converter cannot reliably detect every proper noun, so review the output when accuracy matters.',
  },
  {
    question: 'Does sentence case work with multiple paragraphs?',
    answer:
      'Yes. Line breaks and paragraph spacing are preserved. With “Choose a different case type” enabled, each sentence (and typically each new paragraph) starts with a capital letter.',
  },
  {
    question: 'Can I convert uppercase text into sentence case?',
    answer:
      'Yes. Paste ALL CAPS text and the converter lowercases letters while applying the selected capitalization rule. That is one of the most common uses of this tool.',
  },
  {
    question: 'Is the Sentence Case Converter free?',
    answer:
      'Yes. It runs in your browser on Omega Calculators at no charge for standard use.',
  },
  {
    question: 'Does the converter save my text?',
    answer:
      'Conversion happens locally in the browser. Omega does not need your text on a server to perform this transform. Clearing the page or using Reload / Clear removes what you typed in this session.',
  },
  {
    question: 'Can I use the tool for professional documents?',
    answer:
      'Yes as a draft helper—then proofread. Automated sentence case will not restore every acronym, brand mark, or specialist abbreviation. Always apply your organization’s style guide before publishing.',
  },
];
