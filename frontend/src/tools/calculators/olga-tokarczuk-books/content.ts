import type { FAQItem } from '@/components/shared/FAQAccordion';
import type { TableOfContentsItem } from '@/tools/calculators/auto-loan/TableOfContents';

export const OT_TOC_ITEMS: readonly TableOfContentsItem[] = [
  {
    id: 'who-is-olga',
    label: 'Who is the Polish Nobel Prize laureate?',
  },
  {
    id: 'how-calculator-works',
    label: 'How does our calculator work?',
  },
  {
    id: 'read-all-books',
    label: 'I want to read ALL the books!',
  },
  {
    id: 'literary-nobel',
    label: 'Literary Nobel — what even is it?',
  },
];

export const OT_FAQS: readonly FAQItem[] = [
  {
    question: 'Who is Olga Tokarczuk?',
    answer:
      'Olga Tokarczuk is a Polish novelist and essayist whose fiction often blends myth, history, and contemporary life. She received the 2018 Nobel Prize in Literature (announced in 2019).',
  },
  {
    question: 'Which Olga Tokarczuk book should I read first?',
    answer:
      'There is no single correct starting point. Shorter novels such as Drive Your Plow Over the Bones of the Dead suit a quick entry; Flights or The Books of Jacob reward readers who want a longer, more experimental experience. Use the calculator’s length and order options to match your schedule.',
  },
  {
    question: 'How many books has Olga Tokarczuk written?',
    answer:
      'Counts vary depending on whether you include novels, story collections, essays, and untranslated Polish titles. This calculator lists selected English-language book-length works with publisher page counts—not a complete bibliography of every edition.',
  },
  {
    question: 'How do I calculate how long it will take to read a book?',
    answer:
      'Reading time in minutes ≈ pages ÷ pages per minute. Convert to hours by dividing by 60, then divide by your daily reading hours to estimate calendar days.',
  },
  {
    question: 'How many pages can I read in one hour?',
    answer:
      'Pages ≈ pages per minute × 60. At 0.5 pages/minute you cover about 30 pages per hour.',
  },
  {
    question: 'Can I finish all Olga Tokarczuk books in 15 days?',
    answer:
      'Only if your daily hours and reading speed cover the total page count of the selected catalog. With the default English set and 0.5 pages/minute for one hour a day, 15 days yield about 450 pages—usually not enough for the full list.',
  },
  {
    question: 'What is the average reading speed?',
    answer:
      'Reading speed varies by reader, language, density, and conditions. The Slow / Average / Fast presets (0.25 / 0.5 / 0.75 pages per minute) are planning defaults, not universal scientific averages—override them anytime.',
  },
];
